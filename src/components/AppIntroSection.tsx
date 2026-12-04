"use client";

import Image from "next/image";
import Link from "next/link";
import { Download, ShieldCheck, Sparkles } from "lucide-react";

export function AppIntroSection() {
  return (
    <section className="np-section np-section--first" aria-label="Ryno Music Introduction">
      <div className="np-container">
        <div
          className="np-card np-card--major np-card--yellow"
          style={{
            padding: "clamp(28px, 5vw, 56px)",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          {/* Top Row: Chunky App Logo + Eyebrow Pill */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <div
                style={{
                  width: "76px",
                  height: "76px",
                  borderRadius: "20px",
                  border: "2.5px solid #111111",
                  boxShadow: "4px 5px 0px #111111",
                  overflow: "hidden",
                  backgroundColor: "#FFFFFF",
                  flexShrink: 0,
                }}
              >
                <Image
                  src="/assets/app-icon.png"
                  alt="Ryno Music App Logo"
                  width={76}
                  height={76}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <div>
                <span className="np-pill np-pill--white" style={{ marginBottom: "8px" }}>
                  <Sparkles size={14} strokeWidth={2.4} />
                  Open-Source Android Client
                </span>
                <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#111111", marginTop: "4px" }}>
                  Ryno Music · Zero Ads · Offline Ready
                </div>
              </div>
            </div>

            <span className="np-pill np-pill--dark">
              Android 6.0+ · Free Forever
            </span>
          </div>

          {/* Headline & Tagline */}
          <div style={{ maxWidth: "740px" }}>
            <h2 className="np-title" style={{ marginBottom: "14px" }}>
              Your entire music world, stripped of ads and clutter.
            </h2>
            <p className="np-subtitle">
              Stream lossless audio, save playlists for offline playback, sing along with real-time synced lyrics, and host live Listen Together sessions — all in one fast, open-source Android app.
            </p>
          </div>

          {/* Primary CTA Row */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px" }}>
            <a
              href="https://github.com/ikykalok/Rera-Music-Website-and-APK/releases/latest"
              data-download-apk
              className="np-btn np-btn--white"
              style={{ fontSize: "1rem", padding: "14px 28px" }}
            >
              <Download size={18} strokeWidth={2.4} />
              Download App
            </a>

            <Link href="/virustotal" className="np-btn np-btn--mint" style={{ fontSize: "0.95rem", padding: "13px 22px" }}>
              <ShieldCheck size={18} strokeWidth={2.4} />
              VirusTotal Verified
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
