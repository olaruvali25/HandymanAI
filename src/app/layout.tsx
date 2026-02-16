import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { ConvexAuthNextjsServerProvider } from "@convex-dev/auth/nextjs/server";
import ConvexClientProvider from "@/components/convex-client-provider";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-inter",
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
        className={`${plusJakartaSans.variable} ${inter.variable} bg-[var(--bg)] text-[var(--text)] antialiased`}
        suppressHydrationWarning
      >
        <Script id="fixly-strip-bis-skin" strategy="beforeInteractive">
          {`
            (() => {
              const attr = "bis_skin_checked";
              const strip = (root) => {
                if (!root || typeof root.querySelectorAll !== "function") return;
                root.querySelectorAll("[" + attr + "]").forEach((node) => {
                  node.removeAttribute(attr);
                });
              };
              try {
                strip(document);
                const observer = new MutationObserver((mutations) => {
                  for (const mutation of mutations) {
                    if (
                      mutation.type === "attributes" &&
                      mutation.attributeName === attr &&
                      mutation.target instanceof Element
                    ) {
                      mutation.target.removeAttribute(attr);
                    }
                    if (mutation.type === "childList") {
                      mutation.addedNodes.forEach((node) => {
                        if (node instanceof Element) {
                          if (node.hasAttribute(attr)) {
                            node.removeAttribute(attr);
                          }
                          strip(node);
                        }
                      });
                    }
                  }
                });
                observer.observe(document.documentElement, {
                  subtree: true,
                  childList: true,
                  attributes: true,
                  attributeFilter: [attr],
                });
              } catch {}
            })();
          `}
        </Script>
        <ConvexAuthNextjsServerProvider storageNamespace="handymanai">
          <ConvexClientProvider>
            <AppShell>{children}</AppShell>
          </ConvexClientProvider>
        </ConvexAuthNextjsServerProvider>
      </body>
    </html>
  );
}
