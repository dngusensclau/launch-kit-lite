import type { MetadataRoute } from "next";
import { basePath, siteRoot } from "@/lib/base-path";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: `${basePath}/` }, sitemap: `${siteRoot}/sitemap.xml` };
}
