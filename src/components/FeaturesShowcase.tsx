"use client";

import React from "react";
import { ScrollReveal } from "./ScrollReveal";
import {
  PastelSection,
  ContentContainer,
  SectionHeading,
  FeatureCard,
  PastelTone,
} from "./neo/NeoPrimitives";

interface FeatureItem {
  id: string;
  number: string;
  title: string;
  desc: string;
  pill: string;
  tone: PastelTone;
  iconSvg: React.ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    id: "offline",
    number: "01",
    title: "Offline Playback",
    desc: "Save tracks and playlists to your phone for seamless listening anywhere.",
    pill: "Full Offline Mode",
    tone: "blue",
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
  },
  {
    id: "lyrics",
    number: "02",
    title: "Synced Lyrics",
    desc: "Follow precision time-synced lyrics word-by-word and tap any line to jump.",
    pill: "Word-by-Word",
    tone: "lavender",
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
  {
    id: "ads",
    number: "03",
    title: "Zero Ads, Forever",
    desc: "Pure, uninterrupted music with zero audio, video, or banner commercials.",
    pill: "100% Ad-Free",
    tone: "yellow",
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      </svg>
    ),
  },
  {
    id: "listen-together",
    number: "04",
    title: "Listen Together",
    desc: "Host or join live listening rooms with friends synced to the exact millisecond.",
    pill: "Live Jam Rooms",
    tone: "pink",
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: "background",
    number: "05",
    title: "Background Play",
    desc: "Keep your music playing smoothly with the screen off or while using other apps.",
    pill: "Always Playing",
    tone: "mint",
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    ),
  },
  {
    id: "playlists",
    number: "06",
    title: "Smart Playlists",
    desc: "Organize your library, import playlists, and discover personalized mixes effortlessly.",
    pill: "Custom Library",
    tone: "peach",
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
    ),
  },
  {
    id: "audio",
    number: "07",
    title: "High-Fidelity Audio",
    desc: "Stream crisp, rich audio with built-in equalizer presets and bass controls.",
    pill: "Lossless Feel",
    tone: "lavender",
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
  {
    id: "open-source",
    number: "08",
    title: "Open & Transparent",
    desc: "Built in the open with zero trackers, verified clean on VirusTotal, and free forever.",
    pill: "Open Source",
    tone: "mint",
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
];

export function FeaturesShowcase({ className = "" }: { className?: string }) {
  return (
    <PastelSection id="features" tone="white" className={className}>
      <ContentContainer>
        <ScrollReveal>
          <SectionHeading
            badge="WHY RYNO"
            badgeTone="lavender"
            title="Everything you love about music, without the noise"
            subtitle="Eight thoughtfully engineered features designed to give you total control over how you listen."
          />
        </ScrollReveal>

        <div className="nb-features-grid">
          {FEATURES.map((f, idx) => (
            <ScrollReveal key={f.id} delayMs={idx * 40}>
              <FeatureCard
                number={f.number}
                title={f.title}
                description={f.desc}
                pill={f.pill}
                icon={f.iconSvg}
                tone={f.tone}
              />
            </ScrollReveal>
          ))}
        </div>
      </ContentContainer>
    </PastelSection>
  );
}
