import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function SkillsMatrix() {
  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <ScrollReveal>
        <div className="mb-8 inline-block rounded-md border border-slate-700/75 bg-[#080D11]/95 px-4 py-3">
          <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
            01 · Tech Stack
          </p>
          <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
            Skills &amp; Engineering Tools
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid gap-6 sm:grid-cols-2">
        {portfolioData.skills.map((group, idx) => (
          <ScrollReveal key={group.id} delay={idx * 0.06} className="flex min-w-0">
            <HudCard label={group.code} wrapperClassName="w-full">
              <h3 className="font-sans text-lg font-semibold text-slate-100 sm:text-xl">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xs border border-slate-700/85 bg-[#060B0F] px-3 py-1.5 font-sans text-[13px] font-medium text-slate-100 transition-colors hover:border-cyan-400/55 hover:text-cyan-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </HudCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
