import { Award, Medal, Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <ScrollReveal>
        <div className="mb-8 inline-block rounded-md border border-slate-700/75 bg-[#080D11]/95 px-4 py-3">
          <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
            07 · Honors
          </p>
          <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
            Achievements
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {portfolioData.achievements.map((item, idx) => {
          const isInternational = item.category.includes("International");
          const isCourse = item.category.includes("Course");
          const Icon = isInternational ? Trophy : isCourse ? Award : Medal;

          return (
            <ScrollReveal
              key={item.id}
              delay={idx * 0.05}
              className="flex min-w-0"
            >
              <HudCard label={item.category} wrapperClassName="w-full">
                <Icon
                  className={`mb-3 h-6 w-6 ${
                    isInternational ? "text-emerald-400" : "text-cyan-400"
                  }`}
                />
                <h3 className="font-sans text-lg font-semibold text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-cyan-300">
                  {item.venue}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-200">
                  {item.summary}
                </p>
              </HudCard>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
