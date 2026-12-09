"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, ShieldCheck, Sparkles, Ban, Headphones, Mic2, Code2 } from "lucide-react";
import { LATEST_VERSION, RELEASES_LATEST_URL } from "@/lib/site-config";

export function AppIntroSection() {
  const [latestTag, setLatestTag] = useState<string>(LATEST_VERSION);

  useEffect(() => {
    fetch("/api/latest-release")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.tag) setLatestTag(data.tag);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="np-section np-section--first" aria-label="Ryno Music Introduction">
      <div className="np-container">
        <div
          className="np-card np-card--major np-card--yellow"
          style={{
            padding: "clamp(28px, 4.5vw, 52px)",
            borderRadius: "28px",
            backgroundImage: "radial-gradient(rgba(17, 17, 17, 0.08) 1.25px, transparent 1.25px)",
            backgroundSize: "18px 18px",
          }}
        >
          <div className="np-intro-grid">
            {/* LEFT COLUMN: Brand Badge, Headline, Description, CTAs */}
            <div className="np-intro-left" style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "20px",
                    border: "1.5px solid #111111",
                    overflow: "hidden",
                    backgroundColor: "#FFFFFF",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src="/assets/app-icon.png"
                    alt="Ryno Music App Logo"
                    width={72}
                    height={72}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
                <div>
                  <span className="np-pill np-pill--white" style={{ marginBottom: "6px" }}>
                    <Sparkles size={13} strokeWidth={2.4} />
                    Open-Source Android Client
                  </span>
                  <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#111111", marginTop: "4px" }}>
                    Ryno Music • Zero Ads • Offline Ready
                  </div>
                </div>
              </div>

              <div>
                  <h2 className="np-title" style={{ marginBottom: "12px" }}>
                    Listen to every song without ads or subscriptions.
                  </h2>
                  <p className="np-subtitle" style={{ fontSize: "1.02rem" }}>
                    Ryno Music is a free, open-source Android music player with offline downloads, real-time synced lyrics, and live listening rooms.
                  </p>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
                <a
                  href={RELEASES_LATEST_URL}
                  data-download-apk
                  className="np-btn"
                  style={{
                    backgroundColor: "#111111",
                    color: "#FFFFFF",
                    fontSize: "0.98rem",
                    padding: "13px 26px",
                  }}
                >
                  <Download size={18} strokeWidth={2.4} />
                  Download APK ({latestTag})
                </a>

                <Link
                  href="/virustotal"
                  className="np-btn np-btn--mint"
                  style={{ fontSize: "0.95rem", padding: "12px 22px" }}
                >
                  <ShieldCheck size={18} strokeWidth={2.4} />
                  VirusTotal Verified
                </Link>

                <Link
                  href="/blog/complete-ryno-music-android-setup-guide"
                  className="np-btn np-btn--white"
                  style={{ fontSize: "0.95rem", padding: "12px 20px" }}
                >
                  Setup Guide
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN: Dark Pill + 2x2 Bento Highlights Cluster */}
            <div className="np-intro-right" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <span className="np-pill np-pill--dark">
                  Android 6.0+ • Free Forever
                </span>
              </div>

              <div className="np-bento-2x2">
                <div
                  className="np-bento-mini"
                  style={{ backgroundColor: "#EFFBF3", transform: "rotate(-1deg)" }}
                >
                  <div className="np-icon-box" style={{ width: "36px", height: "36px", marginBottom: "10px" }}>
                    <Ban size={18} strokeWidth={2.3} />
                  </div>
                  <div style={{ fontSize: "1.08rem", fontWeight: 800, color: "#111111", marginBottom: "2px" }}>
                    0% Ads
                  </div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#27272A", lineHeight: 1.35 }}>
                    Forever free, zero trackers
                  </div>
                </div>

                <div
                  className="np-bento-mini"
                  style={{ backgroundColor: "#F5F1FF", transform: "rotate(1deg)" }}
                >
                  <div className="np-icon-box" style={{ width: "36px", height: "36px", marginBottom: "10px" }}>
                    <Headphones size={18} strokeWidth={2.3} />
                  </div>
                  <div style={{ fontSize: "1.08rem", fontWeight: 800, color: "#111111", marginBottom: "2px" }}>
                    Lossless
                  </div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#27272A", lineHeight: 1.35 }}>
                    High-bitrate &amp; offline caching
                  </div>
                </div>

                <div
                  className="np-bento-mini"
                  style={{ backgroundColor: "#FFF0F6", transform: "rotate(1deg)" }}
                >
                  <div className="np-icon-box" style={{ width: "36px", height: "36px", marginBottom: "10px" }}>
                    <Mic2 size={18} strokeWidth={2.3} />
                  </div>
                  <div style={{ fontSize: "1.08rem", fontWeight: 800, color: "#111111", marginBottom: "2px" }}>
                    Live Lyrics
                  </div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#27272A", lineHeight: 1.35 }}>
                    Real-time synced scrolling
                  </div>
                </div>

                <div
                  className="np-bento-mini"
                  style={{ backgroundColor: "#FFFFFF", transform: "rotate(-1deg)" }}
                >
                  <div className="np-icon-box" style={{ width: "36px", height: "36px", marginBottom: "10px" }}>
                    <Code2 size={18} strokeWidth={2.3} />
                  </div>
                  <div style={{ fontSize: "1.08rem", fontWeight: 800, color: "#111111", marginBottom: "2px" }}>
                    Open Source
                  </div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#27272A", lineHeight: 1.35 }}>
                    Latest {latestTag} APK
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
