"use client";

import Image from "next/image";
import { Smartphone } from "lucide-react";

interface AppScreenshot {
  id: string;
  name: string;
  pillTone: string;
  src: string;
}

const APP_SCREENSHOTS: AppScreenshot[] = [
  { id: "home-feed", name: "Home", pillTone: "np-pill--yellow", src: "/screenshots/app/home-feed-discover.png" },
  { id: "now-playing", name: "Now Playing", pillTone: "np-pill--mint", src: "/screenshots/app/now-playing-player.png" },
  { id: "synced-lyrics", name: "Synced Lyrics", pillTone: "np-pill--peach", src: "/screenshots/app/synced-lyrics-view.png" },
  { id: "fullscreen-lyrics", name: "Karaoke Mode", pillTone: "np-pill--lavender", src: "/screenshots/app/fullscreen-lyrics.png" },
  { id: "music-library", name: "Library", pillTone: "np-pill--sky", src: "/screenshots/app/library-overview.png" },
  { id: "curated-playlists", name: "Playlists", pillTone: "np-pill--blush", src: "/screenshots/app/playlists-collection.png" },
  { id: "playlist-details", name: "Tracklist", pillTone: "np-pill--yellow", src: "/screenshots/app/playlist-detailed-view.png" },
  { id: "track-queue", name: "Smart Queue", pillTone: "np-pill--mint", src: "/screenshots/app/playlist-tracklist.png" },
  { id: "instant-search", name: "Instant Search", pillTone: "np-pill--peach", src: "/screenshots/app/instant-search-suggestions.png" },
  { id: "search-filters", name: "Catalog", pillTone: "np-pill--sky", src: "/screenshots/app/filtered-search-results.png" },
  { id: "top-charts", name: "Top Charts", pillTone: "np-pill--lavender", src: "/screenshots/app/top-charts-apple-music.png" },
];

const MARQUEE_ITEMS = [...APP_SCREENSHOTS, ...APP_SCREENSHOTS];

export function ScreenshotShowcase({ className = "" }: { className?: string }) {
  return (
    <section
      id="screenshots"
      className={`np-section np-section--alt ${className}`}
      style={{ paddingLeft: 0, paddingRight: 0 }}
      aria-label="App Screenshots Showcase"
    >
      {/* Header Row inside container */}
      <div className="np-container" style={{ paddingLeft: "24px", paddingRight: "24px", marginBottom: "12px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <div>
            <span className="np-pill np-pill--sky" style={{ marginBottom: "14px" }}>
              <Smartphone size={14} strokeWidth={2.4} />
              Inside The App
            </span>
            <h2 className="np-title">See it in action.</h2>
          </div>

          <span className="np-pill np-pill--white">
            Hover to Pause
          </span>
        </div>
      </div>

      {/* Edge-to-Edge Infinite Right-to-Left Marquee */}
      <div className="np-marquee-viewport">
        <div className="np-marquee-fade-left" aria-hidden="true" />
        <div className="np-marquee-fade-right" aria-hidden="true" />

        <div className="np-marquee-track">
          {MARQUEE_ITEMS.map((shot, idx) => (
            <div key={`${shot.id}-${idx}`} className="np-phone-frame">
              <div className="np-phone-speaker" aria-hidden="true" />
              <div className="np-phone-screen">
                <Image
                  src={shot.src}
                  alt={shot.name}
                  fill
                  sizes="246px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div style={{ marginTop: "12px" }}>
                <span
                  className={`np-pill ${shot.pillTone}`}
                  style={{
                    border: "1.5px solid #111111",
                    boxShadow: "2px 2px 0px #111111",
                    padding: "4px 14px",
                    fontSize: "0.75rem",
                    textTransform: "none",
                    letterSpacing: "0.01em",
                  }}
                >
                  {shot.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
