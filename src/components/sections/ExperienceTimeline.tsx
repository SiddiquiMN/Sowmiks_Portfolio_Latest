import { Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <ScrollReveal>
        <div className="mb-8 inline-block rounded-md border border-slate-700/75 bg-[#080D11]/95 px-4 py-3">
          <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
            02 · Experience
          </p>
          <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
            Work Experience
          </h2>
        </div>
      </ScrollReveal>

      <div className="space-y-5">
        {portfolioData.experience.map((item, idx) => (
          <ScrollReveal key={item.id} delay={idx * 0.06}>
            <HudCard label={item.current ? "Current Role" : "Previous Role"}>
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <Briefcase
                    className={`mt-1 h-5 w-5 shrink-0 ${
                      item.current ? "text-emerald-400" : "text-cyan-400"
                    }`}
                  />
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-slate-100 sm:text-xl">
                      {item.role}
                    </h3>
                    <p className="text-[15px] font-medium text-cyan-300">
                      {item.company}
                    </p>
                  </div>
                </div>

                <div className="font-mono text-xs text-slate-300 sm:text-right sm:text-sm">
                  <p
                    className={
                      item.current ? "font-semibold text-emerald-300" : ""
                    }
                  >
                    {item.period}
                  </p>
                  <p className="text-slate-400">{item.location}</p>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5 border-t border-slate-800 pt-4 text-[15px] leading-relaxed text-slate-200">
                {item.responsibilities.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1 font-mono text-xs text-cyan-400">
                      &gt;
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </HudCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
