"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { CyberButton } from "@/components/ui/CyberButton";
import { GlitchText } from "@/components/ui/GlitchText";
import { HudCard } from "@/components/ui/HudCard";
import { InteractiveCLI } from "@/components/sections/InteractiveCLI";

export function HeroSection() {
  return (
    <section className="relative z-10 mx-auto max-w-[1380px] px-4 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16 lg:pt-14">
      <div className="grid items-stretch gap-6 md:grid-cols-12 md:gap-8">
        <motion.div
          initial={{ opacity: 1, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex min-w-0 md:col-span-7"
        >
          <HudCard
            label="SYSTEM_OVERVIEW"
            wrapperClassName="w-full"
            className="flex flex-col justify-between space-y-5 sm:space-y-6"
          >
            <div className="space-y-4 sm:space-y-5">
              <p className="inline-flex max-w-full items-center gap-2 border border-[#00F815]/40 bg-[#010302] px-2.5 py-1 font-mono text-[10px] text-[#00F815] sm:px-3 sm:text-xs">
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#00F815]" />
                <span className="truncate">BACKEND DEVELOPER @ ENDOWTECH</span>
              </p>

              <div className="space-y-2 sm:space-y-2.5">
                <h1 className="text-[26px] leading-tight font-bold tracking-tight text-[#F8F8F8] sm:text-4xl lg:text-5xl">
                  <GlitchText
                    text={portfolioData.profile.shortName}
                    targetLockOnHover
                    className="neon-text-glow text-[#00F815]"
                  />
                </h1>
                <p className="text-lg font-semibold text-[#F8F8F8] sm:text-xl lg:text-2xl">
                  {portfolioData.profile.role}
                </p>
                <p className="font-mono text-[11px] tracking-wide text-[#03E6F2] sm:text-xs">
                  {portfolioData.profile.tagline}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#C4D0CA] sm:text-base">
                {portfolioData.profile.bio}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-[#00F815]/15 pt-4">
              <a href="#projects">
                <CyberButton type="button">
                  View Projects
                  <ArrowDownRight className="h-4 w-4" />
                </CyberButton>
              </a>
              <a href="#contact">
                <CyberButton type="button" variant="secondary">
                  <Mail className="h-4 w-4" />
                  Contact
                </CyberButton>
              </a>
              <a
                href={portfolioData.profile.resumePath}
                target="_blank"
                rel="noreferrer"
              >
                <CyberButton type="button" variant="secondary">
                  <Download className="h-4 w-4" />
                  CV / Resume
                </CyberButton>
              </a>
            </div>
          </HudCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="mx-auto flex w-full max-w-[390px] min-w-0 md:col-span-5 md:max-w-none"
        >
          <HudCard
            label="IDENTITY_PROFILE"
            wrapperClassName="w-full"
            className="flex flex-col justify-between border-[#00F815]/55 p-4 shadow-[0_0_38px_rgba(0,248,21,0.18)]"
          >
            <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-md border-2 border-[#00F815]/60 bg-[#010302] shadow-[0_0_32px_rgba(0,248,21,0.22)]">
              <Image
                src={portfolioData.profile.avatarPath}
                alt={portfolioData.profile.name}
                fill
                sizes="(max-width: 1024px) 360px, 420px"
                priority
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-2.5 h-5 w-5 border-t-2 border-l-2 border-[#03E6F2]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-2.5 h-5 w-5 border-t-2 border-r-2 border-[#03E6F2]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 left-2.5 h-5 w-5 border-b-2 border-l-2 border-[#00F815]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 bottom-2.5 h-5 w-5 border-r-2 border-b-2 border-[#00F815]"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#00F815]/20 pt-3 font-mono text-xs">
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#F8F8F8]">
                  {portfolioData.profile.name}
                </p>
                <p className="truncate text-[11px] text-[#03E6F2]">
                  B.Sc. CSE (MIST) · {portfolioData.profile.location}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 border border-[#00F815]/40 bg-[#00F815]/10 px-2 py-1 text-[10px] text-[#00F815]">
                <ShieldCheck className="h-3 w-3" />
                VERIFIED
              </span>
            </div>
          </HudCard>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 1, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-8"
      >
        <InteractiveCLI />
      </motion.div>
    </section>
  );
}
