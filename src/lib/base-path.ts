import { site } from "@/content/site";

// Set BASE_PATH when the site lives in a sub-folder (e.g. GitHub Pages project sites: BASE_PATH=/my-repo).
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Absolute site root for canonical, Open Graph, sitemap and robots. Adds the sub-folder unless site.url already ends with it.
const root = site.url.replace(/\/+$/, "");
export const siteRoot = basePath && !root.endsWith(basePath) ? root + basePath : root;
