import { MatrixRain } from "@/components/canvas/MatrixRain";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { AboutSystem } from "@/components/sections/AboutSystem";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactTerminal } from "@/components/sections/ContactTerminal";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { HeroSection } from "@/components/sections/HeroSection";
import { LanguagesSection } from "@/components/sections/LanguagesSection";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { PublicationsSection } from "@/components/sections/PublicationsSection";
import { SkillsMatrix } from "@/components/sections/SkillsMatrix";
import { TrainingSection } from "@/components/sections/TrainingSection";
import { BackToTop } from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05080B] text-slate-100">
      <SmoothScroll />
      <MatrixRain />
      <Navbar />
      <main className="relative z-20 pt-[54px] sm:pt-[58px]">
        <HeroSection />
        <SkillsMatrix />
        <ExperienceTimeline />
        <ProjectsGrid />
        <AchievementsSection />
        <AboutSystem />
        <PublicationsSection />
        <TrainingSection />
        <LanguagesSection />
        <ContactTerminal />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
