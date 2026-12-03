import { Cpu, Globe, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function TrainingSection() {
  return (
    <section
      id="training"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <ScrollReveal>
        <div className="mb-8 inline-block rounded-md border border-slate-700/75 bg-[#080D11]/95 px-4 py-3">
          <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
            06 · Certifications
          </p>
          <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
            Training
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {portfolioData.training.map((item, idx) => {
          const Icon =
            item.type === "Foreign"
              ? Globe
              : item.type === "Domestic"
                ? ShieldCheck
                : Cpu;

          return (
            <ScrollReveal
              key={item.id}
              delay={idx * 0.06}
              className={`flex min-w-0 ${
                idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <HudCard
                label={`${item.type} · ${item.duration}`}
                wrapperClassName="w-full"
              >
                <Icon className="mb-3 h-6 w-6 text-emerald-400" />
                <h3 className="font-sans text-lg font-semibold text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-cyan-300">
                  {item.organization}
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
