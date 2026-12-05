import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { themeCss } from "@/lib/themes";
import { bootScript } from "@/lib/boot-script";
import { siteRoot } from "@/lib/base-path";

const body = Geist({ variable: "--font-body", subsets: ["latin"] });
const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });

const title = `${site.name}: ${site.tagline}`;
export const metadata: Metadata = {
  metadataBase: new URL(`${siteRoot}/`),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: `${siteRoot}/` },
  openGraph: { type: "website", siteName: site.name, title, description: site.description, url: `${siteRoot}/` },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#07070b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" data-theme={site.theme} suppressHydrationWarning className={`${body.variable} ${display.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        {/* Theme colors, generated at build time; the build fails if any theme misses WCAG AA contrast. */}
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
