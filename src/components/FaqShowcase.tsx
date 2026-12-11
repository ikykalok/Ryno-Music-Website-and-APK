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
                className={`np-card ${isOpen ? "np-card--mint" : "np-card--white"}`}
                style={{
                  overflow: "hidden",
                  borderColor: isOpen ? "#789575" : undefined,
                }}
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
                    color: "#1F291E",
                  }}
                >
                  <span
                    style={{
                      fontSize: "1.05rem",
                      fontWeight: 600,
                      lineHeight: 1.4,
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
                      border: "1px solid rgba(120, 149, 117, 0.55)",
                      backgroundColor: isOpen ? "#789575" : "#F7F8EE",
                      color: isOpen ? "#F7F8EE" : "#1F291E",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "background-color 0.2s ease, color 0.2s ease",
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
                      fontWeight: 400,
                      lineHeight: 1.68,
                      color: "#4A5848",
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
