import { BookOpen, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";

export function PublicationsSection() {
  return (
    <section
      id="publications"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-16 sm:px-8"
    >
      <div className="mb-8 inline-block rounded-md border border-[#00F815]/20 bg-[#010302]/90 px-4 py-2.5">
        <p className="font-mono text-xs tracking-widest text-[#03E6F2] uppercase">
          05 // PEER_REVIEWED_RESEARCH
        </p>
        <h2 className="mt-1 font-mono text-2xl font-bold text-[#F8F8F8] sm:text-3xl">
          Publications
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {portfolioData.publications.map((pub) => (
          <HudCard key={pub.id} label={`${pub.publisher} · ${pub.date}`}>
            <BookOpen className="mb-3 h-5 w-5 text-[#03E6F2]" />
            <h3 className="font-mono text-sm leading-snug font-semibold text-[#F8F8F8]">
              {pub.title}
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#9AA29E]">
              {pub.venue}
            </p>
            {pub.doi ? (
              <a
                href={`https://doi.org/${pub.doi}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#00F815] transition-colors hover:text-[#03E6F2]"
              >
                DOI: {pub.doi}
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
          </HudCard>
        ))}
      </div>
    </section>
  );
}
