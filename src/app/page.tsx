import { PageLoader } from "@/components/PageLoader";
import { RouteCurtain } from "@/components/RouteCurtain";
import { ZainabLandingPage } from "@/components/ZainabLandingPage";
import { StorySection } from "@/components/StorySection";
import { AppIntroSection } from "@/components/AppIntroSection";
import { ScreenshotShowcase } from "@/components/ScreenshotShowcase";
import { FeaturesShowcase } from "@/components/FeaturesShowcase";
import { FaqShowcase } from "@/components/FaqShowcase";
import { SupportSection } from "@/components/SupportSection";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import { getLatestApkSummary } from "@/lib/github-release";
import {
  APP_REPO_URL,
  AUTHOR_PERSON,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site-config";

export const revalidate = 300;

export default async function Home() {
  const apkSummary = await getLatestApkSummary();
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          "Official website and verified APK portal for Ryno Music, a free, open-source, ad-free Android music player.",
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      AUTHOR_PERSON,
      {
        "@type": ["SoftwareApplication", "MobileApplication"],
        "@id": `${SITE_URL}/#app`,
        name: SITE_NAME,
        url: SITE_URL,
        operatingSystem: "Android 6.0+",
        applicationCategory: "MusicApplication",
        softwareVersion: apkSummary.version,
        downloadUrl: apkSummary.downloadUrl,
        codeRepository: APP_REPO_URL,
        isAccessibleForFree: true,
        image: `${SITE_URL}/assets/app-icon.png`,
        screenshot: [
          `${SITE_URL}/screenshots/app/home-feed-discover.png`,
          `${SITE_URL}/screenshots/app/now-playing-player.png`,
          `${SITE_URL}/screenshots/app/synced-lyrics-view.png`,
          `${SITE_URL}/screenshots/app/fullscreen-lyrics.png`,
        ],
        description:
          "An open-source, ad-free Android music player with offline downloads, real-time synced lyrics, Listen Together rooms, background playback, and smart playlists.",
        featureList: [
          "Offline Playback for tracks, albums, and playlists",
          "Real-time Synced Lyrics and Fullscreen Karaoke Mode",
          "Zero audio or video ads, zero trackers, zero paywalls",
          "Listen Together millisecond-synced live listening rooms",
          "Background Play with screen off or while multitasking",
          "Smart Playlists and instant queue management",
          "Instant Search across songs, artists, albums, and top charts",
          "Open-source Android APK verified 0/60+ clean on VirusTotal",
        ],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        author: { "@id": `${SITE_URL}/#person` },
        creator: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: HOMEPAGE_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <div id="top" style={{ position: "absolute", top: 0, left: 0, height: 1, width: 1, pointerEvents: "none" }} aria-hidden="true" />
      <PageLoader />
      <RouteCurtain />

      {/* STAGE 1: LANDING PAGE & SCROLL-COVER DVD EXPERIENCE */}
      {/* The sticky hero is strictly contained within hero-scroll-stage so it can NEVER reappear below the DVD section */}
      <div className="hero-scroll-stage" style={{ position: "relative", width: "100%" }}>
        <ZainabLandingPage />
        <StorySection />
      </div>

      {/* STAGE 2: PALE SAGE IVORY & MUTED FOREST SAGE HOMEPAGE STREAM */}
      {/* Immediately follows DVD section in normal document flow, strictly scoped inside .sage-redesign-scope */}
      <div
        className="homepage-content-stream sage-redesign-scope neo-pastel-scope"
        style={{
          position: "relative",
          zIndex: 20,
          width: "100%",
        }}
      >
        {/* 2.5. APP LOGO & INTRO BLOCK (Exact starting point below DVD section) */}
        <AppIntroSection />
        {/* 3. SEE IT IN ACTION — Real Android Screenshots Showcase */}
        <ScreenshotShowcase />
        {/* 4. WHY RYNO — Eight Refined Feature Cards */}
        <FeaturesShowcase />
        {/* 5. QUESTIONS — Straight Answers FAQ Accordion */}
        <FaqShowcase />
        {/* 6. COMBINED ABOUT & SUPPORT RYNO MUSIC */}
        <SupportSection />
      </div>
    </>
  );
}
