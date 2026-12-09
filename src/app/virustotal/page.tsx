import type { Metadata } from "next";
import { VirusTotalClient } from "@/components/VirusTotalClient";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";

const VT_URL = `${SITE_URL}/virustotal`;

export const metadata: Metadata = {
  title: "VirusTotal APK Security Scan & SHA-256 — Ryno Music",
  description:
    "Verify the official Ryno Music Android APK before installing. View the 0/60+ VirusTotal security scan status, SHA-256 checksum, and safe installation steps.",
  alternates: {
    canonical: VT_URL,
  },
  openGraph: {
    type: "website",
    url: VT_URL,
    title: "VirusTotal APK Security Scan & SHA-256 — Ryno Music",
    description:
      "Verify the official Ryno Music Android APK before installing. View the 0/60+ VirusTotal security scan status, SHA-256 checksum, and safe installation steps.",
    siteName: SITE_NAME,
    images: [
      {
        url: "/assets/app-icon.png",
        width: 512,
        height: 512,
        alt: "Ryno Music VirusTotal Security Verification",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VirusTotal APK Security Scan & SHA-256 — Ryno Music",
    description:
      "Verify the official Ryno Music Android APK before installing. View the 0/60+ VirusTotal security scan status, SHA-256 checksum, and safe installation steps.",
    images: ["/assets/app-icon.png"],
  },
};

export default function VirusTotalPage() {
  const vtJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${VT_URL}/#webpage`,
        url: VT_URL,
        name: "VirusTotal APK Security Scan & SHA-256 — Ryno Music",
        description:
          "Official VirusTotal security verification and SHA-256 checksum guide for the Ryno Music Android APK.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#app` },
        dateModified: "2026-12-08",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${VT_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "VirusTotal Verification", item: VT_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vtJsonLd) }}
      />
      <VirusTotalClient />
    </>
  );
}
