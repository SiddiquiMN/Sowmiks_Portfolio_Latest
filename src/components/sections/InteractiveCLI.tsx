"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";

interface ActiveOutput {
  command: string;
  lines: string[];
  twoColumns?: boolean;
  isError?: boolean;
}

const QUICK_COMMANDS = [
  "whoami",
  "education",
  "experience",
  "ls projects",
  "skills",
  "publications",
  "contact",
  "clear",
] as const;

function buildOutput(raw: string): ActiveOutput | null {
  const cmd = raw.trim().toLowerCase();
  if (!cmd || cmd === "clear") return null;

  if (cmd === "help") {
    return {
      command: cmd,
      lines: [
        "Available commands: whoami, education, experience, ls projects, skills, publications, contact, clear",
        "Tip: Use Up/Down arrow keys to recall previously typed commands.",
      ],
    };
  }

  if (cmd === "whoami") {
    return {
      command: cmd,
      lines: [
        `${portfolioData.profile.name} (${portfolioData.profile.handle})`,
        `${portfolioData.profile.role} — ${portfolioData.profile.educationHistory[0].institution}`,
      ],
    };
  }

  if (cmd === "education") {
    return {
      command: cmd,
      lines: portfolioData.profile.educationHistory.map(
        (edu) =>
          `${edu.shortTitle} · ${edu.institution} (${edu.period}) — ${edu.result}`
      ),
    };
  }

  if (cmd === "experience") {
    return {
      command: cmd,
      lines: portfolioData.experience.map(
        (exp) => `${exp.role} @ ${exp.company} (${exp.period})`
      ),
    };
  }

  if (cmd === "ls projects") {
    return {
      command: cmd,
      twoColumns: true,
      lines: portfolioData.projects.map(
        (p, idx) =>
          `${String(idx + 1).padStart(2, "0")}. ${p.title} [${p.category}]`
      ),
    };
  }

  if (cmd === "skills") {
    return {
      command: cmd,
      lines: portfolioData.skills.map(
        (s) => `${s.code} // ${s.title}: ${s.items.join(", ")}`
      ),
    };
  }

  if (cmd === "publications") {
    return {
      command: cmd,
      lines: portfolioData.publications.map(
        (pub, idx) => `${idx + 1}. ${pub.title} (${pub.publisher}, ${pub.date})`
      ),
    };
  }

  if (cmd === "contact") {
    return {
      command: cmd,
      lines: [
        `Email: ${portfolioData.socials.email}`,
        `Phone: ${portfolioData.socials.phone}`,
        `GitHub: ${portfolioData.socials.github}`,
      ],
    };
  }

  return {
    command: cmd,
    isError: true,
    lines: [`Command not found: "${cmd}". Type "help" for valid commands.`],
  };
}

export function InteractiveCLI() {
  const [input, setInput] = useState("");
  const [active, setActive] = useState<ActiveOutput | null>(() =>
    buildOutput("whoami")
  );
  const [cmdHistory, setCmdHistory] = useState<string[]>(["whoami"]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setCmdHistory((prev) =>
      prev[prev.length - 1] === trimmed ? prev : [...prev, trimmed]
    );
    setHistoryCursor(-1);
    setActive(buildOutput(trimmed));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (cmdHistory.length === 0) return;

    if (e.key === "ArrowUp") {
      e.preventDefault();
      const nextCursor =
        historyCursor === -1
          ? cmdHistory.length - 1
          : Math.max(0, historyCursor - 1);
      setHistoryCursor(nextCursor);
      setInput(cmdHistory[nextCursor]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyCursor === -1) return;
      if (historyCursor >= cmdHistory.length - 1) {
        setHistoryCursor(-1);
        setInput("");
      } else {
        const nextCursor = historyCursor + 1;
        setHistoryCursor(nextCursor);
        setInput(cmdHistory[nextCursor]);
      }
    }
  };

  return (
    <HudCard label="Interactive Terminal" className="p-4 font-mono text-sm sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-slate-400">
        <span className="flex items-center gap-2 text-xs font-semibold tracking-wide text-cyan-300 uppercase">
          <Terminal className="h-4 w-4" />
          Quick Shell
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_COMMANDS.map((cmd) => {
            const isActive = active?.command === cmd;
            return (
              <span
                key={cmd}
                className={`select-none rounded-xs border px-2 py-0.5 text-xs transition-colors ${
                  isActive
                    ? "border-emerald-400/70 bg-emerald-500/15 font-semibold text-emerald-300"
                    : "border-slate-700/80 bg-[#060B0F] text-slate-300"
                }`}
              >
                {cmd}
              </span>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {active ? (
          <motion.div
            key={active.command}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="mb-3 space-y-2 break-words"
          >
            <p className="text-sm text-emerald-300">
              <span className="text-cyan-300">
                {portfolioData.profile.handle}
              </span>
              :~$ {active.command}
            </p>
            <div
              className={
                active.twoColumns
                  ? "grid gap-x-6 gap-y-1.5 pl-3 text-sm sm:grid-cols-2"
                  : "space-y-1.5 pl-3 text-sm"
              }
            >
              {active.lines.map((line, lineIdx) => (
                <p
                  key={lineIdx}
                  className={
                    active.isError ? "text-amber-400" : "text-slate-200"
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </motion.div>
        ) : (
          <p className="mb-3 pl-1 text-sm text-slate-400">
            Terminal cleared. Type a command below or &quot;help&quot;.
          </p>
        )}
      </AnimatePresence>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-800 pt-3"
      >
        <span className="text-emerald-400">&gt;</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command (e.g. help, skills, ls projects)..."
          className="min-w-0 w-full bg-transparent text-sm text-slate-100 placeholder-slate-400 focus:outline-none"
          aria-label="Terminal command input"
        />
      </form>
    </HudCard>
  );
}
