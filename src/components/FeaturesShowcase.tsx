"use client";

import React from "react";
import {
  Download,
  Mic2,
  Ban,
  Users,
  Headphones,
  ListMusic,
  Search,
  Sparkles,
} from "lucide-react";

interface FeatureItem {
  id: string;
  title: string;
  desc: string;
  toneClass: string;
  icon: React.ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    id: "offline",
    title: "Offline Playback",
    desc: "Save tracks, albums, and playlists to your phone so your music plays without Wi-Fi or mobile data.",
    toneClass: "np-card--mint",
    icon: <Download size={22} strokeWidth={2.2} />,
  },
  {
    id: "lyrics",
    title: "Synced Lyrics",
    desc: "Follow time-synced lyrics and fullscreen karaoke mode locked to every beat.",
    toneClass: "np-card--peach",
    icon: <Mic2 size={22} strokeWidth={2.2} />,
  },
  {
    id: "ad-free",
    title: "Zero Ads. Ever.",
    desc: "Play full albums back to back with zero audio interruptions, video pop-ups, or paywalls.",
    toneClass: "np-card--sky",
    icon: <Ban size={22} strokeWidth={2.2} />,
  },
  {
    id: "listen-together",
    title: "Listen Together",
    desc: "Host or join live listening rooms with friends using a room code, synced to the millisecond.",
    toneClass: "np-card--lavender",
    icon: <Users size={22} strokeWidth={2.2} />,
  },
  {
    id: "background",
    title: "Background Play",
    desc: "Keep audio running reliably with your screen locked or while switching between other apps.",
    toneClass: "np-card--cream-yellow",
    icon: <Headphones size={22} strokeWidth={2.2} />,
  },
  {
    id: "playlists",
    title: "Smart Playlists",
    desc: "Organize local downloads and streamed tracks into custom playlists with instant queue control.",
    toneClass: "np-card--blush",
    icon: <ListMusic size={22} strokeWidth={2.2} />,
  },
  {
    id: "search",
    title: "Instant Search",
    desc: "Find any song, artist, album, or top chart in milliseconds with live suggestions.",
    toneClass: "np-card--yellow",
    icon: <Search size={22} strokeWidth={2.2} />,
  },
  {
    id: "open-source",
    title: "Open Source & Clean",
    desc: "Inspectable Android client with zero analytics trackers and VirusTotal-verified APK builds.",
    toneClass: "np-card--white",
    icon: <Sparkles size={22} strokeWidth={2.2} />,
  },
];

export function FeaturesShowcase({ className = "" }: { className?: string }) {
  return (
    <section
      id="features"
      className={`np-section ${className}`}
      aria-label="Core Features"
    >
      <div className="np-container">
        {/* Header Row with BY CATEGORY pill */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "16px",
            marginBottom: "36px",
          }}
        >
          <div>
            <h2 className="np-title" style={{ marginBottom: "10px" }}>
              Everything you need.
            </h2>
            <p className="np-subtitle">
              Eight focused features built for fast, reliable, ad-free listening on Android.
            </p>
          </div>

          <span className="np-pill np-pill--white">
            BY CATEGORY
          </span>
        </div>

        {/* 8 Pastel Feature Cards Grid (4x2 on Desktop) */}
        <div className="np-features-grid">
          {FEATURES.map((feat) => (
            <div
              key={feat.id}
              className={`np-card np-card--interactive ${feat.toneClass}`}
              style={{
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div className="np-icon-box" aria-hidden="true">
                {feat.icon}
              </div>

              <div>
                <h3
                  style={{
                    fontSize: "1.18rem",
                    fontWeight: 800,
                    color: "#111111",
                    margin: "0 0 8px 0",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {feat.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.94rem",
                    fontWeight: 500,
                    lineHeight: 1.55,
                    color: "#27272A",
                    margin: 0,
                  }}
                >
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
