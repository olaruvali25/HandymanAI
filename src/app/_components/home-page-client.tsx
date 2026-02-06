"use client";

import { useCallback, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import GrokThread from "@/components/chat/GrokThread";
import LandingPage from "./landing/landing-page";

export default function HomePageClient({
  initialThreadId = null,
  initialPrompt = null,
  forceChat = false,
}: {
  initialThreadId?: string | null;
  initialPrompt?: string | null;
  forceChat?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const shouldShowChat = Boolean(initialThreadId) || forceChat;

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
      const target = threadId ? `/c/${threadId}` : "/";
      if (pathname === target) return;
      router.push(target);
    },
    [pathname, router],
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
            initialThreadId={initialThreadId}
            initialDraft={initialPrompt ?? undefined}
            inlineThread
            showHistorySidebar={false}
            onThreadChange={handleThreadChange}
          />
        </div>
      </section>
    </div>
  );
}
