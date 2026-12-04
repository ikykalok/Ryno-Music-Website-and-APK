import { PageLoader } from "@/components/PageLoader";
import { RouteCurtain } from "@/components/RouteCurtain";
import { ZainabLandingPage } from "@/components/ZainabLandingPage";
import { StorySection } from "@/components/StorySection";
import { AppIntroSection } from "@/components/AppIntroSection";
import { ScreenshotShowcase } from "@/components/ScreenshotShowcase";
import { FeaturesShowcase } from "@/components/FeaturesShowcase";
import { FaqShowcase } from "@/components/FaqShowcase";
import { SupportSection } from "@/components/SupportSection";

export default function Home() {
  return (
    <>
      <div id="top" style={{ position: "absolute", top: 0, left: 0, height: 1, width: 1, pointerEvents: "none" }} aria-hidden="true" />
      <PageLoader />
      <RouteCurtain />

      {/* STAGE 1: LANDING PAGE & SCROLL-COVER DVD EXPERIENCE */}
      {/* The sticky hero is strictly contained within hero-scroll-stage so it can NEVER reappear below the DVD section */}
      <div className="hero-scroll-stage" style={{ position: "relative", width: "100%" }}>
        <ZainabLandingPage />
        <StorySection />
      </div>

      {/* STAGE 2: SOFT PASTEL NEO-BRUTALISM HOMEPAGE STREAM */}
      {/* Immediately follows DVD section in normal document flow, strictly scoped inside .neo-pastel-scope */}
      <div
        className="homepage-content-stream neo-pastel-scope"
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
