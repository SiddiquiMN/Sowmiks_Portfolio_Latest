import { Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mb-8 inline-block rounded-md border border-[#00F815]/20 bg-[#010302]/90 px-4 py-2.5">
        <p className="font-mono text-xs tracking-widest text-[#03E6F2] uppercase">
          02 // PROFESSIONAL_EXPERIENCE
        </p>
        <h2 className="mt-1 font-mono text-2xl font-bold text-[#F8F8F8] sm:text-3xl">
          Career Timeline
        </h2>
      </div>

      <div className="space-y-5">
        {portfolioData.experience.map((item) => (
          <HudCard
            key={item.id}
            label={item.current ? "ACTIVE_ROLE" : "EXPERIENCE_LOG"}
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-[#00F815]" />
                <div>
                  <h3 className="font-mono text-lg font-semibold text-[#F8F8F8]">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[#03E6F2]">
                    {item.company}
                  </p>
                </div>
              </div>

              <div className="font-mono text-xs text-[#9AA29E] sm:text-right">
                <p className={item.current ? "text-[#00F815]" : ""}>
                  {item.period}
                </p>
                <p>{item.location}</p>
              </div>
            </div>

            <ul className="mt-4 space-y-2 border-t border-[#00F815]/15 pt-4 text-sm text-[#9AA29E]">
              {item.responsibilities.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-0.5 font-mono text-xs text-[#00F815]">
                    &gt;
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </HudCard>
        ))}
      </div>
    </section>
  );
}
