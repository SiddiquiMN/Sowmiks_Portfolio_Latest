import { portfolioData } from "@/data/portfolioData";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-800/90 bg-[#05080B]/95 py-6">
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-4 px-4 text-center text-sm text-slate-400 sm:px-8 md:grid-cols-3">
        <p className="text-slate-300 md:justify-self-start md:text-left">
          Developed by{" "}
          <span className="font-medium text-emerald-300">
            {portfolioData.profile.name}
          </span>
        </p>

        <p className="text-slate-300 md:justify-self-center md:text-center">
          Copyright &copy; 2026. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 font-medium text-slate-300 md:justify-self-end">
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-emerald-300"
          >
            GitHub
          </a>
          <a
            href={portfolioData.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-emerald-300"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${portfolioData.socials.email}`}
            className="transition-colors hover:text-emerald-300"
          >
            Email
          </a>
          <a
            href={portfolioData.profile.resumePath}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-cyan-300"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
