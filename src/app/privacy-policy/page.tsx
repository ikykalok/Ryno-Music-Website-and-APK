import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Shield, HardDrive, Download, ArrowLeft, FileText } from "lucide-react";

import { SITE_NAME, SITE_URL } from "@/lib/site-config";

const PRIVACY_URL = `${SITE_URL}/privacy`;

export const metadata: Metadata = {
  title: "Privacy Policy — Zero-Tracker Music App | Ryno Music",
  description:
    "Read Ryno Music's privacy policy: zero analytics SDKs, zero ad trackers, local-first playlist storage, and direct open-source Android APK distribution.",
  alternates: {
    canonical: PRIVACY_URL,
  },
  openGraph: {
    type: "website",
    url: PRIVACY_URL,
    title: "Privacy Policy — Zero-Tracker Music App | Ryno Music",
    description:
      "Read Ryno Music's privacy policy: zero analytics SDKs, zero ad trackers, local-first playlist storage, and direct open-source Android APK distribution.",
    siteName: SITE_NAME,
    images: [{ url: "/assets/app-icon.png", width: 512, height: 512, alt: "Ryno Music Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — Zero-Tracker Music App | Ryno Music",
    description:
      "Read Ryno Music's privacy policy: zero analytics SDKs, zero ad trackers, local-first playlist storage, and direct open-source Android APK distribution.",
    images: ["/assets/app-icon.png"],
  },
};

const QUICK_GLANCE = [
  {
    title: "Zero Invasive Tracking",
    desc: "No analytics SDKs, no ad networks, and no behavioral profiling.",
    tone: "np-card--mint",
    icon: <Shield size={20} strokeWidth={2.2} />,
  },
  {
    title: "Local Storage Only",
    desc: "Your playlists, favorites, and offline songs stay on your device.",
    tone: "np-card--sky",
    icon: <HardDrive size={20} strokeWidth={2.2} />,
  },
  {
    title: "Direct Official APK",
    desc: "Distributed straight from our verified GitHub Releases.",
    tone: "np-card--peach",
    icon: <Download size={20} strokeWidth={2.2} />,
  },
];

const POLICY_SECTIONS = [
  {
    num: "01",
    title: "Information We Do Not Collect",
    body: "Ryno Music is built with a strict local-first architecture. We do not collect, store, sell, or share your personal identity, email address, phone number, contacts, or listening history on external servers.",
  },
  {
    num: "02",
    title: "Local Device Storage",
    body: "All user preferences, theme settings, cached playlists, and downloaded offline tracks are stored locally on your Android device. Uninstalling the app or clearing app storage removes this data completely.",
  },
  {
    num: "03",
    title: "Third-Party Media & Lyrics APIs",
    body: "When you search for tracks, stream audio, or load synchronized lyrics, the app communicates directly with public YouTube Music and lyrics endpoints. These requests are made directly from your device without passing through any Ryno Music tracking proxy.",
  },
  {
    num: "04",
    title: "Listen Together Sessions",
    body: "If you join or host a Listen Together room, temporary room codes and playback timestamps are relayed only for the duration of the active session and are never logged permanently.",
  },
  {
    num: "05",
    title: "Contact & Updates",
    body: "This policy may be updated alongside major app releases. If you have any privacy questions, you can reach us via our official GitHub repository.",
  },
];

export default function PrivacyPolicyPage() {
  const privacyJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PRIVACY_URL}/#webpage`,
        url: PRIVACY_URL,
        name: "Privacy Policy — Zero-Tracker Music App | Ryno Music",
        description:
          "Ryno Music privacy policy detailing zero tracking, local-first storage, and direct open-source streaming.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        dateModified: "2026-12-08",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PRIVACY_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Privacy Policy", item: PRIVACY_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyJsonLd) }}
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
              <span>Privacy Policy</span>
            </nav>
          </div>

          {/* Pastel Hero Banner */}
          <div
            className="np-card np-card--major np-card--lavender"
            style={{ padding: "clamp(24px, 4vw, 44px)", marginBottom: "28px" }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
              <div className="np-icon-box" aria-hidden="true">
                <FileText size={22} strokeWidth={2.2} />
              </div>
              <span className="np-pill np-pill--white">Last Updated: December 8, 2026</span>
            </div>
            <h1 className="np-title" style={{ marginBottom: "12px" }}>
              Privacy Policy
            </h1>
            <p className="np-subtitle">
              Your music belongs to you. Ryno Music is designed from the ground up to respect your privacy with zero invasive tracking.
            </p>
          </div>

          {/* Quick-Glance Summary Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
              marginBottom: "32px",
            }}
          >
            {QUICK_GLANCE.map((item) => (
              <div
                key={item.title}
                className={`np-card ${item.tone}`}
                style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}
              >
                <div className="np-icon-box" style={{ width: "40px", height: "40px" }}>
                  {item.icon}
                </div>
                <div>
                  <h2 style={{ fontSize: "1.02rem", fontWeight: 700, margin: "0 0 4px 0", color: "#1F291E" }}>
                    {item.title}
                  </h2>
                  <p style={{ fontSize: "0.88rem", fontWeight: 400, lineHeight: 1.55, margin: 0, color: "#4A5848" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Numbered Policy Sections */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {POLICY_SECTIONS.map((sec) => (
              <section
                key={sec.num}
                className="np-card np-card--white"
                style={{ padding: "24px 28px" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                  <span className="np-pill np-pill--yellow" style={{ padding: "4px 12px", fontSize: "0.75rem" }}>
                    {sec.num}
                  </span>
                  <h2 style={{ fontSize: "1.2rem", fontWeight: 700, margin: 0, color: "#1F291E" }}>
                    {sec.title}
                  </h2>
                </div>
                <p style={{ fontSize: "0.96rem", fontWeight: 400, lineHeight: 1.68, margin: 0, color: "#4A5848" }}>
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
