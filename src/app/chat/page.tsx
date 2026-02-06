import HomePageClient from "@/app/_components/home-page-client";

const buildPrompt = (params?: {
  q?: string;
  category?: string;
  issue?: string;
  urgency?: string;
}) => {
  if (!params) return null;
  if (params.q) return params.q;
  if (params.category || params.issue || params.urgency) {
    const parts = [
      params.category ? `Category: ${params.category}` : null,
      params.issue ? `Issue: ${params.issue}` : null,
      params.urgency ? `Urgency: ${params.urgency}` : null,
    ].filter(Boolean);
    return parts.join("\n");
  }
  return null;
};

export default async function ChatPage({
  searchParams,
}: {
  searchParams?: Promise<{
    q?: string;
    category?: string;
    issue?: string;
    urgency?: string;
  }>;
}) {
  const resolved = searchParams ? await searchParams : undefined;
  const initialPrompt = buildPrompt(resolved);

  return (
    <HomePageClient
      initialThreadId={null}
      initialPrompt={initialPrompt}
      forceChat
    />
  );
}
