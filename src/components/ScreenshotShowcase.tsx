"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Smartphone } from "lucide-react";

interface AppScreenshot {
  id: string;
  name: string;
  src: string;
}

const APP_SCREENSHOTS: AppScreenshot[] = [
  { id: "home-feed", name: "Home", src: "/screenshots/app/home-feed-discover.png" },
  { id: "now-playing", name: "Now Playing", src: "/screenshots/app/now-playing-player.png" },
  { id: "synced-lyrics", name: "Synced Lyrics", src: "/screenshots/app/synced-lyrics-view.png" },
  { id: "fullscreen-lyrics", name: "Karaoke Mode", src: "/screenshots/app/fullscreen-lyrics.png" },
  { id: "music-library", name: "Library", src: "/screenshots/app/library-overview.png" },
  { id: "curated-playlists", name: "Playlists", src: "/screenshots/app/playlists-collection.png" },
  { id: "playlist-details", name: "Tracklist", src: "/screenshots/app/playlist-detailed-view.png" },
  { id: "track-queue", name: "Smart Queue", src: "/screenshots/app/playlist-tracklist.png" },
  { id: "instant-search", name: "Instant Search", src: "/screenshots/app/instant-search-suggestions.png" },
  { id: "search-filters", name: "Catalog", src: "/screenshots/app/filtered-search-results.png" },
  { id: "top-charts", name: "Top Charts", src: "/screenshots/app/top-charts-apple-music.png" },
];

const MARQUEE_ITEMS = [...APP_SCREENSHOTS, ...APP_SCREENSHOTS, ...APP_SCREENSHOTS];
const CARD_WIDTH = 228;
const CARD_GAP = 28;
const STEP_PX = CARD_WIDTH + CARD_GAP; // 256px per card
const SET_WIDTH = APP_SCREENSHOTS.length * STEP_PX;
const SPEED_PX_PER_SEC = 52;

export function ScreenshotShowcase({ className = "" }: { className?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef<number>(SET_WIDTH); // Start at middle set for seamless backward/forward stepping
  const targetOffsetRef = useRef<number | null>(null);
  const isPausedRef = useRef<boolean>(false);
  const isArrowHoveredRef = useRef<boolean>(false);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    let rafId: number;

    const wrapOffset = (val: number) => {
      // Keep offset cleanly within [SET_WIDTH, SET_WIDTH * 2)
      let wrapped = val;
      while (wrapped >= SET_WIDTH * 2) wrapped -= SET_WIDTH;
      while (wrapped < SET_WIDTH) wrapped += SET_WIDTH;
      return wrapped;
    };

    const tick = (now: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      if (targetOffsetRef.current !== null) {
        // Smoothly ease toward arrow-stepped target
        const diff = targetOffsetRef.current - offsetRef.current;
        if (Math.abs(diff) < 0.8) {
          offsetRef.current = wrapOffset(targetOffsetRef.current);
          targetOffsetRef.current = null;
        } else {
          offsetRef.current += diff * Math.min(1, dt * 10);
        }
      } else if (!isPausedRef.current && !isArrowHoveredRef.current) {
        // Continuous right-to-left movement
        offsetRef.current = wrapOffset(offsetRef.current + SPEED_PX_PER_SEC * dt);
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleStep = (direction: "prev" | "next") => {
    const base = targetOffsetRef.current !== null ? targetOffsetRef.current : offsetRef.current;
    targetOffsetRef.current = direction === "next" ? base + STEP_PX : base - STEP_PX;
  };

  return (
    <section
      id="screenshots"
      className={`np-section np-section--alt ${className}`}
      style={{ paddingLeft: 0, paddingRight: 0 }}
      aria-label="App Screenshots Showcase"
    >
      {/* Header Row with Chunky Circular Arrow Buttons */}
      <div className="np-container" style={{ paddingLeft: "24px", paddingRight: "24px", marginBottom: "8px" }}>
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

          {/* Chunky Neo-Brutalist Circular Arrow Buttons */}
          <div
            style={{ display: "flex", alignItems: "center", gap: "12px" }}
            onMouseEnter={() => { isArrowHoveredRef.current = true; }}
            onMouseLeave={() => { isArrowHoveredRef.current = false; }}
          >
            <button
              type="button"
              onClick={() => handleStep("prev")}
              aria-label="Previous screenshot"
              className="np-btn np-btn--white np-btn-icon"
              style={{ boxShadow: "3px 3px 0px #111111" }}
            >
              <ChevronLeft size={20} strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={() => handleStep("next")}
              aria-label="Next screenshot"
              className="np-btn np-btn-icon"
              style={{ boxShadow: "3px 3px 0px #111111" }}
            >
              <ChevronRight size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge rAF Marquee Viewport */}
      <div className="np-marquee-viewport">
        <div className="np-marquee-fade-left" aria-hidden="true" />
        <div className="np-marquee-fade-right" aria-hidden="true" />

        <div ref={trackRef} className="np-marquee-track">
          {MARQUEE_ITEMS.map((shot, idx) => (
            <div
              key={`${shot.id}-${idx}`}
              className="np-phone-slim"
              onMouseEnter={() => { isPausedRef.current = true; }}
              onMouseLeave={() => { isPausedRef.current = false; }}
              onTouchStart={() => { isPausedRef.current = true; }}
              onTouchEnd={() => { isPausedRef.current = false; }}
            >
              <div className="np-phone-slim-screen">
                <div className="np-phone-punchhole" aria-hidden="true" />
                <Image
                  src={shot.src}
                  alt={shot.name}
                  fill
                  sizes="228px"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
