"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import {
  PastelSection,
  ContentContainer,
  SectionHeading,
  NeoBrutalistCard,
  NeoBrutalistButton,
} from "./neo/NeoPrimitives";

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
    <PastelSection id="about" tone="white" data-anchor="support" className={className}>
      <div id="support" style={{ position: "relative", top: "-90px" }} aria-hidden="true" />
      <ContentContainer>
        <ScrollReveal>
          <SectionHeading
            badge="ABOUT THE BUILDER & SUPPORT"
            badgeTone="mint"
            title="Built independently, supported by listeners"
            subtitle="Ryno Music is crafted with care as an open-source project. Meet the creator and help keep the music flowing."
          />
        </ScrollReveal>

        <div className="nb-support-grid">
          {/* Left Column: About Alok */}
          <ScrollReveal>
            <NeoBrutalistCard tone="lavender" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap", marginBottom: 20 }}>
                  <Image
                    src="/assets/imgProfilePicture.jpg"
                    alt="Alok"
                    width={84}
                    height={84}
                    style={{
                      borderRadius: "20px",
                      border: "3px solid var(--nb-black)",
                      boxShadow: "4px 4px 0 var(--nb-black)",
                      objectFit: "cover",
                    }}
                    priority
                  />
                  <div>
                    <span className="nb-badge nb-badge--white" style={{ marginBottom: 8 }}>
                      Jaipur, India
                    </span>
                    <h3 style={{ margin: "0 0 4px 0", fontSize: "1.6rem", fontWeight: 800 }}>Alok</h3>
                    <p style={{ margin: 0, fontSize: "0.92rem", fontWeight: 700, color: "#333333" }}>
                      Student · Developer · AI Builder
                    </p>
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: "1rem", fontWeight: 500, lineHeight: 1.65, color: "#1A1A1A" }}>
                  &ldquo;I&apos;m Alok, a student and developer from Jaipur. I build websites and apps using AI, turning creative ideas into real digital experiences. Ryno Music is one of my projects, and I&apos;m always learning, building, and creating something new.&rdquo;
                </p>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <NeoBrutalistButton href="https://github.com/ikykalok" target="_blank" rel="noopener noreferrer" tone="white">
                  GitHub
                </NeoBrutalistButton>
                <NeoBrutalistButton href="https://www.instagram.com/ikyk.alok" target="_blank" rel="noopener noreferrer" tone="pink">
                  Instagram
                </NeoBrutalistButton>
                <NeoBrutalistButton href="https://x.com/ikykAlok" target="_blank" rel="noopener noreferrer" tone="blue">
                  X / Twitter
                </NeoBrutalistButton>
              </div>
            </NeoBrutalistCard>
          </ScrollReveal>

          {/* Right Column: Support Ryno Music */}
          <ScrollReveal delayMs={80}>
            <NeoBrutalistCard tone="peach" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
              <div>
                <span className="nb-badge nb-badge--yellow" style={{ marginBottom: 14 }}>
                  <span className="nb-badge-dot" aria-hidden="true" />
                  SUPPORT DEVELOPMENT
                </span>
                <h3 style={{ margin: "0 0 10px 0", fontSize: "1.45rem", fontWeight: 800 }}>
                  Keep Ryno Music 100% Free
                </h3>
                <p style={{ margin: "0 0 18px 0", fontSize: "0.95rem", fontWeight: 500, lineHeight: 1.6, color: "#222222" }}>
                  Every contribution helps cover development, testing, and keeping Ryno Music ad-free for everyone.
                </p>

                <div
                  style={{
                    backgroundColor: "var(--nb-white)",
                    border: "2.5px solid var(--nb-black)",
                    borderRadius: "16px",
                    padding: "14px 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--nb-muted)" }}>
                      UPI ID
                    </div>
                    <div style={{ fontSize: "1.02rem", fontWeight: 800, fontFamily: "monospace" }}>
                      {upiId}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="nb-btn nb-btn--yellow"
                    style={{ padding: "9px 16px", fontSize: "0.86rem" }}
                  >
                    {copied ? "Copied!" : "Copy UPI"}
                  </button>
                </div>
              </div>

              <div>
                <NeoBrutalistButton
                  href="https://github.com/ikykalok/Rera-Music-Website-and-APK/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-download-apk="true"
                  tone="mint"
                  style={{ width: "100%" }}
                >
                  Download Latest Ryno Music APK
                </NeoBrutalistButton>
              </div>
            </NeoBrutalistCard>
          </ScrollReveal>
        </div>
      </ContentContainer>
    </PastelSection>
  );
}
