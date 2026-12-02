import { Award, Cpu, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";

export function AboutSystem() {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mb-8 inline-block rounded-md border border-[#00F815]/20 bg-[#010302]/90 px-4 py-2.5">
        <p className="font-mono text-xs tracking-widest text-[#03E6F2] uppercase">
          01 // SYSTEM_PROFILE
        </p>
        <h2 className="mt-1 font-mono text-2xl font-bold text-[#F8F8F8] sm:text-3xl">
          Education &amp; Leadership
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <HudCard label="EDUCATION_HISTORY">
          <GraduationCap className="mb-3 h-6 w-6 text-[#00F815]" />
          <div className="space-y-4">
            {portfolioData.profile.educationHistory.map((edu) => (
              <div
                key={edu.id}
                className="border-l border-[#00F815]/35 pl-3"
              >
                <h3 className="font-mono text-sm font-semibold text-[#F8F8F8]">
                  {edu.degree}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#03E6F2]">
                  {edu.institution}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#9AA29E]">
                  <span>{edu.period}</span>
                  <span className="text-[#00F815]">·</span>
                  <span className="text-[#00F815]">{edu.result}</span>
                </div>
              </div>
            ))}
          </div>
        </HudCard>

        <HudCard label="LEADERSHIP_AND_AWARDS">
          <Award className="mb-3 h-6 w-6 text-[#03E6F2]" />
          <div className="space-y-3.5">
            {portfolioData.leadership.map((item) => (
              <div
                key={item.role}
                className="border-l border-[#00F815]/35 pl-3"
              >
                <h3 className="font-mono text-sm font-semibold text-[#F8F8F8]">
                  {item.role}
                </h3>
                <p className="font-mono text-[11px] text-[#00F815]">
                  {item.organization} · {item.period}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#9AA29E]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </HudCard>

        <HudCard
          label="ENGINEERING_FOCUS"
          wrapperClassName="md:col-span-2 lg:col-span-1"
        >
          <Cpu className="mb-3 h-6 w-6 text-[#00F815]" />
          <h3 className="font-mono text-base font-semibold text-[#F8F8F8]">
            Production Backend &amp; Quality
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#9AA29E]">
            Building maintainable PHP/Laravel ERP modules and full-stack
            Next.js / ASP.NET Core applications backed by clean schemas, role-based
            access control, and structured SQA &amp; security verification.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
            <span className="border border-[#00F815]/25 bg-[#010302] px-2 py-1 text-[#00F815]">
              ERP Workflows
            </span>
            <span className="border border-[#03E6F2]/25 bg-[#010302] px-2 py-1 text-[#03E6F2]">
              API &amp; Security QA
            </span>
            <span className="border border-[#00F815]/25 bg-[#010302] px-2 py-1 text-[#00F815]">
              IEEE / Springer Author
            </span>
          </div>
        </HudCard>
      </div>
    </section>
  );
}
