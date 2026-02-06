import type { Metadata } from "next";
import { IBM_Plex_Sans, Sora } from "next/font/google";
import { ConvexAuthNextjsServerProvider } from "@convex-dev/auth/nextjs/server";
import ConvexClientProvider from "@/components/convex-client-provider";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: {
    default: "Fixly",
    template: "%s | Fixly",
  },
  description:
    "Fast, reliable step-by-step home repair guidance powered by Fixly.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${plexSans.variable} ${sora.variable} bg-[var(--bg)] text-[var(--text)] antialiased`}
        suppressHydrationWarning
      >
        <ConvexAuthNextjsServerProvider storageNamespace="handymanai">
          <ConvexClientProvider>
            <AppShell>
              {children}
            </AppShell>
          </ConvexClientProvider>
        </ConvexAuthNextjsServerProvider>
      </body>
    </html>
  );
}
