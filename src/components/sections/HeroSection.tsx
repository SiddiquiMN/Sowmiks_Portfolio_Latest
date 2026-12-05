"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { CyberButton } from "@/components/ui/CyberButton";
import { GlitchText } from "@/components/ui/GlitchText";
import { HudCard } from "@/components/ui/HudCard";
import { SocialLinks } from "@/components/ui/SocialLinks";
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
            label="Overview"
            wrapperClassName="w-full"
            className="flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4 sm:space-y-5">
              <p className="inline-flex max-w-full items-center gap-2 rounded-sm border border-emerald-500/35 bg-[#060B0F] px-3 py-1 font-mono text-xs text-emerald-300">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                <span className="truncate">Backend Developer at EndowTech</span>
              </p>

              <div className="space-y-2.5">
                <h1 className="text-[28px] leading-tight font-bold tracking-tight text-slate-100 sm:text-4xl lg:text-5xl">
                  <GlitchText
                    text={portfolioData.profile.shortName}
                    targetLockOnHover
                    className="neon-text-glow text-emerald-400"
                  />
                </h1>
                <p className="font-mono text-xs tracking-wide text-cyan-300 sm:text-sm">
                  {portfolioData.profile.tagline}
                </p>
              </div>

              <p className="font-sans text-[15px] leading-relaxed text-slate-200 sm:text-base">
                {portfolioData.profile.bio}
              </p>

              <div className="grid grid-cols-1 gap-x-6 gap-y-4 border-t border-slate-800/90 pt-4 pb-2 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                    Phone
                  </p>
                  <a
                    href={`tel:${portfolioData.socials.phone}`}
                    className="mt-1 inline-block font-sans text-sm font-semibold text-slate-100 transition-colors hover:text-cyan-300 sm:text-[15px]"
                  >
                    {portfolioData.socials.phone}
                  </a>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${portfolioData.socials.email}`}
                    className="mt-1 inline-block break-all font-sans text-sm font-semibold text-slate-100 transition-colors hover:text-cyan-300 sm:text-[15px]"
                  >
                    {portfolioData.socials.email}
                  </a>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                    University
                  </p>
                  <p className="mt-1 font-sans text-sm font-semibold text-slate-100 sm:text-[15px]">
                    Military Institute of Science and Technology
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                    Research
                  </p>
                  <p className="mt-1 font-sans text-sm font-semibold text-slate-100 sm:text-[15px]">
                    3 Publications (Springer &amp; IEEE)
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                    Location
                  </p>
                  <p className="mt-1 font-sans text-sm font-semibold text-slate-100 sm:text-[15px]">
                    {portfolioData.profile.location}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                    Status
                  </p>
                  <p className="mt-1 font-sans text-sm font-semibold text-emerald-300 sm:text-[15px]">
                    Open to Collaboration
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-4 sm:pt-5">
              <div className="space-y-4 border-t border-slate-800 pt-5">
                <div className="flex flex-wrap gap-3">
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
                      Resume / CV
                    </CyberButton>
                  </a>
                </div>

                <SocialLinks variant="icon-circle" />
              </div>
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
            label="Profile"
            wrapperClassName="w-full"
            className="flex flex-col justify-between p-4 sm:p-5"
          >
            <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-md border border-slate-700/85 bg-[#05080B] shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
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
                className="pointer-events-none absolute top-2.5 left-2.5 h-5 w-5 border-t-2 border-l-2 border-cyan-400/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-2.5 h-5 w-5 border-t-2 border-r-2 border-cyan-400/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 left-2.5 h-5 w-5 border-b-2 border-l-2 border-emerald-400/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 bottom-2.5 h-5 w-5 border-r-2 border-b-2 border-emerald-400/75"
              />
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-800 pt-4">
              <div className="min-w-0">
                <p className="truncate font-sans text-base font-semibold text-slate-100">
                  {portfolioData.profile.name}
                </p>
                <p className="truncate text-sm text-cyan-300">
                  B.Sc. in CSE, MIST
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-slate-700 bg-[#060B0F] px-2.5 py-1 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                Dhaka, BD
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
