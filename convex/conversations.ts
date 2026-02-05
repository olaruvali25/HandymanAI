import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

import { query, mutation } from "./_generated/server";
import { chatMessageRoleValidator } from "./validators/chat";

const MAX_CONTEXT_MESSAGES = 10;

export const appendConversationMessage = mutation({
  args: {
    conversationId: v.string(),
    role: chatMessageRoleValidator,
    content: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    await ctx.db.insert("conversations", {
      userId: userId ?? undefined,
      conversationId: args.conversationId,
      role: args.role,
      content: args.content,
      createdAt: Date.now(),
    });
  },
});

export const getConversationTail = query({
  args: { conversationId: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    const messages = await ctx.db
      .query("conversations")
      .withIndex("by_conversation_createdAt", (q) =>
        q.eq("conversationId", args.conversationId),
      )
      .order("desc")
      .take(MAX_CONTEXT_MESSAGES);

    const filtered = userId
      ? messages.filter(
          (message) => message.userId === userId || !message.userId,
        )
      : messages.filter((message) => !message.userId);

    return filtered
      .reverse()
      .map(({ role, content, createdAt }) => ({ role, content, createdAt }));
  },
});
