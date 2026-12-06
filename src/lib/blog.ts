import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const INDEX_PATH = path.join(process.cwd(), "content", ".generated", "blog-index.json");
const CAT_PATH = path.join(process.cwd(), "content", ".generated", "blog-categories.json");

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPostMeta {
  title: string;
  slug: string;
  description: string;
  date: string;
  updatedAt: string;
  category: string;
  pillar?: string;
  tags: string[];
  keywords: string[];
  author: string;
  readingTime: string;
  wordCount?: number;
  featured: boolean;
  faqs?: BlogFaq[];
}

export interface BlogPost extends BlogPostMeta {
  content: string;
  headings: TocHeading[];
  faqs: BlogFaq[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function extractHeadings(markdown: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const lines = markdown.split(/\r?\n/);
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const text = h2[1].replace(/[*_`]/g, "").trim();
      headings.push({ id: slugifyHeading(text), text, level: 2 });
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      const text = h3[1].replace(/[*_`]/g, "").trim();
      headings.push({ id: slugifyHeading(text), text, level: 3 });
    }
  }
  return headings;
}

function estimateReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  const mins = Math.max(1, Math.ceil(words / 220));
  return `${mins} min read`;
}

export function getAllPostSlugs(): string[] {
  if (fs.existsSync(INDEX_PATH)) {
    return getAllPostsMeta().map((p) => p.slug);
  }
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getFeaturedOrTopSlugs(limit = 60): string[] {
  const all = getAllPostsMeta();
  const featured = all.filter((p) => p.featured).map((p) => p.slug);
  const rest = all.filter((p) => !p.featured).map((p) => p.slug);
  return [...featured, ...rest].slice(0, limit);
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    title: String(data.title || slug),
    slug: String(data.slug || slug),
    description: String(data.description || ""),
    date: String(data.date || "2026-12-01"),
    updatedAt: String(data.updatedAt || data.date || "2026-12-01"),
    category: String(data.category || "Guides"),
    pillar: String(data.pillar || data.category || "Guides"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
    author: String(data.author || "Alok"),
    readingTime: String(data.readingTime || estimateReadingTime(content)),
    wordCount: Number(data.wordCount) || content.trim().split(/\s+/).length,
    featured: Boolean(data.featured),
    faqs: Array.isArray(data.faqs)
      ? data.faqs.map((f: { question?: string; answer?: string }) => ({
          question: String(f.question || ""),
          answer: String(f.answer || ""),
        }))
      : [],
    content,
    headings: extractHeadings(content),
  };
}

let cachedMeta: BlogPostMeta[] | null = null;

export function getAllPostsMeta(): BlogPostMeta[] {
  if (cachedMeta) {
    return cachedMeta;
  }

  if (fs.existsSync(INDEX_PATH)) {
    try {
      const raw = fs.readFileSync(INDEX_PATH, "utf-8");
      const parsed = JSON.parse(raw) as BlogPostMeta[];
      cachedMeta = parsed;
      return parsed;
    } catch {
      // Fallback to fs scan below
    }
  }

  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));
  const posts: BlogPostMeta[] = [];

  for (const file of files) {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
    const { data, content } = matter(raw);

    posts.push({
      title: String(data.title || slug),
      slug: String(data.slug || slug),
      description: String(data.description || ""),
      date: String(data.date || "2026-12-01"),
      updatedAt: String(data.updatedAt || data.date || "2026-12-01"),
      category: String(data.category || "Guides"),
      pillar: String(data.pillar || data.category || "Guides"),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : [],
      author: String(data.author || "Alok"),
      readingTime: String(data.readingTime || estimateReadingTime(content)),
      wordCount: Number(data.wordCount) || content.trim().split(/\s+/).length,
      featured: Boolean(data.featured),
    });
  }

  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  cachedMeta = posts;
  return posts;
}

export function getRelatedPosts(current: BlogPostMeta, limit = 6): BlogPostMeta[] {
  const all = getAllPostsMeta();
  const related: BlogPostMeta[] = [];

  for (const p of all) {
    if (p.slug !== current.slug && p.category === current.category) {
      related.push(p);
      if (related.length >= limit) return related;
    }
  }

  for (const p of all) {
    if (p.slug !== current.slug && p.category !== current.category) {
      related.push(p);
      if (related.length >= limit) return related;
    }
  }

  return related;
}

export function getAllCategories(): string[] {
  if (fs.existsSync(CAT_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(CAT_PATH, "utf-8")) as { name: string; count: number }[];
      return parsed.map((c) => c.name);
    } catch {
      // Fallback
    }
  }
  const all = getAllPostsMeta();
  const set = new Set<string>();
  for (const p of all) {
    if (p.category) set.add(p.category);
  }
  return Array.from(set);
}
