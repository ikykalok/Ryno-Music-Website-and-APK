"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Smartphone } from "lucide-react";

interface AppScreenshot {
  id: string;
  name: string;
  category: string;
  src: string;
}

const APP_SCREENSHOTS: AppScreenshot[] = [
  { id: "home-feed", name: "Home Feed", category: "Explore & Moods", src: "/screenshots/app/home-feed-discover.png" },
  { id: "now-playing", name: "Now Playing", category: "Audio Stream", src: "/screenshots/app/now-playing-player.png" },
  { id: "synced-lyrics", name: "Synced Lyrics", category: "Real-Time Gliding", src: "/screenshots/app/synced-lyrics-view.png" },
  { id: "fullscreen-lyrics", name: "Fullscreen Karaoke", category: "Immersive View", src: "/screenshots/app/fullscreen-lyrics.png" },
  { id: "music-library", name: "Music Library", category: "Local & Cloud", src: "/screenshots/app/library-overview.png" },
  { id: "curated-playlists", name: "Curated Playlists", category: "Collection Grids", src: "/screenshots/app/playlists-collection.png" },
  { id: "playlist-details", name: "Playlist Details", category: "Track Organization", src: "/screenshots/app/playlist-detailed-view.png" },
  { id: "track-queue", name: "Smart Queue", category: "Up Next", src: "/screenshots/app/playlist-tracklist.png" },
  { id: "instant-search", name: "Instant Search", category: "Smart Suggestions", src: "/screenshots/app/instant-search-suggestions.png" },
  { id: "search-filters", name: "Filtered Search", category: "Universal Catalog", src: "/screenshots/app/filtered-search-results.png" },
  { id: "top-charts", name: "Top 100 Charts", category: "Trending Ranked", src: "/screenshots/app/top-charts-apple-music.png" },
];

export function ScreenshotShowcase({ className = "" }: { className?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: "prev" | "next") => {
    if (!trackRef.current) return;
    const step = 300;
    trackRef.current.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="screenshots"
      className={`np-section np-section--alt ${className}`}
      aria-label="App Screenshots Showcase"
    >
      <div className="np-container">
        {/* Header Row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "20px",
            marginBottom: "32px",
          }}
        >
          <div>
            <span className="np-pill np-pill--sky" style={{ marginBottom: "14px" }}>
              <Smartphone size={14} strokeWidth={2.4} />
              Inside The App
            </span>
            <h2 className="np-title">See it in action.</h2>
          </div>

          {/* Chunky Prev / Next Controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              type="button"
              onClick={() => scrollByAmount("prev")}
              aria-label="Previous screenshots"
              className="np-btn np-btn--white np-btn-icon"
            >
              <ChevronLeft size={20} strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("next")}
              aria-label="Next screenshots"
              className="np-btn np-btn-icon"
            >
              <ChevronRight size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Horizontal Phone Frame Track */}
        <div ref={trackRef} className="np-scroll-track">
          {APP_SCREENSHOTS.map((shot) => (
            <div
              key={shot.id}
              className="np-phone-frame"
              style={{ scrollSnapAlign: "start" }}
            >
              <div className="np-phone-screen">
                <Image
                  src={shot.src}
                  alt={`${shot.name} — ${shot.category}`}
                  fill
                  sizes="248px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: "12px 6px 4px 6px", textAlign: "center" }}>
                <div
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 800,
                    color: "#111111",
                    lineHeight: 1.2,
                  }}
                >
                  {shot.name}
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: "#3F3F46",
                    marginTop: "3px",
                  }}
                >
                  {shot.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
