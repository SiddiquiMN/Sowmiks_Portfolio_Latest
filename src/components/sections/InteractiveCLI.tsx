"use client";

import { useState, type FormEvent } from "react";
import { Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { HudCard } from "@/components/ui/HudCard";

interface CliEntry {
  command: string;
  output: string[];
}

export function InteractiveCLI() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CliEntry[]>([
    {
      command: "whoami",
      output: [
        `${portfolioData.profile.name} (${portfolioData.profile.handle})`,
        `${portfolioData.profile.role} @ EndowTech`,
      ],
    },
  ]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    let output: string[] = [];
    if (cmd === "help") {
      output = [
        "Commands: help, whoami, education, experience, ls projects, skills, publications, contact, clear",
      ];
    } else if (cmd === "whoami") {
      output = [
        `${portfolioData.profile.name} (${portfolioData.profile.handle})`,
        `${portfolioData.profile.role} — ${portfolioData.profile.educationHistory[0].institution}`,
      ];
    } else if (cmd === "education") {
      output = portfolioData.profile.educationHistory.map(
        (edu) =>
          `${edu.shortTitle} · ${edu.institution} (${edu.period}) — ${edu.result}`
      );
    } else if (cmd === "experience") {
      output = portfolioData.experience.map(
        (exp) => `${exp.role} @ ${exp.company} (${exp.period})`
      );
    } else if (cmd === "ls projects") {
      output = portfolioData.projects.map(
        (p, idx) =>
          `${String(idx + 1).padStart(2, "0")}. ${p.title} [${p.category}]`
      );
    } else if (cmd === "skills") {
      output = portfolioData.skills.map(
        (s) => `${s.code} // ${s.title}: ${s.items.join(", ")}`
      );
    } else if (cmd === "publications") {
      output = portfolioData.publications.map(
        (pub, idx) => `${idx + 1}. ${pub.title} (${pub.publisher}, ${pub.date})`
      );
    } else if (cmd === "contact") {
      output = [
        `Email: ${portfolioData.socials.email}`,
        `Phone: ${portfolioData.socials.phone}`,
        `GitHub: ${portfolioData.socials.github}`,
      ];
    } else {
      output = [`Command not found: "${cmd}". Type "help" for valid commands.`];
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <HudCard label="INTERACTIVE_SHELL" className="p-4 font-mono text-xs">
      <div className="mb-3 flex items-center justify-between border-b border-[#00F815]/15 pb-2 text-[#9AA29E]">
        <span className="flex items-center gap-2 text-[#00F815]">
          <Terminal className="h-3.5 w-3.5" />
          SYSTEM_CLI
        </span>
        <span className="text-[11px] text-[#03E6F2]">
          type &quot;help&quot; or &quot;education&quot;
        </span>
      </div>

      <div className="mb-3 max-h-40 space-y-2 overflow-y-auto pr-1">
        {history.map((entry, idx) => (
          <div key={`${entry.command}-${idx}`} className="space-y-1">
            <p className="text-[#00F815]">
              <span className="text-[#03E6F2]">{portfolioData.profile.handle}</span>
              :~$ {entry.command}
            </p>
            {entry.output.map((line, lineIdx) => (
              <p key={lineIdx} className="pl-3 text-[#9AA29E]">
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#00F815]/15 pt-2"
      >
        <span className="text-[#00F815]">&gt;</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="help | education | experience | ls projects | skills | contact"
          className="w-full bg-transparent text-[#F8F8F8] placeholder-[#9AA29E]/60 focus:outline-none"
          aria-label="Terminal command input"
        />
      </form>
    </HudCard>
  );
}
