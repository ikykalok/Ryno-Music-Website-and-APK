"use client";

import { useEffect, useState } from "react";
import { Download, Heart, Copy, Check, Coffee, Sparkles } from "lucide-react";
import { RELEASES_LATEST_URL } from "@/lib/site-config";

function GithubIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function SupportSection({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(RELEASES_LATEST_URL);
  const [hasApk, setHasApk] = useState(false);
  const upiId = "7014180967@fam";

  useEffect(() => {
    fetch("/api/latest-apk")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.downloadUrl) setDownloadUrl(data.downloadUrl);
        if (typeof data?.hasApk === "boolean") setHasApk(data.hasApk);
      })
      .catch(() => {});
  }, []);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const input = document.createElement("input");
      input.value = upiId;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="about"
      data-anchor="support"
      className={`np-section ${className}`}
      aria-label="About Alok and Support Ryno Music"
    >
      <div id="support" style={{ position: "relative", top: "-90px" }} aria-hidden="true" />
      <div className="np-container">
        <div className="np-support-grid">
          {/* Card 1 (LEFT): About Alok */}
          <div
            className="np-card np-card--major np-card--lavender"
            style={{
              padding: "clamp(26px, 4vw, 40px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "24px",
            }}
          >
            <div>
              <span className="np-pill np-pill--white" style={{ marginBottom: "14px" }}>
                <Sparkles size={14} strokeWidth={2.4} />
                Built By A Student
              </span>
              <h2
                className="np-title"
                style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.35rem)", marginBottom: "12px" }}
              >
                Hi, I&apos;m Alok.
              </h2>
              <p className="np-subtitle" style={{ fontSize: "0.98rem" }}>
                I&apos;m a student and independent Android developer building Ryno Music for listeners who want fast, ad-free playback, offline downloads, and open-source transparency without tracking SDKs.
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
              <a
                href="https://github.com/ikykalok"
                target="_blank"
                rel="noopener noreferrer"
                className="np-btn np-btn--white"
                style={{ padding: "11px 20px", fontSize: "0.92rem" }}
              >
                <GithubIcon />
                GitHub
              </a>

              <a
                href="https://www.instagram.com/ikyk.alok?cnvx=aW5xdm51YTF4Yjh3"
                target="_blank"
                rel="noopener noreferrer"
                className="np-btn np-btn--mint"
                style={{
                  padding: "11px 20px",
                  fontSize: "0.92rem",
                }}
              >
                <InstagramIcon />
                Instagram
              </a>
            </div>
          </div>

          {/* Card 2 (RIGHT): Download & Support */}
          <div
            className="np-card np-card--major np-card--mint"
            style={{
              padding: "clamp(26px, 4vw, 40px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "24px",
            }}
          >
            <div>
              <span className="np-pill np-pill--white" style={{ marginBottom: "14px" }}>
                <Heart size={14} strokeWidth={2.4} />
                Ready To Listen?
              </span>
              <h2
                className="np-title"
                style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.35rem)", marginBottom: "12px" }}
              >
                Get Ryno Music on Android.
              </h2>
              <p className="np-subtitle" style={{ fontSize: "0.98rem" }}>
                Download the latest verified APK release directly, or fuel independent open-source development.
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
              <a
                href={downloadUrl}
                target={hasApk ? undefined : "_blank"}
                rel={hasApk ? undefined : "noopener noreferrer"}
                data-download-apk
                className="np-btn"
                style={{ padding: "12px 22px", fontSize: "0.94rem" }}
              >
                <Download size={17} strokeWidth={2.2} />
                Download App
              </a>

              <a
                href="https://buymeacoffee.com/ikyk"
                target="_blank"
                rel="noopener noreferrer"
                className="np-btn np-btn--mint"
                style={{
                  padding: "12px 20px",
                  fontSize: "0.92rem",
                }}
              >
                <Coffee size={17} strokeWidth={2.4} />
                Buy Me a Coffee
              </a>

              <button
                type="button"
                onClick={handleCopyUpi}
                className="np-btn np-btn--white"
                style={{ padding: "11px 18px", fontSize: "0.88rem" }}
              >
                {copied ? <Check size={15} strokeWidth={2.5} /> : <Copy size={15} strokeWidth={2.4} />}
                {copied ? "UPI Copied!" : `Support (${upiId})`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
