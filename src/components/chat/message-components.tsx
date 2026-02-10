"use client";

import Link from "next/link";
import { useAssistantState, ThreadMessage } from "@assistant-ui/react";
import { cn } from "@/lib/utils";
import { Bot, User, CheckCircle2, Clock, FileIcon } from "lucide-react";
import type { ChatMessageAction } from "@/lib/schemas/chat";

// Helper to extract text from content
const getTextContent = (content: ThreadMessage["content"]) => {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .filter((part) => part.type === "text")
      .map((part) => (part as { text: string }).text)
      .join("");
  }
  return "";
};

const getAttachments = (content: ThreadMessage["content"]) => {
  if (!Array.isArray(content)) return [];
  return content.filter(
    (part) => part.type === "image" || part.type === "file",
  );
};

export function UserMessage() {
  const content = useAssistantState((state) => state.message.content);
  const text = getTextContent(content);
  const attachments = getAttachments(content);

  return (
    <div className="flex w-full justify-end py-4">
      <div className="relative max-w-[90%] rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 p-4 text-sm text-[var(--text)] shadow-[var(--shadow-soft)]">
        <div className="mb-3 flex items-center justify-end gap-2 text-[10px] font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
          <User className="h-3 w-3" />
          You
        </div>

        {attachments.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {attachments.map((att, i) => {
              if (att.type === "image" && "image" in att) {
                return (
                  <img
                    key={i}
                    src={att.image}
                    alt="Upload"
                    className="h-16 w-16 rounded-xl border border-[var(--accent)]/20 object-cover"
                  />
                );
              }
              return (
                <div
                  key={i}
                  className="flex items-center gap-1 rounded-lg bg-[var(--surface)] px-2 py-1 text-xs text-[var(--text-dim)]"
                >
                  <FileIcon className="h-3 w-3" /> File
                </div>
              );
            })}
          </div>
        )}

        <div className="leading-relaxed whitespace-pre-wrap">{text}</div>
      </div>
    </div>
  );
}

export function AssistantMessage({
  actions,
}: {
  actions?: ChatMessageAction[];
}) {
  const content = useAssistantState((state) => state.message.content);
  const status = useAssistantState((state) => state.message.status);
  const text = getTextContent(content);
  const isRunning = status?.type === "running";

  return (
    <div className="flex w-full flex-col gap-3 py-6">
      <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
        <Bot className="h-4 w-4 text-[var(--accent)]" />
        Fixly guidance
        <div className="h-px flex-1 bg-[var(--border)]" />
        {isRunning ? (
          <span className="flex items-center gap-1 text-[var(--accent)]">
            <Clock className="h-3 w-3" /> Working
          </span>
        ) : (
          <span className="flex items-center gap-1 text-green-400">
            <CheckCircle2 className="h-3 w-3" /> Ready
          </span>
        )}
      </div>

      <div className="glass-panel-premium rounded-2xl p-5">
        <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap text-[var(--text-dim)]">
          {text}
        </div>
        {actions && actions.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {actions.map((action, index) => {
              if (action.type === "link") {
                const isPrimary = action.variant !== "secondary";
                return (
                  <Link
                    key={`${action.href}-${index}`}
                    href={action.href}
                    className={cn(
                      "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold transition",
                      isPrimary
                        ? "border-[var(--accent)] bg-[var(--accent)] text-black hover:bg-[var(--accent-soft)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-white hover:border-[var(--accent)]/50",
                    )}
                  >
                    {action.label}
                  </Link>
                );
              }
              return null;
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}
