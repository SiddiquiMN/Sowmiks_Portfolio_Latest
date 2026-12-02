import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";

export function SkillsMatrix() {
  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mb-8 inline-block rounded-md border border-[#00F815]/20 bg-[#010302]/90 px-4 py-2.5">
        <p className="font-mono text-xs tracking-widest text-[#03E6F2] uppercase">
          03 // TECH_ARSENAL
        </p>
        <h2 className="mt-1 font-mono text-2xl font-bold text-[#F8F8F8] sm:text-3xl">
          Skills &amp; Engineering Tools
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {portfolioData.skills.map((group) => (
          <HudCard key={group.id} label={group.code}>
            <h3 className="font-mono text-lg font-semibold text-[#F8F8F8]">
              {group.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="border border-[#00F815]/25 bg-[#010302] px-2.5 py-1 font-mono text-xs text-[#00F815]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </HudCard>
        ))}
      </div>
    </section>
  );
}
