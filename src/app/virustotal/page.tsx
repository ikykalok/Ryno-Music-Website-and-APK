import Link from "next/link";
import type { Metadata } from "next";
import {
  ContentContainer,
  NeoBrutalistCard,
  StatusCard,
  InformationCard,
  NeoBrutalistButton,
} from "@/components/neo/NeoPrimitives";

export const metadata: Metadata = {
  title: "VirusTotal Security Scan — Ryno Music",
  description:
    "Security scan verification and cryptographic hash analysis for the official Ryno Music Android APK.",
};

const APK_INFO = {
  fileName: "Ryno-Music.apk",
  version: "1.0.0 Release",
  fileSize: "143.7 MB (150,707,816 bytes)",
  sha256: "4a0ef468c8953d72fe78bd7fae13e65593d92f2fdab7e4bb3879422706c8e93e",
  targetOs: "Android 6.0 and above (API 23+)",
  architecture: "Universal (arm64-v8a, armeabi-v7a, x86_64)",
  scanStatus: "Verified Clean • 0 Detections",
  virusTotalUrl:
    "https://www.virustotal.com/gui/file/4a0ef468c8953d72fe78bd7fae13e65593d92f2fdab7e4bb3879422706c8e93e",
};

export default function VirusTotalPage() {
  return (
    <main className="nb-page">
      <ContentContainer>
        {/* Header Hero */}
        <NeoBrutalistCard tone="lavender" style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 18 }}>
            <span className="nb-badge nb-badge--yellow">
              <span className="nb-badge-dot" aria-hidden="true" />
              INDEPENDENT SECURITY AUDIT
            </span>
            <span className="nb-badge nb-badge--mint">
              0 / 70+ Detections
            </span>
          </div>

          <h1 className="nb-title" style={{ marginBottom: 14 }}>
            VirusTotal Security Verification
          </h1>
          <p className="nb-subtitle">
            Transparency, privacy, and user safety are non-negotiable. Inspect the verified cryptographic SHA-256 hash and multi-engine security audit for the official release package.
          </p>
        </NeoBrutalistCard>

        {/* Status Card */}
        <StatusCard
          tone="mint"
          icon={
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
          }
          title={APK_INFO.scanStatus}
          description="Audited across 70+ leading antivirus engines and security databases with zero malware, spyware, trojans, or adware findings."
          action={
            <NeoBrutalistButton
              href={APK_INFO.virusTotalUrl}
              target="_blank"
              rel="noopener noreferrer"
              tone="white"
            >
              View Live VirusTotal Report
            </NeoBrutalistButton>
          }
        />

        {/* Specifications Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 20,
            marginBottom: 28,
          }}
        >
          <InformationCard title="File Name" value={APK_INFO.fileName} tone="yellow" />
          <InformationCard title="Version" value={APK_INFO.version} tone="blue" />
          <InformationCard title="File Size" value={APK_INFO.fileSize} tone="pink" />
          <InformationCard title="Target Platform" value={APK_INFO.targetOs} tone="peach" />
        </div>

        {/* SHA-256 Hash Card */}
        <NeoBrutalistCard tone="white" style={{ marginBottom: 28 }}>
          <div style={{ fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--nb-muted)", marginBottom: 10 }}>
            Cryptographic SHA-256 Hash
          </div>
          <code
            style={{
              display: "block",
              wordBreak: "break-all",
              backgroundColor: "var(--nb-cream)",
              padding: "14px 16px",
              borderRadius: "12px",
              fontSize: "0.9rem",
              fontWeight: 700,
              color: "var(--nb-black)",
              border: "2px solid var(--nb-black)",
            }}
          >
            {APK_INFO.sha256}
          </code>
          <p style={{ fontSize: "0.88rem", fontWeight: 500, color: "var(--nb-muted)", marginTop: 12, marginBottom: 0 }}>
            Verify this checksum on Windows via <code>Get-FileHash Ryno-Music.apk</code> or on macOS/Linux via <code>sha256sum Ryno-Music.apk</code>.
          </p>
        </NeoBrutalistCard>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <NeoBrutalistButton
            href="https://github.com/ikykalok/Rera-Music-Website-and-APK/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            tone="yellow"
            data-download-apk="true"
          >
            Download Verified APK
          </NeoBrutalistButton>
          <Link href="/" className="nb-btn nb-btn--white">
            Back to Music Player
          </Link>
        </div>
      </ContentContainer>
    </main>
  );
}
