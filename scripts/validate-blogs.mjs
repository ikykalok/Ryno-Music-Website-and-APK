import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const MANIFEST_PATH = path.join(process.cwd(), "content", ".generated", "master-15000-topics.json");

const bannedPhrases = [
  "in today's fast-paced digital world",
  "let's delve into",
  "delve into",
  "in conclusion,",
  "it is important to note that",
  "game-changer",
  "tapestry"
];

const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));
const manifest = fs.existsSync(MANIFEST_PATH)
  ? new Set(JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf-8")).map((m) => m.slug))
  : new Set();

const seenSlugs = new Set();
const seenTitles = new Set();
let errors = 0;
let newBelow4000 = 0;
let clicheHits = 0;

for (const file of files) {
  const slug = file.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
  let parsed;
  try {
    parsed = matter(raw);
  } catch (e) {
    console.error(`Invalid YAML frontmatter in ${file}:`, e.message);
    errors++;
    continue;
  }

  const title = String(parsed.data.title || "");
  if (seenSlugs.has(slug)) {
    console.error(`Duplicate slug: ${slug}`);
    errors++;
  }
  seenSlugs.add(slug);

  if (seenTitles.has(title)) {
    console.error(`Duplicate title: ${title} (${file})`);
    errors++;
  }
  seenTitles.add(title);

  const wc = parsed.content.trim().split(/\s+/).filter(Boolean).length;
  if (manifest.has(slug) && wc < 4000) {
    newBelow4000++;
    if (newBelow4000 <= 5) {
      console.error(`New post under 4,000 words: ${file} (${wc} words)`);
    }
  }

  const lower = parsed.content.toLowerCase();
  for (const phrase of bannedPhrases) {
    if (lower.includes(phrase)) {
      clicheHits++;
      if (clicheHits <= 5) {
        console.error(`Banned phrase "${phrase}" in ${file}`);
      }
    }
  }
}

console.log(`Validated ${files.length} total MDX files (${manifest.size} new 15k posts).`);
console.log(`Errors: ${errors}, New posts < 4000 words: ${newBelow4000}, Banned cliche hits: ${clicheHits}`);

if (errors > 0 || newBelow4000 > 0 || clicheHits > 0) {
  process.exit(1);
}
console.log("ALL VALIDATION GATES PASSED!");
