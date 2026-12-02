import { MatrixRain } from "@/components/canvas/MatrixRain";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { AboutSystem } from "@/components/sections/AboutSystem";
import { ContactTerminal } from "@/components/sections/ContactTerminal";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { PublicationsSection } from "@/components/sections/PublicationsSection";
import { SkillsMatrix } from "@/components/sections/SkillsMatrix";
import { BackToTop } from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#010302] text-[#F8F8F8]">
      <SmoothScroll />
      <MatrixRain />
      <div className="scanline-overlay pointer-events-none fixed inset-0 z-10 opacity-35" />
      <Navbar />
      <main className="relative z-20 pt-[54px] sm:pt-[58px]">
        <HeroSection />
        <AboutSystem />
        <ExperienceTimeline />
        <SkillsMatrix />
        <ProjectsGrid />
        <PublicationsSection />
        <ContactTerminal />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
