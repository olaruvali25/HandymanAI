import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

import type { Id } from "./_generated/dataModel";
import {
  internalMutation,
  mutation,
  query,
  type MutationCtx,
  type QueryCtx,
} from "./_generated/server";
import {
  chatAttachmentValidator,
  chatMessageActionValidator,
  chatMessageRoleValidator,
} from "./validators/chat";
import { insertLedgerEntry } from "./creditLedger";

type ConvexCtx = QueryCtx | MutationCtx;
type ThreadStatus = "ongoing" | "finished";
const INACTIVE_REPAIR_FINISH_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_THREAD_HISTORY_MESSAGES = 250;

const getThreadLastInteractionAt = (thread: {
  lastInteractionAt?: number;
  updatedAt: number;
}) => {
  return typeof thread.lastInteractionAt === "number"
    ? thread.lastInteractionAt
    : thread.updatedAt;
};

const getEffectiveThreadStatus = (
  thread: {
    status?: ThreadStatus;
    lastInteractionAt?: number;
    updatedAt: number;
  },
  now: number,
): ThreadStatus => {
  if (thread.status === "finished") {
    return "finished";
  }
  const lastInteractionAt = getThreadLastInteractionAt(thread);
  return now - lastInteractionAt >= INACTIVE_REPAIR_FINISH_MS
    ? "finished"
    : "ongoing";
};

const hydrateAttachments = async (
  ctx: QueryCtx,
  attachments: {
    name: string;
    type: string;
    size: number;
    storageId?: Id<"_storage">;
    url?: string;
    dataUrl?: string;
  }[],
) => {
  return Promise.all(
    attachments.map(async (attachment) => {
      if (attachment.url || attachment.dataUrl || !attachment.storageId) {
        return attachment;
      }
      let url: string | null = null;
      try {
        const resolved = await ctx.storage.getUrl(attachment.storageId);
        url = typeof resolved === "string" ? resolved : null;
      } catch {
        url = null;
      }
      return {
        ...attachment,
        url: url ?? undefined,
      };
    }),
  );
};

const requireAuthenticatedUser = async (ctx: ConvexCtx) => {
  const userId = await getAuthUserId(ctx);
  if (!userId) {
    throw new Error("Unauthorized");
  }
  return { userId };
};

const getConversationFallbackMessages = async ({
  ctx,
  conversationId,
  userId,
}: {
  ctx: QueryCtx;
  conversationId: string;
  userId: Id<"users"> | null;
}) => {
  const conversationMessages = await ctx.db
    .query("conversations")
    .withIndex("by_conversation_createdAt", (q) =>
      q.eq("conversationId", conversationId),
    )
    .order("desc")
    .take(MAX_THREAD_HISTORY_MESSAGES);

  const filtered = userId
    ? conversationMessages.filter(
        (message) => message.userId === userId || !message.userId,
      )
    : conversationMessages.filter((message) => !message.userId);

  return filtered.reverse().map((message) => ({
    id: `legacy:${message._id}` as const,
    role: message.role,
    contentText: message.content,
    createdAt: message.createdAt,
    actions: undefined,
    attachments: [],
  }));
};

export const listThreadsForUser = query({
  args: {},
  handler: async (ctx) => {
    const { userId } = await requireAuthenticatedUser(ctx);
    const now = Date.now();
    const threads = await ctx.db
      .query("chatThreads")
      .withIndex("by_user_updatedAt", (q) => q.eq("userId", userId))
      .order("desc")
      .take(30);

    return threads.map((thread) => ({
      id: thread._id,
      title: thread.title,
      updatedAt: thread.updatedAt,
      lastPreview: thread.lastPreview,
      status: getEffectiveThreadStatus(thread, now),
    }));
  },
});

export const listThreadsForActor = query({
  args: { anonymousId: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const now = Date.now();
    const userId = await getAuthUserId(ctx);
    if (userId) {
      const threads = await ctx.db
        .query("chatThreads")
        .withIndex("by_user_updatedAt", (q) => q.eq("userId", userId))
        .order("desc")
        .take(30);
      return threads.map((thread) => ({
        id: thread._id,
        title: thread.title,
        updatedAt: thread.updatedAt,
        lastPreview: thread.lastPreview,
        status: getEffectiveThreadStatus(thread, now),
      }));
    }
    if (!args.anonymousId) {
      return [];
    }
    const threads = await ctx.db
      .query("chatThreads")
      .withIndex("by_anonymousId", (q) => q.eq("anonymousId", args.anonymousId))
      .order("desc")
      .take(30);
    return threads.map((thread) => ({
      id: thread._id,
      title: thread.title,
      updatedAt: thread.updatedAt,
      lastPreview: thread.lastPreview,
      status: getEffectiveThreadStatus(thread, now),
    }));
  },
});

export const getThreadMessages = query({
  args: { threadId: v.id("chatThreads") },
  handler: async (ctx, args) => {
    const { userId } = await requireAuthenticatedUser(ctx);
    const thread = await ctx.db.get(args.threadId);
    if (!thread || thread.userId !== userId) {
      throw new Error("Not found");
    }
    const messages = await ctx.db
      .query("chatMessages")
      .withIndex("by_thread_createdAt", (q) => q.eq("threadId", args.threadId))
      .order("desc")
      .take(MAX_THREAD_HISTORY_MESSAGES);

    const orderedMessages = messages.reverse();
    if (orderedMessages.length === 0) {
      return getConversationFallbackMessages({
        ctx,
        conversationId: String(args.threadId),
        userId,
      });
    }

    return Promise.all(
      orderedMessages.map(async (message) => ({
        id: message._id,
        role: message.role,
        contentText: message.contentText,
        createdAt: message.createdAt,
        actions: (message.actions ?? undefined) as
          | {
              type: "link";
              label: string;
              href: string;
              variant?: "primary" | "secondary";
            }[]
          | undefined,
        attachments: await hydrateAttachments(
          ctx,
          (message.attachments ?? []) as {
            name: string;
            type: string;
            size: number;
            storageId?: Id<"_storage">;
            url?: string;
            dataUrl?: string;
          }[],
        ),
      })),
    );
  },
});

export const getThreadMessagesForActor = query({
  args: { threadId: v.id("chatThreads"), anonymousId: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    const thread = await ctx.db.get(args.threadId);
    if (!thread) {
      return [];
    }
    const hasUserAccess = userId && thread.userId === userId;
    const hasGuestAccess =
      args.anonymousId &&
      (thread.anonymousId === args.anonymousId ||
        thread.guestChatId === args.anonymousId);
    if (!hasUserAccess && !hasGuestAccess) {
      return [];
    }
    const messages = await ctx.db
      .query("chatMessages")
      .withIndex("by_thread_createdAt", (q) => q.eq("threadId", args.threadId))
      .order("desc")
      .take(MAX_THREAD_HISTORY_MESSAGES);

    const orderedMessages = messages.reverse();
    if (orderedMessages.length === 0) {
      return getConversationFallbackMessages({
        ctx,
        conversationId: String(args.threadId),
        userId: userId ?? null,
      });
    }

    return Promise.all(
      orderedMessages.map(async (message) => ({
        id: message._id,
        role: message.role,
        contentText: message.contentText,
        createdAt: message.createdAt,
        actions: (message.actions ?? undefined) as
          | {
              type: "link";
              label: string;
              href: string;
              variant?: "primary" | "secondary";
            }[]
          | undefined,
        attachments: await hydrateAttachments(
          ctx,
          (message.attachments ?? []) as {
            name: string;
            type: string;
            size: number;
            storageId?: Id<"_storage">;
            url?: string;
            dataUrl?: string;
          }[],
        ),
      })),
    );
  },
});

export const getThreadSummaryForActor = query({
  args: { threadId: v.id("chatThreads"), anonymousId: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const now = Date.now();
    const userId = await getAuthUserId(ctx);
    const thread = await ctx.db.get(args.threadId);
    if (!thread) {
      return null;
    }
    const hasUserAccess = userId && thread.userId === userId;
    const hasGuestAccess =
      args.anonymousId &&
      (thread.anonymousId === args.anonymousId ||
        thread.guestChatId === args.anonymousId);
    if (!hasUserAccess && !hasGuestAccess) {
      return null;
    }
    return {
      id: thread._id,
      title: thread.title,
      updatedAt: thread.updatedAt,
      lastPreview: thread.lastPreview,
      status: getEffectiveThreadStatus(thread, now),
    };
  },
});

export const createThread = mutation({
  args: {
    title: v.optional(v.string()),
    guestChatId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    const now = Date.now();
    const title = args.title?.trim() || "New repair chat";
    if (!userId && !args.guestChatId) {
      throw new Error("Unauthorized");
    }
    const anonymousId = args.guestChatId ?? undefined;

    const threadId = await ctx.db.insert("chatThreads", {
      userId: userId ?? undefined,
      anonymousId: userId ? undefined : anonymousId,
      guestChatId: userId ? undefined : anonymousId,
      title,
      createdAt: now,
      updatedAt: now,
      lastInteractionAt: now,
      lastPreview: "",
      repairNote: "",
      status: "ongoing",
    });

    return threadId;
  },
});

export const appendMessages = mutation({
  args: {
    threadId: v.id("chatThreads"),
    guestChatId: v.optional(v.string()),
    messages: v.array(
      v.object({
        role: chatMessageRoleValidator,
        contentText: v.string(),
        createdAt: v.optional(v.number()),
        attachments: v.optional(v.array(chatAttachmentValidator)),
        actions: v.optional(v.array(chatMessageActionValidator)),
      }),
    ),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    const thread = await ctx.db.get(args.threadId);
    if (!thread) {
      throw new Error("Not found");
    }
    const hasUserAccess = userId && thread.userId === userId;
    const hasGuestAccess =
      args.guestChatId &&
      (thread.anonymousId === args.guestChatId ||
        thread.guestChatId === args.guestChatId);
    if (!hasUserAccess && !hasGuestAccess) {
      throw new Error("Not found");
    }

    const now = Date.now();
    let lastPreview = thread.lastPreview;
    let hasUserMessage = false;
    for (const message of args.messages) {
      await ctx.db.insert("chatMessages", {
        threadId: args.threadId,
        userId: userId ?? undefined,
        anonymousId: userId ? undefined : (args.guestChatId ?? undefined),
        guestChatId: userId ? undefined : args.guestChatId,
        role: message.role,
        contentText: message.contentText,
        attachments: message.attachments ?? [],
        actions: message.actions ?? undefined,
        createdAt: message.createdAt ?? now,
      });
      if (message.role === "user") {
        hasUserMessage = true;
        lastPreview = message.contentText.slice(0, 80);
      }
    }

    await ctx.db.patch(args.threadId, {
      updatedAt: now,
      lastPreview,
      lastInteractionAt: hasUserMessage
        ? now
        : getThreadLastInteractionAt(thread),
      status: hasUserMessage ? "ongoing" : thread.status,
      resolvedAt: hasUserMessage ? undefined : thread.resolvedAt,
    });
  },
});

export const mergeGuestThreads = mutation({
  args: { guestChatId: v.string() },
  handler: async (ctx, args) => {
    const { userId } = await requireAuthenticatedUser(ctx);
    const threads = await ctx.db
      .query("chatThreads")
      .withIndex("by_anonymousId", (q) => q.eq("anonymousId", args.guestChatId))
      .collect();
    if (threads.length === 0) {
      const legacyThreads = await ctx.db
        .query("chatThreads")
        .withIndex("by_guestChatId", (q) =>
          q.eq("guestChatId", args.guestChatId),
        )
        .collect();
      threads.push(...legacyThreads);
    }

    let merged = 0;
    for (const thread of threads) {
      if (thread.userId === userId) {
        await ctx.db.patch(thread._id, {
          guestChatId: undefined,
          anonymousId: undefined,
        });
        continue;
      }
      await ctx.db.patch(thread._id, {
        userId,
        guestChatId: undefined,
        anonymousId: undefined,
      });
      const messages = await ctx.db
        .query("chatMessages")
        .withIndex("by_thread_createdAt", (q) => q.eq("threadId", thread._id))
        .collect();
      for (const message of messages) {
        await ctx.db.patch(message._id, {
          userId,
          guestChatId: undefined,
          anonymousId: undefined,
        });
      }
      merged += 1;
    }

    const anonymousUser = await ctx.db
      .query("anonymousUsers")
      .withIndex("by_anonymousId", (q) => q.eq("anonymousId", args.guestChatId))
      .unique();
    if (anonymousUser && !anonymousUser.mergedToUserId) {
      const user = await ctx.db.get(userId);
      const currentCredits =
        typeof user?.credits === "number" ? user.credits : 0;
      const anonCredits = anonymousUser.credits ?? 0;
      const now = Date.now();
      let nextCredits = currentCredits;

      if (anonCredits > 0) {
        nextCredits += anonCredits;
        await ctx.db.patch(userId, {
          credits: nextCredits,
          updatedAt: now,
        });
        await insertLedgerEntry(ctx, {
          actorType: "user",
          userId,
          kind: "anon_initial_20",
          amount: anonCredits,
          balanceAfter: nextCredits,
          createdAt: now,
        });
      }

      if (!user?.loginBonusGrantedAt) {
        nextCredits += 10;
        await ctx.db.patch(userId, {
          credits: nextCredits,
          loginBonusGrantedAt: now,
          updatedAt: now,
        });
        await insertLedgerEntry(ctx, {
          actorType: "user",
          userId,
          kind: "login_bonus_10",
          amount: 10,
          balanceAfter: nextCredits,
          createdAt: now,
        });
      }

      await ctx.db.patch(anonymousUser._id, {
        credits: 0,
        mergedToUserId: userId,
        updatedAt: now,
      });
    }

    return { merged };
  },
});

export const renameThread = mutation({
  args: {
    threadId: v.id("chatThreads"),
    title: v.string(),
  },
  handler: async (ctx, args) => {
    const { userId } = await requireAuthenticatedUser(ctx);
    const thread = await ctx.db.get(args.threadId);
    if (!thread || thread.userId !== userId) {
      throw new Error("Unauthorized");
    }
    await ctx.db.patch(args.threadId, { title: args.title });
  },
});

export const deleteThread = mutation({
  args: {
    threadId: v.id("chatThreads"),
  },
  handler: async (ctx, args) => {
    const { userId } = await requireAuthenticatedUser(ctx);
    const thread = await ctx.db.get(args.threadId);
    if (!thread || thread.userId !== userId) {
      throw new Error("Unauthorized");
    }
    await ctx.db.delete(args.threadId);
    const messages = await ctx.db
      .query("chatMessages")
      .withIndex("by_thread_createdAt", (q) => q.eq("threadId", args.threadId))
      .collect();
    for (const message of messages) {
      await ctx.db.delete(message._id);
    }
  },
});

const assertThreadAccess = async (
  ctx: ConvexCtx,
  threadId: Id<"chatThreads">,
  anonymousId?: string,
) => {
  const userId = await getAuthUserId(ctx);
  const thread = await ctx.db.get(threadId);
  if (!thread) {
    throw new Error("Not found");
  }
  if (userId && thread.userId === userId) {
    return { userId, thread };
  }
  if (
    anonymousId &&
    (thread.anonymousId === anonymousId || thread.guestChatId === anonymousId)
  ) {
    return { userId: null, thread };
  }
  throw new Error("Not found");
};

export const appendUserMessage = mutation({
  args: {
    threadId: v.id("chatThreads"),
    anonymousId: v.optional(v.string()),
    contentText: v.string(),
    attachments: v.optional(v.array(chatAttachmentValidator)),
  },
  handler: async (ctx, args) => {
    const { userId, thread } = await assertThreadAccess(
      ctx,
      args.threadId,
      args.anonymousId,
    );
    const now = Date.now();
    await ctx.db.insert("chatMessages", {
      threadId: args.threadId,
      userId: userId ?? undefined,
      anonymousId: userId ? undefined : args.anonymousId,
      guestChatId: userId ? undefined : args.anonymousId,
      role: "user",
      contentText: args.contentText,
      attachments: args.attachments ?? [],
      createdAt: now,
    });
    await ctx.db.patch(thread._id, {
      updatedAt: now,
      lastPreview: args.contentText.slice(0, 80),
      lastInteractionAt: now,
      status: "ongoing",
      resolvedAt: undefined,
    });
  },
});

export const appendAssistantMessage = mutation({
  args: {
    threadId: v.id("chatThreads"),
    anonymousId: v.optional(v.string()),
    contentText: v.string(),
    attachments: v.optional(v.array(chatAttachmentValidator)),
    actions: v.optional(v.array(chatMessageActionValidator)),
  },
  handler: async (ctx, args) => {
    const { userId, thread } = await assertThreadAccess(
      ctx,
      args.threadId,
      args.anonymousId,
    );
    const now = Date.now();
    await ctx.db.insert("chatMessages", {
      threadId: args.threadId,
      userId: userId ?? undefined,
      anonymousId: userId ? undefined : args.anonymousId,
      guestChatId: userId ? undefined : args.anonymousId,
      role: "assistant",
      contentText: args.contentText,
      attachments: args.attachments ?? [],
      actions: args.actions ?? undefined,
      createdAt: now,
    });
    await ctx.db.patch(thread._id, {
      updatedAt: now,
      status: thread.status ?? "ongoing",
    });
  },
});

export const getThreadNoteForActor = query({
  args: {
    threadId: v.id("chatThreads"),
    anonymousId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { thread } = await assertThreadAccess(
      ctx,
      args.threadId,
      args.anonymousId,
    );
    return thread.repairNote ?? "";
  },
});

export const setThreadNoteForActor = mutation({
  args: {
    threadId: v.id("chatThreads"),
    anonymousId: v.optional(v.string()),
    note: v.string(),
  },
  handler: async (ctx, args) => {
    const { thread } = await assertThreadAccess(
      ctx,
      args.threadId,
      args.anonymousId,
    );
    await ctx.db.patch(thread._id, {
      repairNote: args.note.slice(0, 20000),
    });
    return null;
  },
});

export const setThreadStatusForActor = mutation({
  args: {
    threadId: v.id("chatThreads"),
    anonymousId: v.optional(v.string()),
    status: v.union(v.literal("ongoing"), v.literal("finished")),
  },
  handler: async (ctx, args) => {
    const { thread } = await assertThreadAccess(
      ctx,
      args.threadId,
      args.anonymousId,
    );
    const now = Date.now();
    await ctx.db.patch(thread._id, {
      status: args.status,
      lastInteractionAt:
        args.status === "ongoing" ? now : getThreadLastInteractionAt(thread),
      resolvedAt: args.status === "finished" ? now : undefined,
    });
    return null;
  },
});

export const autoFinishInactiveThreads = internalMutation({
  args: {
    inactivityMs: v.optional(v.number()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const inactivityMs =
      typeof args.inactivityMs === "number" && args.inactivityMs > 0
        ? args.inactivityMs
        : INACTIVE_REPAIR_FINISH_MS;
    const cutoff = now - inactivityMs;
    const limit =
      typeof args.limit === "number" && args.limit > 0
        ? Math.min(args.limit, 500)
        : 500;

    const threads = await ctx.db.query("chatThreads").collect();
    let updated = 0;
    for (const thread of threads) {
      if (updated >= limit) break;
      const lastInteractionAt = getThreadLastInteractionAt(thread);
      const effectiveStatus = getEffectiveThreadStatus(thread, now);

      if (effectiveStatus === "finished" && thread.status !== "finished") {
        await ctx.db.patch(thread._id, {
          status: "finished",
          resolvedAt: thread.resolvedAt ?? now,
          lastInteractionAt,
        });
        updated += 1;
        continue;
      }

      if (thread.status === "ongoing" && lastInteractionAt <= cutoff) {
        await ctx.db.patch(thread._id, {
          status: "finished",
          resolvedAt: now,
          lastInteractionAt,
        });
        updated += 1;
      }
    }
    return { updated };
  },
});
