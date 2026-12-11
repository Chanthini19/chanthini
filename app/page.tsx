import { AboutSection } from "@/components/AboutSection";
import { ChatWidget } from "@/components/ChatWidget";
import { ContactSection } from "@/components/ContactSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HighlightsSection } from "@/components/HighlightsSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { TimelineSection } from "@/components/TimelineSection";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-[var(--bg-page)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--cta-bg)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[var(--cta-ink)]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <HighlightsSection />
        <ProjectsSection />
        <SkillsSection />
        <TimelineSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}
