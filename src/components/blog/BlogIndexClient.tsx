"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Clock, Calendar, ArrowRight, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import type { BlogPostMeta } from "@/lib/blog";

const POSTS_PER_PAGE = 12;

const CATEGORY_TONES: Record<string, string> = {
  "Offline & Ad-Free": "np-card--mint",
  "Audio Quality & Codecs": "np-card--sky",
  "Lyrics & Playlists": "np-card--lavender",
  "APK Safety & Privacy": "np-card--yellow",
  "Android Optimization": "np-card--peach",
  "App Guides & Comparisons": "np-card--blush",
  "Study & Lifestyle Audio": "np-card--mint",
  "Music Tech & Trends": "np-card--sky",
};

export function BlogIndexClient({
  posts,
  categories,
}: {
  posts: BlogPostMeta[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get("q");
    if (qParam) setQuery(qParam);
  }, []);

  const featuredPosts = useMemo(
    () => posts.filter((p) => p.featured).slice(0, 3),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [posts, query, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  const handleSearchChange = (val: string) => {
    setQuery(val);
    setPage(1);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
      {/* Search & Category Filter Bar */}
      <div className="np-card np-card--white" style={{ padding: "22px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            border: "1px solid rgba(120, 149, 117, 0.5)",
            borderRadius: "9999px",
            padding: "10px 18px",
            backgroundColor: "#F7F8EE",
            marginBottom: "18px",
          }}
        >
          <Search size={18} strokeWidth={2.2} style={{ flexShrink: 0, color: "#789575" }} />
          <input
            type="search"
            value={query}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={`Search ${posts.length} guides, codecs, Android fixes, APK safety...`}
            aria-label="Search blog posts"
            style={{
              width: "100%",
              border: "none",
              outline: "none",
              background: "transparent",
              fontSize: "0.96rem",
              fontWeight: 500,
              color: "#1F291E",
            }}
          />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <button
            type="button"
            onClick={() => handleCategoryChange("All")}
            className={`np-btn ${selectedCategory === "All" ? "" : "np-btn--white"}`}
            style={{ padding: "6px 14px", fontSize: "0.82rem" }}
          >
            All ({posts.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`np-btn ${selectedCategory === cat ? "" : "np-btn--white"}`}
              style={{ padding: "6px 14px", fontSize: "0.82rem" }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Strip (only when no search/filter active on page 1) */}
      {selectedCategory === "All" && !query.trim() && safePage === 1 && featuredPosts.length > 0 && (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
            <span className="np-pill np-pill--yellow">
              <Sparkles size={13} strokeWidth={2.4} />
              Featured Guides
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "20px",
            }}
          >
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={`np-card np-card--interactive ${CATEGORY_TONES[post.category] || "np-card--yellow"}`}
                style={{
                  padding: "24px",
                  textDecoration: "none",
                  color: "#1F291E",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "16px",
                }}
              >
                <div>
                  <span className="np-pill np-pill--white" style={{ padding: "4px 10px", fontSize: "0.72rem", marginBottom: "12px" }}>
                    {post.category}
                  </span>
                  <h2 style={{ fontSize: "1.2rem", fontWeight: 700, lineHeight: 1.32, margin: "0 0 8px 0", color: "#1F291E" }}>
                    {post.title}
                  </h2>
                  <p style={{ fontSize: "0.9rem", fontWeight: 400, lineHeight: 1.6, color: "#4A5848", margin: 0 }}>
                    {post.description}
                  </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.8rem", fontWeight: 700 }}>
                  <span>{post.readingTime}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    Read Guide <ArrowRight size={14} strokeWidth={2.5} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Results Count */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "#4A5848" }}>
          Showing {paginatedPosts.length} of {filteredPosts.length} articles
        </span>
        <span style={{ fontSize: "0.86rem", fontWeight: 600, color: "#4A5848" }}>
          Page {safePage} of {totalPages}
        </span>
      </div>

      {/* Main Post Grid */}
      {paginatedPosts.length === 0 ? (
        <div className="np-card np-card--white" style={{ padding: "40px", textAlign: "center" }}>
          <p style={{ fontSize: "1.05rem", fontWeight: 700, margin: "0 0 12px 0" }}>
            No articles matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
              setPage(1);
            }}
            className="np-btn"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {paginatedPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="np-card np-card--interactive np-card--white"
              style={{
                padding: "22px",
                textDecoration: "none",
                color: "#1F291E",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "14px",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                  <span className="np-pill np-pill--sky" style={{ padding: "3px 10px", fontSize: "0.7rem" }}>
                    {post.category}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "0.76rem", fontWeight: 500, color: "#4A5848" }}>
                    <Clock size={13} strokeWidth={2.2} />
                    {post.readingTime}
                  </span>
                </div>
                <h2 style={{ fontSize: "1.12rem", fontWeight: 700, lineHeight: 1.35, margin: "0 0 8px 0", color: "#1F291E" }}>
                  {post.title}
                </h2>
                <p style={{ fontSize: "0.88rem", fontWeight: 400, lineHeight: 1.6, color: "#4A5848", margin: 0 }}>
                  {post.description}
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "10px", borderTop: "1px solid rgba(120,149,117,0.28)", fontSize: "0.78rem", fontWeight: 600, color: "#4A5848" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <Calendar size={13} strokeWidth={2.2} />
                  {post.date}
                </span>
                <span style={{ color: "#627E5F", display: "inline-flex", alignItems: "center", gap: "4px", fontWeight: 700 }}>
                  Read <ArrowRight size={13} strokeWidth={2.5} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", paddingTop: "8px" }}>
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="np-btn np-btn--white"
            style={{ padding: "9px 16px", opacity: safePage <= 1 ? 0.5 : 1 }}
          >
            <ChevronLeft size={16} strokeWidth={2.5} />
            Prev
          </button>

          <span className="np-pill np-pill--yellow" style={{ padding: "8px 16px" }}>
            {safePage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="np-btn np-btn--white"
            style={{ padding: "9px 16px", opacity: safePage >= totalPages ? 0.5 : 1 }}
          >
            Next
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
}
