import type { MetadataRoute } from "next";
import { getAllPostsMeta } from "@/lib/blog";

const SITE_URL = "https://rynomusic.vercel.app";
const CHUNK_SIZE = 4000;

export async function generateSitemaps() {
  const posts = getAllPostsMeta();
  const totalChunks = Math.max(1, Math.ceil((posts.length + 10) / CHUNK_SIZE));
  return Array.from({ length: totalChunks }, (_, id) => ({ id }));
}

export default async function sitemap({
  id,
}: {
  id: number | Promise<number>;
}): Promise<MetadataRoute.Sitemap> {
  const chunkId = Number(await id);
  const posts = getAllPostsMeta();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/virustotal`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/privacy`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/terms`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/features`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];

  const start = chunkId * CHUNK_SIZE;
  const end = start + CHUNK_SIZE;
  const slice = posts.slice(start, end);

  const blogRoutes: MetadataRoute.Sitemap = slice.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.date),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return chunkId === 0 ? [...staticRoutes, ...blogRoutes] : blogRoutes;
}
