import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const OUT_DIR = path.join(process.cwd(), "content", ".generated");
const INDEX_PATH = path.join(OUT_DIR, "blog-index.json");
const CAT_PATH = path.join(OUT_DIR, "blog-categories.json");

fs.mkdirSync(OUT_DIR, { recursive: true });

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function estimateReadingTime(words) {
  const mins = Math.max(1, Math.ceil(words / 220));
  return `${mins} min read`;
}

const files = fs.existsSync(BLOG_DIR)
  ? fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"))
  : [];

const posts = [];
const catCounts = new Map();

for (const file of files) {
  const slug = file.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
  const { data, content } = matter(raw);
  const words = Number(data.wordCount) || countWords(content);
  const category = String(data.category || "Guides");

  catCounts.set(category, (catCounts.get(category) || 0) + 1);

  posts.push({
    title: String(data.title || slug),
    slug: String(data.slug || slug),
    description: String(data.description || ""),
    date: String(data.date || "2026-12-01"),
    updatedAt: String(data.updatedAt || data.date || "2026-12-01"),
    category,
    pillar: String(data.pillar || category),
    tags: Array.isArray(data.tags) ? data.tags.slice(0, 6).map(String) : [],
    keywords: Array.isArray(data.keywords) ? data.keywords.slice(0, 4).map(String) : [],
    author: String(data.author || "Alok"),
    readingTime: String(data.readingTime || estimateReadingTime(words)),
    wordCount: words,
    featured: Boolean(data.featured),
  });
}

posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

const categories = Array.from(catCounts.entries())
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count);

fs.writeFileSync(INDEX_PATH, JSON.stringify(posts), "utf-8");
fs.writeFileSync(CAT_PATH, JSON.stringify(categories, null, 2), "utf-8");

console.log(`Indexed ${posts.length} posts across ${categories.length} categories into ${INDEX_PATH}`);
