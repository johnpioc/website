import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import type { JSX } from "react";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const excalifont: ReturnType<typeof localFont> = localFont({
  src: "./fonts/excalifont.woff2",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["cursive"],
});

const etBook: ReturnType<typeof localFont> = localFont({
  src: [
    { path: "./fonts/et-book-regular.woff", weight: "400", style: "normal" },
    { path: "./fonts/et-book-bold.woff", weight: "700", style: "normal" },
    { path: "./fonts/et-book-italic.woff", weight: "400", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "serif"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteName, template: `%s | ${siteName}` },
  description: siteDescription,
  authors: [{ name: siteName, url: siteUrl }],
};

export default function RootLayout({ children }: LayoutProps<"/">): JSX.Element {
  return (
    <html lang="en-AU" className={etBook.className}>
      <body className="scheme-light bg-paper text-reading text-ink">
        <div className="mx-auto w-[calc(100%-clamp(2.5rem,10vw,8rem))] max-w-5xl">
          <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-line pt-[clamp(1.5rem,4vw,3rem)] pb-4">
            <Link
              href="/"
              className={`${excalifont.className} text-wordmark text-ink no-underline hover:underline`}
            >
              john pioc
            </Link>
          </header>
          <main className="max-w-3xl wrap-anywhere pt-[clamp(3rem,8vw,6rem)] pb-[clamp(4rem,10vw,8rem)]">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
