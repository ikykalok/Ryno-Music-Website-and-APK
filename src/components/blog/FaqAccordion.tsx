"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { BlogFaq } from "@/lib/blog";

export function FaqAccordion({ faqs }: { faqs: BlogFaq[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  if (!faqs || faqs.length === 0) return null;

  return (
    <section style={{ marginTop: "42px" }} aria-label="Frequently Asked Questions">
      <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "18px", color: "#111111" }}>
        Frequently Asked Questions
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`np-card ${isOpen ? "np-card--cream-yellow" : "np-card--white"}`}
              style={{ overflow: "hidden" }}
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
                  color: "#111111",
                }}
              >
                <span style={{ fontSize: "1rem", fontWeight: 800, lineHeight: 1.35 }}>
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "9999px",
                    border: "1.5px solid #111111",
                    backgroundColor: isOpen ? "#FDF3C0" : "#FFFFFF",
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
                <div style={{ padding: "0 20px 18px 20px", fontSize: "0.94rem", fontWeight: 500, lineHeight: 1.65, color: "#27272A" }}>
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
