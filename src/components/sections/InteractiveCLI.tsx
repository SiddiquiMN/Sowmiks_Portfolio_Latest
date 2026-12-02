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
    <HudCard label="INTERACTIVE_SHELL" className="p-4 font-mono text-xs">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#00F815]/15 pb-2.5 text-[#9AA29E]">
        <span className="flex items-center gap-2 text-[#00F815]">
          <Terminal className="h-3.5 w-3.5" />
          SYSTEM_CLI
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_COMMANDS.map((cmd) => {
            const isActive = active?.command === cmd;
            return (
              <span
                key={cmd}
                className={`select-none border px-2 py-0.5 text-[10px] transition-colors ${
                  isActive
                    ? "border-[#00F815] bg-[#00F815]/18 font-semibold text-[#00F815] shadow-[0_0_8px_rgba(0,248,21,0.25)]"
                    : "border-[#00F815]/20 bg-[#010302] text-[#9AA29E]/80"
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
            className="mb-3 space-y-1.5 break-words"
          >
            <p className="text-[#00F815]">
              <span className="text-[#03E6F2]">
                {portfolioData.profile.handle}
              </span>
              :~$ {active.command}
            </p>
            <div
              className={
                active.twoColumns
                  ? "grid gap-x-6 gap-y-1 pl-3 sm:grid-cols-2"
                  : "space-y-1 pl-3"
              }
            >
              {active.lines.map((line, lineIdx) => (
                <p
                  key={lineIdx}
                  className={
                    active.isError ? "text-amber-400" : "text-[#B8C4BE]"
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </motion.div>
        ) : (
          <p className="mb-3 pl-1 text-[#9AA29E]/75">
            Terminal cleared. Type a command below or &quot;help&quot;.
          </p>
        )}
      </AnimatePresence>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#00F815]/15 pt-2.5"
      >
        <span className="text-[#00F815]">&gt;</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command (e.g. help, skills, ls projects)..."
          className="min-w-0 w-full bg-transparent text-[#F8F8F8] placeholder-[#9AA29E]/60 focus:outline-none"
          aria-label="Terminal command input"
        />
      </form>
    </HudCard>
  );
}
