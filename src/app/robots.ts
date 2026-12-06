import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/blog/"],
      },
    ],
    sitemap: "https://rynomusic.vercel.app/sitemap.xml",
  };
}
