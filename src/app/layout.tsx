import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { BookmarksProvider } from "@/components/jobs/bookmarks-provider";
import { Toaster } from "@/components/ui/sonner";
import { SITE } from "@/lib/constants";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SelectGen | Global Talent Solutions",
    template: "%s | SelectGen",
  },
  description: SITE.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground">
        <BookmarksProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-gold focus:px-3 focus:py-2 focus:text-navy"
          >
            Skip to content
          </a>
          <Header />
          <main id="main-content" className="min-w-0 flex-1 overflow-x-clip">
            {children}
          </main>
          <Footer />
          <Toaster />
        </BookmarksProvider>
      </body>
    </html>
  );
}
