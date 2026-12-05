import type { MetadataRoute } from "next";
import { siteRoot } from "@/lib/base-path";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacy"].map((p) => ({ url: `${siteRoot}${p}` }));
}
