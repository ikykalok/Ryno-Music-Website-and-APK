"use client";

import Link from "next/link";

export function GlobalFooter() {
  return (
    <footer
      className="neo-pastel-scope"
      role="contentinfo"
      style={{
        backgroundColor: "#FAF9F6",
        borderTop: "1.5px solid #111111",
        padding: "28px 24px",
        width: "100%",
      }}
    >
      <div
        className="np-container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "0.92rem",
            fontWeight: 700,
            color: "#111111",
          }}
        >
          © {new Date().getFullYear()} Ryno Music. All rights reserved.
        </p>

        <nav
          aria-label="Footer Navigation"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <Link
            href="/blog"
            prefetch={true}
            className="np-btn"
            style={{ padding: "8px 16px", fontSize: "0.86rem" }}
          >
            Blog
          </Link>
          <Link
            href="/virustotal"
            prefetch={true}
            className="np-btn np-btn--white"
            style={{ padding: "8px 16px", fontSize: "0.86rem" }}
          >
            VirusTotal
          </Link>
          <Link
            href="/privacy"
            prefetch={true}
            className="np-btn np-btn--white"
            style={{ padding: "8px 16px", fontSize: "0.86rem" }}
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            prefetch={true}
            className="np-btn np-btn--white"
            style={{ padding: "8px 16px", fontSize: "0.86rem" }}
          >
            Terms &amp; Conditions
          </Link>
        </nav>
      </div>
    </footer>
  );
}
