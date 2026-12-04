"use client";

import { useState } from "react";
import { Download, Heart, Copy, Check } from "lucide-react";

export function SupportSection({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const upiId = "7014180967@fam";

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const input = document.createElement("input");
      input.value = upiId;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="about"
      data-anchor="support"
      className={`np-section ${className}`}
      aria-label="Download and Support Ryno Music"
    >
      <div id="support" style={{ position: "relative", top: "-90px" }} aria-hidden="true" />
      <div className="np-container">
        <div
          className="np-card np-card--major np-card--mint"
          style={{
            padding: "clamp(28px, 5vw, 52px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "28px",
          }}
        >
          <div style={{ maxWidth: "560px" }}>
            <span className="np-pill np-pill--white" style={{ marginBottom: "14px" }}>
              <Heart size={14} strokeWidth={2.4} />
              Ready To Listen?
            </span>
            <h2 className="np-title" style={{ marginBottom: "12px" }}>
              Get Ryno Music on Android.
            </h2>
            <p className="np-subtitle">
              Download the latest verified APK release directly, or support independent open-source development.
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "center" }}>
            <a
              href="https://github.com/ikykalok/Rera-Music-Website-and-APK/releases/latest"
              data-download-apk
              className="np-btn"
              style={{ padding: "14px 28px", fontSize: "1rem" }}
            >
              <Download size={18} strokeWidth={2.4} />
              Download App
            </a>

            <button
              type="button"
              onClick={handleCopyUpi}
              className="np-btn np-btn--white"
              style={{ padding: "13px 20px", fontSize: "0.92rem" }}
            >
              {copied ? <Check size={16} strokeWidth={2.5} /> : <Copy size={16} strokeWidth={2.4} />}
              {copied ? "UPI Copied!" : `Support (${upiId})`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
