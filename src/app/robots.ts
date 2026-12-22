import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://amcreed1999.github.io/sitemap.xml",
    host: "https://amcreed1999.github.io",
  };
}
