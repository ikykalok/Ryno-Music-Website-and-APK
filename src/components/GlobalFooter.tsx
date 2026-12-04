"use client";

import Link from "next/link";
import Image from "next/image";

export function GlobalFooter() {
  const handleScrollClick = (targetId: string, e: React.MouseEvent) => {
    if (typeof window !== "undefined" && (window.location.pathname === "/" || window.location.pathname === "")) {
      e.preventDefault();
      if (targetId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 90;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
      if (window.history.pushState) {
        window.history.pushState(null, "", `#${targetId}`);
      }
    }
  };

  return (
    <footer className="nb-footer" role="contentinfo">
      <div className="nb-container">
        <div className="nb-footer-grid">
          {/* Col 1: Brand Info */}
          <div>
            <Link
              href="/#top"
              onClick={(e) => handleScrollClick("top", e)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                textDecoration: "none",
                color: "var(--nb-black)",
                marginBottom: 14,
              }}
            >
              <Image
                src="/assets/app-icon.png"
                alt="Ryno Music Icon"
                width={44}
                height={44}
                style={{
                  borderRadius: "12px",
                  border: "2.5px solid var(--nb-black)",
                  boxShadow: "3px 3px 0 var(--nb-black)",
                }}
              />
              <span style={{ fontSize: "1.4rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
                Ryno Music
              </span>
            </Link>
            <p style={{ margin: "0 0 18px 0", fontSize: "0.95rem", fontWeight: 500, lineHeight: 1.6, maxWidth: 380 }}>
              A modern, ad-free third-party YouTube Music client. Experience lossless audio streaming, synchronized lyrics, and offline playback.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <a
                href="https://github.com/ikykalok"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn nb-btn--white"
                style={{ padding: "8px 14px", fontSize: "0.84rem" }}
              >
                GitHub
              </a>
              <a
                href="https://www.instagram.com/ikyk.alok"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn nb-btn--pink"
                style={{ padding: "8px 14px", fontSize: "0.84rem" }}
              >
                Instagram
              </a>
              <a
                href="https://x.com/ikykAlok"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn nb-btn--blue"
                style={{ padding: "8px 14px", fontSize: "0.84rem" }}
              >
                X / Twitter
              </a>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div>
            <h3 style={{ margin: "0 0 14px 0", fontSize: "0.82rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Explore
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <Link href="/#screenshots" onClick={(e) => handleScrollClick("screenshots", e)} className="nb-footer-link">
                Screenshots
              </Link>
              <Link href="/#features" onClick={(e) => handleScrollClick("features", e)} className="nb-footer-link">
                Features
              </Link>
              <Link href="/#faq" onClick={(e) => handleScrollClick("faq", e)} className="nb-footer-link">
                FAQ
              </Link>
              <Link href="/#about" onClick={(e) => handleScrollClick("about", e)} className="nb-footer-link">
                About &amp; Support
              </Link>
            </div>
          </div>

          {/* Col 3: Legal & Security */}
          <div>
            <h3 style={{ margin: "0 0 14px 0", fontSize: "0.82rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Legal &amp; Security
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <Link href="/privacy-policy" className="nb-footer-link">
                Privacy Policy
              </Link>
              <Link href="/terms" className="nb-footer-link">
                Terms &amp; Conditions
              </Link>
              <Link href="/virustotal" className="nb-footer-link">
                VirusTotal Security Scan
              </Link>
              <a
                href="https://github.com/ikykalok/Rera-Music-Website-and-APK/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                data-download-apk="true"
                className="nb-footer-link"
              >
                Download APK
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "2.5px solid var(--nb-black)",
            paddingTop: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            fontSize: "0.86rem",
            fontWeight: 700,
          }}
        >
          <span>© 2026 Ryno Music. Built by Alok.</span>
          <span>Open-source · Ad-free · Privacy-first</span>
        </div>
      </div>
    </footer>
  );
}
