"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { BlogFaq } from "@/lib/blog";

export function FaqAccordion({ faqs }: { faqs: BlogFaq[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  if (!faqs || faqs.length === 0) return null;

  return (
    <section style={{ marginTop: "42px" }} aria-label="Frequently Asked Questions">
      <h2 style={{ fontSize: "1.48rem", fontWeight: 700, marginBottom: "18px", color: "#1F291E" }}>
        Frequently Asked Questions
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`np-card ${isOpen ? "np-card--mint" : "np-card--white"}`}
              style={{
                overflow: "hidden",
                borderColor: isOpen ? "#789575" : undefined,
              }}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "14px",
                  padding: "16px 20px",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  color: "#1F291E",
                }}
              >
                <span style={{ fontSize: "1rem", fontWeight: 600, lineHeight: 1.4 }}>
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "9999px",
                    border: "1px solid rgba(120, 149, 117, 0.55)",
                    backgroundColor: isOpen ? "#789575" : "#F7F8EE",
                    color: isOpen ? "#F7F8EE" : "#1F291E",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {isOpen ? <Minus size={14} strokeWidth={2.5} /> : <Plus size={14} strokeWidth={2.5} />}
                </span>
              </button>
              {isOpen && (
                <div style={{ padding: "0 20px 18px 20px", fontSize: "0.94rem", fontWeight: 400, lineHeight: 1.68, color: "#4A5848" }}>
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
