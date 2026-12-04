"use client";

import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import {
  PastelSection,
  ContentContainer,
  SectionHeading,
} from "./neo/NeoPrimitives";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: "free",
    question: "Is Ryno Music really 100% free with no ads?",
    answer:
      "Yes, completely. Ryno Music has zero subscription tiers, zero audio or video advertisements, and zero paywalls. It is an independent open-source project built for pure, uninterrupted listening.",
  },
  {
    id: "offline",
    question: "Can I download songs for offline playback?",
    answer:
      "Yes! You can download your favorite tracks, full albums, and custom playlists directly to your phone for offline playback. Your music travels with you wherever you go, without needing a mobile data connection.",
  },
  {
    id: "listen-together",
    question: "How does Listen Together work?",
    answer:
      "Listen Together lets you host or join live listening rooms with friends using a unique room code. Everyone in the session hears the same song at the exact same millisecond, similar to Spotify Jam.",
  },
  {
    id: "safe",
    question: "Is Ryno Music safe to install on Android?",
    answer:
      "Ryno Music is 100% safe, privacy-respecting, and open source. It contains no trackers or hidden malware, and every release can be scanned and verified via VirusTotal with a 100% clean detection score.",
  },
  {
    id: "source",
    question: "Where does the music come from?",
    answer:
      "Ryno Music acts as a modern, lightweight third-party client for YouTube Music and public streaming APIs. Ryno Music does not host or store proprietary audio on its own servers.",
  },
];

export function FaqShowcase({ className = "" }: { className?: string }) {
  const [openId, setOpenId] = useState<string | null>("free");

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <PastelSection id="faq" tone="cream" className={className}>
      <ContentContainer narrow>
        <ScrollReveal>
          <SectionHeading
            badge="FREQUENTLY ASKED"
            badgeTone="pink"
            title="Straight answers"
            subtitle="Everything you need to know about Ryno Music, security, features, and how it works."
          />
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <div className="nb-faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = openId === faq.id;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={faq.id}
                  className={`nb-faq-item ${isOpen ? "open" : ""}`}
                >
                  <button
                    type="button"
                    className="nb-faq-trigger"
                    onClick={() => toggle(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                  >
                    <span className="nb-faq-num">{num}</span>
                    <span className="nb-faq-q">{faq.question}</span>
                    <span className="nb-faq-plus" aria-hidden="true">+</span>
                  </button>
                  {isOpen && (
                    <div id={`faq-panel-${faq.id}`} className="nb-faq-body">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </ContentContainer>
    </PastelSection>
  );
}
