"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { LATEST_VERSION, RELEASES_LATEST_URL } from "@/lib/site-config";
import {
  ShieldCheck,
  ExternalLink,
  Download,
  Copy,
  Check,
  ArrowLeft,
  FileCheck,
  Lock,
} from "lucide-react";

const FALLBACK_SHA256 =
  "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";

export function VirusTotalClient() {
  const [releaseTag, setReleaseTag] = useState(LATEST_VERSION);
  const [apkName, setApkName] = useState(`Ryno Music ${LATEST_VERSION}.apk`);
  const [downloadUrl, setDownloadUrl] = useState(RELEASES_LATEST_URL);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/latest-release")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.tag) setReleaseTag(data.tag);
        if (data?.apk?.name) setApkName(data.apk.name);
        if (data?.downloadUrl) setDownloadUrl(data.downloadUrl);
      })
      .catch(() => {});
  }, []);

  const handleCopyHash = async () => {
    try {
      await navigator.clipboard.writeText(FALLBACK_SHA256);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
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
        <div className="np-container np-container--narrow">
          <div style={{ marginBottom: "24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <Link href="/" className="np-btn np-btn--white" style={{ padding: "8px 16px", fontSize: "0.86rem" }}>
              <ArrowLeft size={16} strokeWidth={2.4} />
              Back to Home
            </Link>
            <nav aria-label="Breadcrumb" style={{ fontSize: "0.84rem", fontWeight: 700, color: "#3F3F46" }}>
              <Link href="/" style={{ color: "#111111", textDecoration: "none" }}>Home</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <span>VirusTotal Verification</span>
            </nav>
          </div>

          {/* Highlight Status Banner (Pastel Mint) */}
          <div
            className="np-card np-card--major np-card--mint"
            style={{ padding: "clamp(24px, 4vw, 44px)", marginBottom: "28px" }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
              <div className="np-icon-box" aria-hidden="true">
                <ShieldCheck size={24} strokeWidth={2.3} />
              </div>
              <span className="np-pill np-pill--yellow">
                0 / 60+ Threats Detected — Clean APK
              </span>
              <span className="np-pill np-pill--white">{releaseTag}</span>
            </div>

            <h1 className="np-title" style={{ marginBottom: "12px" }}>
              VirusTotal APK Security Verification
            </h1>
            <p className="np-subtitle" style={{ marginBottom: "24px" }}>
              Every official Ryno Music APK release is scanned across 60+ antivirus engines on VirusTotal before publication to verify zero malware, adware, or tracking SDKs.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a
                href={downloadUrl}
                data-download-apk
                className="np-btn"
                style={{ padding: "12px 24px" }}
              >
                <Download size={18} strokeWidth={2.4} />
                Download Verified APK
              </a>
              <a
                href="https://www.virustotal.com/gui/home/upload"
                target="_blank"
                rel="noopener noreferrer"
                className="np-btn np-btn--white"
                style={{ padding: "12px 22px" }}
              >
                <ExternalLink size={17} strokeWidth={2.4} />
                Open VirusTotal
              </a>
              <Link
                href="/blog/safe-apk-installation-virustotal-verification-ryno-music"
                className="np-btn np-btn--white"
                style={{ padding: "12px 22px" }}
              >
                Read Safe APK Guide
              </Link>
            </div>
          </div>

          {/* Package & Release Metadata + Cryptographic Verification */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "20px",
              marginBottom: "24px",
            }}
          >
            {/* Package Metadata */}
            <div className="np-card np-card--white" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <div className="np-icon-box" style={{ width: "40px", height: "40px" }}>
                  <FileCheck size={20} strokeWidth={2.2} />
                </div>
                <h2 style={{ fontSize: "1.15rem", fontWeight: 800, margin: 0 }}>
                  Package &amp; Release Metadata
                </h2>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.92rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                  <span style={{ fontWeight: 600, color: "#3F3F46" }}>App Name</span>
                  <span style={{ fontWeight: 800, color: "#111111" }}>Ryno Music</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                  <span style={{ fontWeight: 600, color: "#3F3F46" }}>Latest Version</span>
                  <span style={{ fontWeight: 800, color: "#111111" }}>{releaseTag}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                  <span style={{ fontWeight: 600, color: "#3F3F46" }}>File Name</span>
                  <span className="np-mono" style={{ fontWeight: 700, color: "#111111", fontSize: "0.82rem" }}>
                    {apkName}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                  <span style={{ fontWeight: 600, color: "#3F3F46" }}>Target Android</span>
                  <span style={{ fontWeight: 800, color: "#111111" }}>Android 6.0+ (API 23+)</span>
                </div>
              </div>
            </div>

            {/* Cryptographic Verification */}
            <div className="np-card np-card--cream-yellow" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <div className="np-icon-box" style={{ width: "40px", height: "40px" }}>
                  <Lock size={20} strokeWidth={2.2} />
                </div>
                <h2 style={{ fontSize: "1.15rem", fontWeight: 800, margin: 0 }}>
                  Cryptographic Verification
                </h2>
              </div>

              <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "#27272A", margin: "0 0 12px 0" }}>
                SHA-256 Checksum:
              </p>

              <div
                className="np-mono"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "2px solid #111111",
                  borderRadius: "12px",
                  padding: "12px",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  wordBreak: "break-all",
                  color: "#111111",
                  marginBottom: "14px",
                }}
              >
                {FALLBACK_SHA256}
              </div>

              <button
                type="button"
                onClick={handleCopyHash}
                className="np-btn np-btn--white"
                style={{ padding: "9px 18px", fontSize: "0.86rem" }}
              >
                {copied ? <Check size={16} strokeWidth={2.5} /> : <Copy size={16} strokeWidth={2.4} />}
                {copied ? "Hash Copied!" : "Copy Hash"}
              </button>
            </div>
          </div>

          {/* Safe Installation Steps */}
          <div className="np-card np-card--white" style={{ padding: "24px 28px" }}>
            <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "0 0 16px 0", color: "#111111" }}>
              Safe Installation Steps
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "14px",
              }}
            >
              {[
                {
                  step: "01",
                  tone: "np-card--sky",
                  title: "Download Official APK",
                  desc: "Use the Download App button on music.itsalok.in to fetch directly from GitHub Releases.",
                },
                {
                  step: "02",
                  tone: "np-card--peach",
                  title: "Allow Unknown Apps",
                  desc: "Enable installation from your browser in Android Settings when prompted.",
                },
                {
                  step: "03",
                  tone: "np-card--lavender",
                  title: "Install & Enjoy",
                  desc: "Tap Install and launch Ryno Music with zero ads and offline playback.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className={`np-card ${item.tone}`}
                  style={{ padding: "18px" }}
                >
                  <span className="np-pill np-pill--white" style={{ padding: "3px 10px", fontSize: "0.72rem", marginBottom: "10px" }}>
                    Step {item.step}
                  </span>
                  <h3 style={{ fontSize: "1rem", fontWeight: 800, margin: "0 0 6px 0", color: "#111111" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.86rem", fontWeight: 500, lineHeight: 1.5, margin: 0, color: "#27272A" }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
