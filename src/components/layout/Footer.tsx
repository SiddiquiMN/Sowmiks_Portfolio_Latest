import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#00F815]/15 bg-[#010302]/90 py-8">
      <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-[#9AA29E] sm:flex-row sm:px-8">
        <p>
          <span className="text-[#00F815]">&gt;_</span>{" "}
          {portfolioData.profile.shortName} · {portfolioData.profile.location}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#03E6F2]"
          >
            GITHUB
          </a>
          <a
            href={portfolioData.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#03E6F2]"
          >
            LINKEDIN
          </a>
          <a
            href={`mailto:${portfolioData.socials.email}`}
            className="transition-colors hover:text-[#00F815]"
          >
            EMAIL
          </a>
          <a
            href="#"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 border border-[#00F815]/45 bg-[#00F815]/10 px-3 py-1.5 font-semibold text-[#00F815] transition-all hover:bg-[#00F815]/20 hover:shadow-[0_0_12px_rgba(0,248,21,0.28)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            TOP
          </a>
        </div>
      </div>
    </footer>
  );
}
