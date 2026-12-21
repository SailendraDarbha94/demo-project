import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { hero, site } from "@/lib/content";
import "./globals.css";

// Inter for body text.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Fraunces for headings, with its optical-size axis so large titles keep their shape.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} – ${hero.title}`,
    template: `%s – ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior keeps the smooth anchor scrolling in globals.css from
    // also animating the jump to the top when Next.js changes route.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${fraunces.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-cream font-sans text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
