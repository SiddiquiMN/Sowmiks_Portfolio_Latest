import { BookOpen, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function PublicationsSection() {
  return (
    <section
      id="publications"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <ScrollReveal>
        <div className="mb-8 inline-block rounded-md border border-slate-700/75 bg-[#080D11]/95 px-4 py-3">
          <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
            06 · Research
          </p>
          <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
            Publications
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {portfolioData.publications.map((pub, idx) => (
          <ScrollReveal
            key={pub.id}
            delay={idx * 0.06}
            className={`flex min-w-0 ${idx === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
          >
            <HudCard
              label={`${pub.publisher} · ${pub.date}`}
              wrapperClassName="w-full"
            >
              <BookOpen className="mb-3 h-5 w-5 text-cyan-400" />
              <h3 className="font-sans text-base leading-snug font-semibold text-slate-100">
                {pub.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {pub.venue}
              </p>
              {pub.doi ? (
                <a
                  href={`https://doi.org/${pub.doi}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 break-all pt-4 font-mono text-xs text-emerald-300 transition-colors hover:text-cyan-300 sm:text-[13px]"
                >
                  DOI: {pub.doi}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              ) : null}
            </HudCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
