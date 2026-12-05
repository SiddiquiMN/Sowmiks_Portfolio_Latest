import { Languages } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function LanguagesSection() {
  return (
    <section
      id="languages"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <ScrollReveal>
        <div className="mb-8 inline-block rounded-md border border-slate-700/75 bg-[#080D11]/95 px-4 py-3">
          <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
            08 · Communication
          </p>
          <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
            Languages
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioData.languages.map((lang, idx) => (
          <ScrollReveal
            key={lang.id}
            delay={idx * 0.06}
            className={`flex min-w-0 ${
              idx === 2 ? "sm:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <HudCard label={lang.proficiency} wrapperClassName="w-full">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Languages className="h-5 w-5 text-emerald-400" />
                  <h3 className="font-sans text-lg font-semibold text-slate-100">
                    {lang.name}
                  </h3>
                </div>
                <span className="rounded-sm border border-cyan-500/35 bg-[#060B0F] px-2.5 py-1 font-sans text-xs font-medium text-cyan-300">
                  {lang.proficiency}
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-300">{lang.details}</p>

              <div className="mt-auto pt-4">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                    style={{ width: `${lang.level}%` }}
                  />
                </div>
              </div>
            </HudCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
