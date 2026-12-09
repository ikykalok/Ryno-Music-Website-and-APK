import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { getAllPostsMeta, getAllCategories } from "@/lib/blog";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";
import { BookOpen, ArrowLeft } from "lucide-react";

const BLOG_URL = `${SITE_URL}/blog`;

export const metadata: Metadata = {
  title: "Ryno Music Blog — Android Audio & Offline Music Guides",
  description:
    "Practical Android audio guides on offline music playback, synced lyrics, Listen Together rooms, battery optimization, and VirusTotal APK verification.",
  alternates: {
    canonical: BLOG_URL,
  },
  openGraph: {
    type: "website",
    url: BLOG_URL,
    title: "Ryno Music Blog — Android Audio & Offline Music Guides",
    description:
      "Practical Android audio guides on offline music playback, synced lyrics, Listen Together rooms, battery optimization, and VirusTotal APK verification.",
    siteName: SITE_NAME,
    images: [
      {
        url: "/assets/app-icon.png",
        width: 512,
        height: 512,
        alt: "Ryno Music Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryno Music Blog — Android Audio & Offline Music Guides",
    description:
      "Practical Android audio guides on offline music playback, synced lyrics, Listen Together rooms, battery optimization, and VirusTotal APK verification.",
    images: ["/assets/app-icon.png"],
  },
};

export default function BlogIndexPage() {
  const posts = getAllPostsMeta();
  const categories = getAllCategories();

  const blogIndexJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${BLOG_URL}/#webpage`,
        url: BLOG_URL,
        name: "Ryno Music Blog — Android Audio & Offline Music Guides",
        description:
          "Practical Android audio guides on offline music playback, synced lyrics, Listen Together rooms, battery optimization, and VirusTotal APK verification.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: posts.map((post, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: `${BLOG_URL}/${post.slug}`,
            name: post.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${BLOG_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: BLOG_URL },
        ],
      },
    ],
  };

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogIndexJsonLd) }}
        />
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
              Step-by-step guides on offline Android playback, synced karaoke lyrics, Listen Together rooms, battery fixes, and VirusTotal APK verification.
            </p>
          </div>

          <BlogIndexClient posts={posts} categories={categories} />
        </div>
      </main>
    </>
  );
}
