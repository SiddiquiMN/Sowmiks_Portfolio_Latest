"use client";

import { useState, type FormEvent } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ExternalLink,
  Lock,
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

interface MailDraft {
  mailtoHref: string;
  plainText: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

function validateFormInputs(fields: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string | null {
  if (fields.name.length < 2 || fields.name.length > 120) {
    return "Please enter your name (2–120 characters).";
  }
  if (!EMAIL_REGEX.test(fields.email) || fields.email.length > 190) {
    return "Please enter a valid email address.";
  }
  if (fields.subject.length > 200) {
    return "Subject must be 200 characters or fewer.";
  }
  if (fields.message.length < 5 || fields.message.length > 4000) {
    return "Please enter a message (5–4000 characters).";
  }
  return null;
}

function buildMailDraft(fields: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): MailDraft {
  const resolvedSubject =
    fields.subject || `Portfolio Inquiry from ${fields.name}`;
  const bodyText = `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`;
  const mailtoHref = `mailto:${portfolioData.socials.email}?subject=${encodeURIComponent(
    resolvedSubject
  )}&body=${encodeURIComponent(bodyText)}`;

  return {
    mailtoHref,
    plainText: `To: ${portfolioData.socials.email}\nSubject: ${resolvedSubject}\n\n${bodyText}`,
  };
}

export function ContactTerminal() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [draft, setDraft] = useState<MailDraft | null>(null);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<SubmitFeedback>({
    type: "idle",
    text: IS_STATIC_EXPORT
      ? "STATIC UPLINK READY (DIRECT EMAIL CLIENT)"
      : "CHANNEL READY",
  });

  const dispatchStaticMailto = (fields: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => {
    const nextDraft = buildMailDraft(fields);
    setDraft(nextDraft);
    setCopied(false);
    setFeedback({
      type: "success",
      text: "EMAIL DRAFT READY · LAUNCHING YOUR MAIL CLIENT (OR COPY MESSAGE BELOW).",
    });
    window.location.href = nextDraft.mailtoHref;
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const handleCopyDraft = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.plainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (website.trim().length > 0) {
      setFeedback({
        type: "success",
        text: "MESSAGE DELIVERED · THANK YOU FOR REACHING OUT.",
      });
      return;
    }

    const trimmed = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    const validationError = validateFormInputs(trimmed);
    if (validationError) {
      setFeedback({ type: "error", text: validationError });
      return;
    }

    if (IS_STATIC_EXPORT) {
      dispatchStaticMailto(trimmed);
      return;
    }

    setDraft(null);
    setFeedback({
      type: "sending",
      text: "SENDING MESSAGE...",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...trimmed,
          website,
        }),
      });

      if (response.status === 404 || response.status === 405) {
        dispatchStaticMailto(trimmed);
        return;
      }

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
        text: "MESSAGE DELIVERED · THANK YOU FOR REACHING OUT.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      dispatchStaticMailto(trimmed);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mb-8 inline-block rounded-md border border-[#00F815]/20 bg-[#010302]/90 px-4 py-2.5">
        <p className="font-mono text-xs tracking-widest text-[#03E6F2] uppercase">
          06 // DIRECT_UPLINK
        </p>
        <h2 className="mt-1 font-mono text-2xl font-bold text-[#F8F8F8] sm:text-3xl">
          Contact &amp; Transmission
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <HudCard
          label="DIRECT_CHANNELS"
          wrapperClassName="md:col-span-5"
          className="flex flex-col justify-between space-y-5"
        >
          <div className="space-y-4">
            <div className="flex items-start gap-3 text-sm">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00F815]" />
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#9AA29E]">EMAIL</p>
                <a
                  href={`mailto:${portfolioData.socials.email}`}
                  className="break-all font-medium text-[#F8F8F8] transition-colors hover:text-[#00F815]"
                >
                  {portfolioData.socials.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#03E6F2]" />
              <div>
                <p className="font-mono text-xs text-[#9AA29E]">PHONE</p>
                <a
                  href={`tel:${portfolioData.socials.phone}`}
                  className="font-medium text-[#F8F8F8] transition-colors hover:text-[#03E6F2]"
                >
                  {portfolioData.socials.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00F815]" />
              <div>
                <p className="font-mono text-xs text-[#9AA29E]">LOCATION</p>
                <p className="font-medium text-[#F8F8F8]">
                  {portfolioData.profile.location}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-[#00F815]/15 pt-4 font-mono text-xs">
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#00F815]/50 bg-[#00F815]/10 px-3 py-2 font-semibold text-[#00F815] transition-all hover:bg-[#00F815]/20 hover:shadow-[0_0_12px_rgba(0,248,21,0.28)]"
            >
              <Code2 className="h-3.5 w-3.5" />
              GITHUB / SiddiquiMN
            </a>
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#03E6F2]/50 bg-[#03E6F2]/10 px-3 py-2 font-semibold text-[#03E6F2] transition-all hover:bg-[#03E6F2]/20 hover:shadow-[0_0_12px_rgba(3,230,242,0.28)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              LINKEDIN
            </a>
          </div>
        </HudCard>

        <HudCard
          label="SECURE_TRANSMISSION"
          wrapperClassName="md:col-span-7"
        >
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            {/* Honeypot anti-spam input */}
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
                <span className="text-[#B8C4BE]">YOUR_NAME *</span>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full border border-[#00F815]/30 bg-[#010302] px-3 py-2.5 text-[#F8F8F8] placeholder-[#9AA29E]/55 focus:border-[#00F815] focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-[#B8C4BE]">YOUR_EMAIL *</span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-[#00F815]/30 bg-[#010302] px-3 py-2.5 text-[#F8F8F8] placeholder-[#9AA29E]/55 focus:border-[#00F815] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-[#B8C4BE]">SUBJECT</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project Inquiry / Collaboration / Opportunity"
                className="w-full border border-[#00F815]/30 bg-[#010302] px-3 py-2.5 text-[#F8F8F8] placeholder-[#9AA29E]/55 focus:border-[#00F815] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-[#B8C4BE]">MESSAGE *</span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="w-full border border-[#00F815]/30 bg-[#010302] px-3 py-2.5 text-[#F8F8F8] placeholder-[#9AA29E]/55 focus:border-[#00F815] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] ${
                  feedback.type === "error"
                    ? "text-amber-400"
                    : feedback.type === "success"
                      ? "text-[#00F815]"
                      : "text-[#03E6F2]"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                ) : feedback.type === "error" ? (
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                )}
                {feedback.text}
              </span>

              <CyberButton
                type="submit"
                disabled={feedback.type === "sending"}
              >
                <Send className="h-3.5 w-3.5" />
                {feedback.type === "sending"
                  ? "Transmitting..."
                  : "Transmit Packet"}
              </CyberButton>
            </div>

            {draft ? (
              <div className="flex flex-wrap items-center gap-2.5 border-t border-[#00F815]/15 pt-3 text-[11px]">
                <a
                  href={draft.mailtoHref}
                  className="inline-flex items-center gap-1.5 border border-[#00F815]/50 bg-[#00F815]/10 px-3 py-1.5 font-semibold text-[#00F815] transition-colors hover:bg-[#00F815]/20"
                >
                  <Mail className="h-3.5 w-3.5" />
                  OPEN EMAIL APP
                </a>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-[#03E6F2]/50 bg-[#03E6F2]/10 px-3 py-1.5 font-semibold text-[#03E6F2] transition-colors hover:bg-[#03E6F2]/20"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      COPIED TO CLIPBOARD
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      COPY MESSAGE
                    </>
                  )}
                </button>
              </div>
            ) : null}
          </form>
        </HudCard>
      </div>
    </section>
  );
}
