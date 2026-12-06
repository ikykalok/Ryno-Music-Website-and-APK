import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { getAllPostsMeta, getAllCategories } from "@/lib/blog";
import { BookOpen, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Ryno Music Blog — Android Audio, Offline Music & APK Guides",
  description:
    "Deep-dive guides on offline Android music playback, audio codecs, synced lyrics, APK security verification, battery optimization, and open-source listening.",
  alternates: {
    canonical: "https://rynomusic.vercel.app/blog",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPostsMeta();
  const categories = getAllCategories();

  return (
    <>
      <SiteNav />
      <main
        className="neo-pastel-scope"
        style={{
          minHeight: "100vh",
          paddingTop: "110px",
          paddingBottom: "84px",
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        <div className="np-container">
          <div style={{ marginBottom: "22px" }}>
            <Link href="/" className="np-btn np-btn--white" style={{ padding: "8px 16px", fontSize: "0.86rem" }}>
              <ArrowLeft size={16} strokeWidth={2.4} />
              Back to Home
            </Link>
          </div>

          {/* Blog Hero Banner */}
          <div
            className="np-card np-card--major np-card--yellow"
            style={{
              padding: "clamp(24px, 4vw, 44px)",
              marginBottom: "32px",
              backgroundImage: "radial-gradient(rgba(17, 17, 17, 0.08) 1.25px, transparent 1.25px)",
              backgroundSize: "18px 18px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
              <span className="np-pill np-pill--white">
                <BookOpen size={14} strokeWidth={2.4} />
                Ryno Music Editorial
              </span>
              <span className="np-pill np-pill--mint">{posts.length} Guides</span>
            </div>
            <h1 className="np-title" style={{ marginBottom: "10px" }}>
              The Android Audio &amp; Offline Music Library
            </h1>
            <p className="np-subtitle">
              Practical, tested guides on offline listening, lossless codecs, APK verification, Android battery fixes, and open-source music workflows.
            </p>
          </div>

          <BlogIndexClient posts={posts} categories={categories} />
        </div>
      </main>
    </>
  );
}
