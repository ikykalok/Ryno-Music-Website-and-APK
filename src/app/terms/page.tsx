import Link from "next/link";
import type { Metadata } from "next";
import {
  ContentContainer,
  NeoBrutalistCard,
  NeoBrutalistButton,
} from "@/components/neo/NeoPrimitives";

export const metadata: Metadata = {
  title: "Terms & Conditions — Ryno Music",
  description:
    "Terms and Conditions governing the use of the Ryno Music application and website.",
};

export default function TermsPage() {
  return (
    <main className="nb-page">
      <ContentContainer narrow>
        <NeoBrutalistCard tone="yellow" style={{ marginBottom: 32 }}>
          <span className="nb-badge nb-badge--white" style={{ marginBottom: 14 }}>
            <span className="nb-badge-dot" aria-hidden="true" />
            LEGAL · LAST UPDATED NOVEMBER 2026
          </span>
          <h1 className="nb-title" style={{ marginBottom: 12 }}>
            Terms &amp; Conditions
          </h1>
          <p className="nb-subtitle">
            Terms and conditions governing the use of the Ryno Music application, website, and Android APK.
          </p>
        </NeoBrutalistCard>

        <section className="nb-legal-section">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing, installing, downloading, or using Ryno Music (including the website, application, and Android APK),
            you agree to be bound by these Terms &amp; Conditions. If you do not agree to these terms, do not install or use the software.
          </p>
        </section>

        <section className="nb-legal-section" style={{ backgroundColor: "var(--nb-blue)" }}>
          <h2>2. About the Application</h2>
          <p>
            Ryno Music is a free and open-source third-party client designed for YouTube Music and streaming services.
            Ryno Music does not host, upload, or own any audio or video content. All streams and metadata are provided directly by external public APIs.
          </p>
        </section>

        <section className="nb-legal-section">
          <h2>3. Eligibility</h2>
          <p>
            You must be at least 13 years of age, or the legal age of majority in your jurisdiction, to use Ryno Music.
            By using Ryno Music, you represent and warrant that you meet this requirement.
          </p>
        </section>

        <section className="nb-legal-section" style={{ backgroundColor: "var(--nb-mint)" }}>
          <h2>4. Permitted Use</h2>
          <p>
            Ryno Music is provided solely for personal, non-commercial entertainment and listening purposes.
            You agree not to modify, reverse-engineer, exploit for commercial gain, or redistribute audio streams without authorization from the respective rights holders.
          </p>
        </section>

        <section className="nb-legal-section">
          <h2>5. User Responsibilities</h2>
          <p>
            You are responsible for your use of the application and for complying with all applicable copyright laws,
            intellectual property regulations, and the terms of service of third-party platforms accessed through the client.
          </p>
        </section>

        <section className="nb-legal-section" style={{ backgroundColor: "var(--nb-peach)" }}>
          <h2>6. Third-Party Content</h2>
          <p>
            All audio tracks, song titles, artist names, album artwork, and lyrics accessed via Ryno Music belong to their respective copyright owners, record labels, and publishers.
            Ryno Music claims no ownership, affiliation, or endorsement regarding any third-party intellectual property.
          </p>
        </section>

        <section className="nb-legal-section">
          <h2>7. YouTube Music and External Services</h2>
          <p>
            Ryno Music connects to publicly accessible endpoints of YouTube Music and Spotify. Your use of features reliant on external providers is subject to
            their respective terms of service (including YouTube&rsquo;s Terms of Service and Spotify&rsquo;s User Agreement).
          </p>
        </section>

        <section className="nb-legal-section" style={{ backgroundColor: "var(--nb-lavender)" }}>
          <h2>8. Open-Source Licensing</h2>
          <p>
            The Ryno Music source code is released under standard open-source licenses as set forth in the project repository.
            You may audit, fork, and contribute to the code in accordance with the repository&rsquo;s licensing terms.
          </p>
        </section>

        <section className="nb-legal-section">
          <h2>9. Disclaimer of Warranties</h2>
          <p>
            Ryno Music is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind, either express or implied,
            including but not limited to warranties of merchantability, fitness for a particular purpose, or uninterrupted service.
          </p>
        </section>

        <section className="nb-legal-section">
          <h2>10. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, the creators, contributors, and maintainers of Ryno Music shall not be liable for any direct, indirect,
            incidental, consequential, or special damages arising out of your use or inability to use the application.
          </p>
        </section>

        <section className="nb-legal-section" style={{ backgroundColor: "var(--nb-pink)" }}>
          <h2>11. Modifications to Terms</h2>
          <p>
            We reserve the right to revise these Terms &amp; Conditions at any time. Any changes will be posted here with an updated revision date.
            Continued use of Ryno Music after revisions constitutes acceptance of the modified terms.
          </p>
        </section>

        <nav style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14, marginTop: 32 }} aria-label="Legal navigation">
          <Link href="/privacy-policy" className="nb-btn nb-btn--lavender">
            ← Privacy Policy
          </Link>
          <NeoBrutalistButton href="/" tone="white">
            Back to Home →
          </NeoBrutalistButton>
        </nav>
      </ContentContainer>
    </main>
  );
}
