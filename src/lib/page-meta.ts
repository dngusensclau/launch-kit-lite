import type { Metadata } from "next";
import { site } from "@/content/site";
import { siteRoot } from "./base-path";

// Per-page title, description, canonical and Open Graph, so sub-pages don't inherit the home page's.
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `${siteRoot}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: site.name, title: `${title} | ${site.name}`, description, url },
  };
}
