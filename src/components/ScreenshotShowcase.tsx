"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import {
  PastelSection,
  ContentContainer,
  SectionHeading,
} from "./neo/NeoPrimitives";

interface AppScreenshot {
  id: string;
  name: string;
  category: string;
  src: string;
}

const NEW_APP_SCREENSHOTS: AppScreenshot[] = [
  { id: "home-feed", name: "Home Feed", category: "Explore & Moods", src: "/screenshots/app/home-feed-discover.png" },
  { id: "now-playing", name: "Now Playing Player", category: "Audio Stream", src: "/screenshots/app/now-playing-player.png" },
  { id: "synced-lyrics", name: "Synced Lyrics", category: "Real-time Gliding", src: "/screenshots/app/synced-lyrics-view.png" },
  { id: "fullscreen-lyrics", name: "Fullscreen Karaoke", category: "Immersive View", src: "/screenshots/app/fullscreen-lyrics.png" },
  { id: "music-library", name: "Music Library", category: "Local & Cloud", src: "/screenshots/app/library-overview.png" },
  { id: "curated-playlists", name: "Curated Playlists", category: "Collection Grids", src: "/screenshots/app/playlists-collection.png" },
  { id: "playlist-details", name: "Playlist Details", category: "Track Organization", src: "/screenshots/app/playlist-detailed-view.png" },
  { id: "track-queue", name: "Smart Queue & Tracks", category: "Playlists", src: "/screenshots/app/playlist-tracklist.png" },
  { id: "instant-search", name: "Instant Search", category: "Smart Suggestions", src: "/screenshots/app/instant-search-suggestions.png" },
  { id: "search-filters", name: "Filtered Search", category: "Universal Catalog", src: "/screenshots/app/filtered-search-results.png" },
  { id: "top-charts", name: "Top 100 Charts", category: "Apple Music Ranked", src: "/screenshots/app/top-charts-apple-music.png" },
];

const ALL_CARDS = [...NEW_APP_SCREENSHOTS, ...NEW_APP_SCREENSHOTS];

export function ScreenshotShowcase({ className = "" }: { className?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    let rafId: number;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const animate = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!isPausedRef.current && trackRef.current) {
        const track = trackRef.current;
        const singleSetWidth = track.scrollWidth / 2;
        if (singleSetWidth > 0) {
          offsetRef.current += speedPxPerSec * dt;
          if (offsetRef.current >= singleSetWidth) {
            offsetRef.current -= singleSetWidth;
          }
          track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <PastelSection id="screenshots" tone="cream" className={className}>
      <ContentContainer>
        <ScrollReveal>
          <div style={{ marginBottom: 24 }}>
            <div className="nb-app-logo-bar">
              <Image
                src="/assets/app-icon.png"
                alt="Ryno Music App Logo"
                width={44}
                height={44}
                className="nb-app-logo-img"
              />
              <div>
                <div style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--nb-muted)" }}>
                  RYNO MUSIC FOR ANDROID
                </div>
                <div style={{ fontSize: "1.02rem", fontWeight: 800, color: "var(--nb-black)" }}>
                  Crafted for pure listening
                </div>
              </div>
            </div>
          </div>

          <SectionHeading
            badge="SEE IT IN ACTION"
            badgeTone="yellow"
            title="Every screen, designed to flow"
            subtitle="Explore real screenshots from the Ryno Music Android app — from synced lyrics and smart queues to curated playlists and top charts."
          />
        </ScrollReveal>
      </ContentContainer>

      <div
        className="nb-carousel-viewport"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div ref={trackRef} className="nb-carousel-track">
          {ALL_CARDS.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="nb-phone-card">
              <div className="nb-phone-screen">
                <Image
                  src={item.src}
                  alt={item.name}
                  width={270}
                  height={585}
                  loading="lazy"
                />
              </div>
              <div className="nb-phone-meta">
                <h3 className="nb-phone-title">{item.name}</h3>
                <span className="nb-phone-cat">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PastelSection>
  );
}
