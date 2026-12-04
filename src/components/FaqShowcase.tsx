"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, HelpCircle, ShieldCheck } from "lucide-react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  hasVirusTotalLink?: boolean;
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
      "Listen Together lets you host or join live listening rooms with friends using a unique room code. Everyone in the session hears the same song at the exact same millisecond.",
  },
  {
    id: "safe",
    question: "Is Ryno Music safe to install on Android?",
    answer:
      "Ryno Music is 100% safe, privacy-respecting, and open source. It contains no trackers or hidden malware, and every release is scanned and verified via VirusTotal with a 0-threat clean detection score.",
    hasVirusTotalLink: true,
  },
  {
    id: "updates",
    question: "How do I get the latest APK updates?",
    answer:
      "Every Download App button on this website automatically syncs with our latest published GitHub Release. Whenever a new version ships, you can download it directly right here.",
  },
];

export function FaqShowcase({ className = "" }: { className?: string }) {
  const [openId, setOpenId] = useState<string | null>("free");

  return (
    <section
      id="faq"
      className={`np-section np-section--alt ${className}`}
      aria-label="Frequently Asked Questions"
    >
      <div className="np-container np-container--narrow">
        {/* Heading */}
        <div style={{ marginBottom: "36px" }}>
          <span className="np-pill np-pill--lavender" style={{ marginBottom: "14px" }}>
            <HelpCircle size={14} strokeWidth={2.4} />
            FAQ
          </span>
          <h2 className="np-title">Straight answers</h2>
        </div>

        {/* Stacked Accordion Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`np-card ${isOpen ? "np-card--cream-yellow" : "np-card--white"}`}
                style={{ overflow: "hidden" }}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "16px",
                    padding: "20px 24px",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "#111111",
                  }}
                >
                  <span
                    style={{
                      fontSize: "1.06rem",
                      fontWeight: 800,
                      lineHeight: 1.35,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "9999px",
                      border: "2px solid #111111",
                      backgroundColor: isOpen ? "#FDE97E" : "#FFFFFF",
                      boxShadow: "2px 2px 0px #111111",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {isOpen ? (
                      <Minus size={16} strokeWidth={2.6} />
                    ) : (
                      <Plus size={16} strokeWidth={2.6} />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: "0 24px 22px 24px",
                      fontSize: "0.96rem",
                      fontWeight: 500,
                      lineHeight: 1.65,
                      color: "#27272A",
                    }}
                  >
                    <p style={{ margin: 0 }}>{item.answer}</p>
                    {item.hasVirusTotalLink && (
                      <div style={{ marginTop: "14px" }}>
                        <Link
                          href="/virustotal"
                          className="np-btn np-btn--mint"
                          style={{ padding: "8px 16px", fontSize: "0.85rem" }}
                        >
                          <ShieldCheck size={15} strokeWidth={2.4} />
                          View VirusTotal Scan Report
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
