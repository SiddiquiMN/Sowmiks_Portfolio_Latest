"use client";

import { useState, type FormEvent } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { CyberButton } from "@/components/ui/CyberButton";
import { HudCard } from "@/components/ui/HudCard";

interface SubmitFeedback {
  type: "idle" | "sending" | "success" | "error";
  text: string;
}

export function ContactTerminal() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [feedback, setFeedback] = useState<SubmitFeedback>({
    type: "idle",
    text: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback({
      type: "sending",
      text: "Sending your message...",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setFeedback({
          type: "error",
          text:
            data.error ||
            "Message delivery failed. Please email siddiqui.work26@gmail.com directly.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text: "Message delivered. Thank you for reaching out!",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setFeedback({
        type: "error",
        text: "Network error reaching server. Please email siddiqui.work26@gmail.com directly.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mb-8 inline-block rounded-md border border-slate-700/75 bg-[#080D11]/95 px-4 py-3">
        <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
          06 · Contact
        </p>
        <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
          Get in Touch
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <HudCard
          label="Contact Details"
          wrapperClassName="md:col-span-5"
          className="flex flex-col justify-between space-y-6"
        >
          <div className="space-y-5">
            <div className="flex items-start gap-3.5 text-[15px]">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${portfolioData.socials.email}`}
                  className="break-all font-medium text-slate-100 transition-colors hover:text-emerald-300"
                >
                  {portfolioData.socials.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-[15px]">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
              <div>
                <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
                  Phone
                </p>
                <a
                  href={`tel:${portfolioData.socials.phone}`}
                  className="font-medium text-slate-100 transition-colors hover:text-cyan-300"
                >
                  {portfolioData.socials.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-[15px]">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
                  Location
                </p>
                <p className="font-medium text-slate-100">
                  {portfolioData.profile.location}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-slate-800 pt-5 font-mono text-xs">
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-emerald-400/50 bg-emerald-500/12 px-3.5 py-2 font-semibold text-emerald-300 transition-all hover:bg-emerald-500/22"
            >
              <Code2 className="h-3.5 w-3.5" />
              GitHub / SiddiquiMN
            </a>
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-cyan-400/50 bg-cyan-500/12 px-3.5 py-2 font-semibold text-cyan-300 transition-all hover:bg-cyan-500/22"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>
        </HudCard>

        <HudCard
          label="Send a Message"
          wrapperClassName="md:col-span-7"
        >
          <form onSubmit={handleSubmit} className="space-y-4 text-sm">
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="font-medium text-slate-200">Your Name *</span>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full border border-slate-700 bg-[#060B0F] px-3.5 py-2.5 text-[15px] text-slate-100 placeholder-slate-400 focus:border-cyan-400 focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="font-medium text-slate-200">Email Address *</span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-slate-700 bg-[#060B0F] px-3.5 py-2.5 text-[15px] text-slate-100 placeholder-slate-400 focus:border-cyan-400 focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="font-medium text-slate-200">Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project inquiry, collaboration, or role"
                className="w-full border border-slate-700 bg-[#060B0F] px-3.5 py-2.5 text-[15px] text-slate-100 placeholder-slate-400 focus:border-cyan-400 focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="font-medium text-slate-200">Message *</span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full border border-slate-700 bg-[#060B0F] px-3.5 py-2.5 text-[15px] text-slate-100 placeholder-slate-400 focus:border-cyan-400 focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="min-h-5">
                {feedback.type !== "idle" ? (
                  <span
                    className={`inline-flex items-center gap-1.5 text-sm font-medium ${
                      feedback.type === "error"
                        ? "text-amber-300"
                        : feedback.type === "success"
                          ? "text-emerald-300"
                          : "text-cyan-300"
                    }`}
                  >
                    {feedback.type === "success" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    ) : feedback.type === "error" ? (
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                    ) : null}
                    {feedback.text}
                  </span>
                ) : null}
              </div>

              <CyberButton
                type="submit"
                disabled={feedback.type === "sending"}
              >
                <Send className="h-4 w-4" />
                {feedback.type === "sending" ? "Sending..." : "Send Message"}
              </CyberButton>
            </div>
          </form>
        </HudCard>
      </div>
    </section>
  );
}
