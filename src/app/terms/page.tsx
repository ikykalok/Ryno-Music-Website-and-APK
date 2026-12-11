import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Scale, ArrowLeft } from "lucide-react";

import { SITE_NAME, SITE_URL } from "@/lib/site-config";

const TERMS_URL = `${SITE_URL}/terms`;

export const metadata: Metadata = {
  title: "Terms & Conditions — Open-Source License | Ryno Music",
  description:
    "Review the Terms & Conditions for Ryno Music: personal non-commercial audio streaming, third-party client notice, offline caching rules, and APK safety.",
  alternates: {
    canonical: TERMS_URL,
  },
  openGraph: {
    type: "website",
    url: TERMS_URL,
    title: "Terms & Conditions — Open-Source License | Ryno Music",
    description:
      "Review the Terms & Conditions for Ryno Music: personal non-commercial audio streaming, third-party client notice, offline caching rules, and APK safety.",
    siteName: SITE_NAME,
    images: [{ url: "/assets/app-icon.png", width: 512, height: 512, alt: "Ryno Music Terms & Conditions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions — Open-Source License | Ryno Music",
    description:
      "Review the Terms & Conditions for Ryno Music: personal non-commercial audio streaming, third-party client notice, offline caching rules, and APK safety.",
    images: ["/assets/app-icon.png"],
  },
};

const TERMS_SECTIONS = [
  {
    num: "01",
    title: "Acceptance of Terms",
    body: "By downloading, installing, or using Ryno Music, you agree to these Terms & Conditions. If you do not agree with any part of these terms, please discontinue use of the application.",
    bullets: [
      "Applies to all official APK releases and this website.",
      "Intended for personal, non-commercial audio streaming.",
    ],
  },
  {
    num: "02",
    title: "Third-Party Client Disclaimer",
    body: "Ryno Music is an independent, open-source third-party client. It is not affiliated with, endorsed by, or sponsored by Google LLC or YouTube.",
    bullets: [
      "All trademarks, logos, and media belong to their respective owners.",
      "Content availability depends on public upstream endpoints.",
    ],
  },
  {
    num: "03",
    title: "Permitted Use & Offline Caching",
    body: "Offline playback features are provided solely for personal convenience. You agree not to redistribute, sell, or commercially exploit any audio streams or cached files.",
    bullets: [
      "Keep downloaded tracks strictly for personal offline listening.",
      "Respect copyright laws applicable in your jurisdiction.",
    ],
  },
  {
    num: "04",
    title: "Open-Source Warranty Disclaimer",
    body: "Ryno Music is provided \"as is\" without warranties of any kind, either express or implied. While every release is verified for safety, we are not liable for any indirect damages arising from app usage.",
    bullets: [
      "Always download APKs exclusively from our official GitHub Releases.",
      "Verify SHA-256 checksums on our VirusTotal page before installing.",
    ],
  },
];

export default function TermsPage() {
  const termsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${TERMS_URL}/#webpage`,
        url: TERMS_URL,
        name: "Terms & Conditions — Open-Source License | Ryno Music",
        description:
          "Terms of use, third-party client disclaimer, and open-source guidelines for Ryno Music.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        dateModified: "2026-12-08",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${TERMS_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Terms & Conditions", item: TERMS_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsJsonLd) }}
      />
      <SiteNav />
      <main
        className="sage-redesign-scope neo-pastel-scope"
        style={{
          minHeight: "100vh",
          paddingTop: "110px",
          paddingBottom: "84px",
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        <div className="np-container np-container--narrow">
          <div style={{ marginBottom: "24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <Link href="/" className="np-btn np-btn--white" style={{ padding: "8px 16px", fontSize: "0.86rem" }}>
              <ArrowLeft size={16} strokeWidth={2.4} />
              Back to Home
            </Link>
            <nav aria-label="Breadcrumb" style={{ fontSize: "0.84rem", fontWeight: 600, color: "#4A5848" }}>
              <Link href="/" style={{ color: "#1F291E", textDecoration: "none" }}>Home</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <span>Terms &amp; Conditions</span>
            </nav>
          </div>

          {/* Pastel Sky Blue Hero Banner */}
          <div
            className="np-card np-card--major np-card--sky"
            style={{ padding: "clamp(24px, 4vw, 44px)", marginBottom: "28px" }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
              <div className="np-icon-box" aria-hidden="true">
                <Scale size={22} strokeWidth={2.2} />
              </div>
              <span className="np-pill np-pill--white">Effective: December 8, 2026</span>
              <span className="np-pill np-pill--yellow">Open Source</span>
            </div>
            <h1 className="np-title" style={{ marginBottom: "12px" }}>
              Terms &amp; Conditions
            </h1>
            <p className="np-subtitle">
              Clear, straightforward guidelines for using Ryno Music responsibly on Android.
            </p>
          </div>

          {/* Legal Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {TERMS_SECTIONS.map((sec) => (
              <section
                key={sec.num}
                className="np-card np-card--white"
                style={{ padding: "24px 28px" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                  <span className="np-pill np-pill--mint" style={{ padding: "4px 12px", fontSize: "0.75rem" }}>
                    {sec.num}
                  </span>
                  <h2 style={{ fontSize: "1.2rem", fontWeight: 700, margin: 0, color: "#1F291E" }}>
                    {sec.title}
                  </h2>
                </div>
                <p style={{ fontSize: "0.96rem", fontWeight: 400, lineHeight: 1.68, margin: "0 0 14px 0", color: "#4A5848" }}>
                  {sec.body}
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  {sec.bullets.map((b) => (
                    <li key={b} style={{ fontSize: "0.92rem", fontWeight: 500, color: "#1F291E" }}>
                      {b}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
