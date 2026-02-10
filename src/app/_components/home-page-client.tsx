"use client";

import { useCallback, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import GrokThread from "@/components/chat/GrokThread";
import LandingPage from "./landing/landing-page";

export default function HomePageClient({
  initialThreadId = null,
  initialPrompt = null,
  initialPromptToken = null,
  initialLaunchToken = null,
  forceChat = false,
}: {
  initialThreadId?: string | null;
  initialPrompt?: string | null;
  initialPromptToken?: string | null;
  initialLaunchToken?: string | null;
  forceChat?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const pathThreadId =
    pathname?.startsWith("/c/") && pathname.length > 3
      ? (pathname.slice(3).split("/")[0] ?? null)
      : null;
  const effectiveThreadId = pathThreadId ?? initialThreadId;
  const shouldShowChat = Boolean(effectiveThreadId) || forceChat;
  const clientPromptToken = initialPromptToken ?? null;

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (shouldShowChat) {
      document.documentElement.classList.add("chat-page");
      document.body.classList.add("chat-page");
      return () => {
        document.documentElement.classList.remove("chat-page");
        document.body.classList.remove("chat-page");
      };
    }
    document.documentElement.classList.remove("chat-page");
    document.body.classList.remove("chat-page");
  }, [shouldShowChat]);

  const handleThreadChange = useCallback(
    (threadId: string | null) => {
      if (forceChat) return;
      const target = threadId ? `/c/${threadId}` : "/";
      if (pathname === target) return;
      router.push(target);
    },
    [forceChat, pathname, router],
  );

  // If no thread is selected, show the Landing Page (Marketing Site)
  if (!shouldShowChat) {
    return <LandingPage />;
  }

  // Otherwise, show the Chat Interface
  return (
    <div className="flex min-h-0 w-full flex-1 flex-col">
      <section id="chat" className="flex min-h-0 flex-1 flex-col">
        <div className="flex min-h-0 w-full flex-1 items-stretch">
          <GrokThread
            initialThreadId={effectiveThreadId}
            initialDraft={initialPrompt ?? undefined}
            initialDraftToken={clientPromptToken ?? undefined}
            initialLaunchToken={initialLaunchToken ?? undefined}
            inlineThread
            showHistorySidebar={false}
            onThreadChange={handleThreadChange}
          />
        </div>
      </section>
    </div>
  );
}
