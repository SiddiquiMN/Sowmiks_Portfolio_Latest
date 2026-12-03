import { Award, Cpu, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function AboutSystem() {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <ScrollReveal>
        <div className="mb-8 inline-block rounded-md border border-slate-700/75 bg-[#080D11]/95 px-4 py-3">
          <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
            01 · Background
          </p>
          <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
            Education &amp; Leadership
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ScrollReveal delay={0.04} className="flex min-w-0">
          <HudCard label="Education" wrapperClassName="w-full">
            <GraduationCap className="mb-3 h-6 w-6 text-emerald-400" />
            <div className="space-y-4">
              {portfolioData.profile.educationHistory.map((edu) => (
                <div
                  key={edu.id}
                  className="border-l-2 border-slate-700 pl-3.5"
                >
                  <h3 className="font-sans text-base font-semibold text-slate-100">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-cyan-300">
                    {edu.institution}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
                    <span>{edu.period}</span>
                    <span className="text-slate-500">·</span>
                    <span className="text-emerald-300">{edu.result}</span>
                  </div>
                </div>
              ))}
            </div>
          </HudCard>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="flex min-w-0">
          <HudCard label="Leadership & Awards" wrapperClassName="w-full">
            <Award className="mb-3 h-6 w-6 text-cyan-400" />
            <div className="space-y-4">
              {portfolioData.leadership.map((item) => (
                <div
                  key={item.role}
                  className="border-l-2 border-slate-700 pl-3.5"
                >
                  <h3 className="font-sans text-base font-semibold text-slate-100">
                    {item.role}
                  </h3>
                  <p className="font-mono text-xs text-emerald-300">
                    {item.organization} · {item.period}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </HudCard>
        </ScrollReveal>

        <ScrollReveal
          delay={0.16}
          className="flex min-w-0 md:col-span-2 lg:col-span-1"
        >
          <HudCard label="Core Focus" wrapperClassName="w-full">
            <Cpu className="mb-3 h-6 w-6 text-emerald-400" />
            <h3 className="font-sans text-lg font-semibold text-slate-100">
              Reliable Systems, Real-World Impact
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-slate-200">
              I focus on building software that teams can depend on in daily
              operations — clean database design, strict access control, and
              predictable workflows from backend APIs to user-facing modules.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
              Whether engineering PHP &amp; Laravel ERP systems at EndowTech,
              shipping Next.js and ASP.NET Core apps, or running SQA and
              security checks, my goal is dependable engineering backed by
              research discipline.
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-5 text-xs font-medium">
              <span className="rounded-sm border border-slate-700 bg-[#060B0F] px-3 py-1.5 text-slate-200">
                Enterprise ERP
              </span>
              <span className="rounded-sm border border-cyan-500/35 bg-[#060B0F] px-3 py-1.5 text-cyan-300">
                SQA &amp; Security
              </span>
              <span className="rounded-sm border border-emerald-500/35 bg-[#060B0F] px-3 py-1.5 text-emerald-300">
                Applied Research
              </span>
            </div>
          </HudCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
