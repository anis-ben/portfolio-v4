import { ViewTransition } from "react";
import { FloatingNav } from "@/features/navigation/FloatingNav";
import { HeroSection } from "@/features/hero/HeroSection";
import { ShowcaseMarqueeSection } from "@/features/marquee/ShowcaseMarqueeSection";
import { AboutSection } from "@/features/about/AboutSection";
import { ServicesSection } from "@/features/services/ServicesSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { ProcessSection } from "@/features/process/ProcessSection";
import { TestimonialsSection } from "@/features/testimonials/TestimonialsSection";
import { ContactSection } from "@/features/contact/ContactSection";

/**
 * Flagship Home Page composing all 9 curated chapters from the reference audit:
 * FloatingNav -> Hero -> Marquee -> About -> Light Services -> Sticky Dark Projects ->
 * Process Accordion -> Dual-Row Testimonials -> Light Contact Sheet & Graphic Footer.
 */
export default function HomePage() {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "nav-crossfade",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "nav-crossfade",
      }}
      default="none"
    >
      <div className="min-h-dvh bg-obsidian text-ink-light route-enter-fallback">
        <FloatingNav />
        <main
          id="main-content"
          tabIndex={-1}
          className="bg-obsidian text-ink-light focus:outline-none"
        >
          <HeroSection />
          <ShowcaseMarqueeSection />
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
          <ProcessSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
      </div>
    </ViewTransition>
  );
}
