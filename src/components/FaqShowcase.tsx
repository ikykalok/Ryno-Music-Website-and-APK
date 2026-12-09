"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, HelpCircle, ShieldCheck } from "lucide-react";

import { HOMEPAGE_FAQS } from "@/data/faqs";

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
          {HOMEPAGE_FAQS.map((item) => {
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
                      border: "1.5px solid #111111",
                      backgroundColor: isOpen ? "#FDF3C0" : "#FFFFFF",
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
