import HomePageClient from "@/app/_components/home-page-client";

export default async function NewChatPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string }>;
}) {
  const resolved = searchParams ? await searchParams : undefined;
  return (
    <HomePageClient
      initialThreadId={null}
      initialPrompt={resolved?.q ?? null}
      forceChat
    />
  );
}
