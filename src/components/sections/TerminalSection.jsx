import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Terminal, 
  Sparkles, 
  CornerDownLeft, 
  Copy, 
  Check, 
  Play, 
  RotateCcw 
} from "lucide-react";
import { 
  personalInfo, 
  skillsData, 
  experienceData, 
  projectsData, 
  certificationsData,
  terminalCommands 
} from "../../data/portfolioData";
import { launchConfetti } from "../ui/ConfettiLauncher";

const quickCommands = [
  "prashant --bio",
  "prashant --skills",
  "prashant --projects",
  "prashant --experience",
  "prashant --certs",
  "npm run hire",
  "cat resume.json",
  "clear"
];

export default function TerminalSection({ onOpenResume }) {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState([
    {
      id: 1,
      type: "system",
      content: "Welcome to Prashant Kumar's Interactive Developer Console v2.5."
    },
    {
      id: 2,
      type: "system",
      content: "Type 'help' or click any command pill below to inspect system details."
    }
  ]);
  const [copied, setCopied] = useState(false);
  const terminalBodyRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll ONLY within the terminal body container, preventing page jumps
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    const newHistory = [...history, { id: Date.now(), type: "user", content: cmd }];

    if (trimmed === "clear" || trimmed === "cls") {
      setHistory([
        { id: Date.now() + 1, type: "system", content: "Terminal cleared. Ready for next command." }
      ]);
      setInputVal("");
      return;
    }

    if (trimmed === "help") {
      newHistory.push({
        id: Date.now() + 1,
        type: "output",
        content: terminalCommands.help
      });
    } else if (trimmed === "prashant --bio" || trimmed === "bio") {
      newHistory.push({
        id: Date.now() + 1,
        type: "output",
        content: `NAME: ${personalInfo.name}
ROLE: ${personalInfo.title}
STATUS: ${personalInfo.status}
LOCATION: ${personalInfo.location}
SUMMARY: ${personalInfo.tagline}`
      });
    } else if (trimmed === "prashant --skills" || trimmed === "skills") {
      const skillsOutput = skillsData.categories
        .map(
          (c) => `[${c.title.toUpperCase()}]: ${c.skills.map((s) => s.name).join(", ")}`
        )
        .join("\n");
      newHistory.push({ id: Date.now() + 1, type: "output", content: skillsOutput });
    } else if (trimmed === "prashant --projects" || trimmed === "projects") {
      const projOutput = projectsData
        .map(
          (p) => `★ ${p.title} (${p.date}) [${p.tag}]\n  • ${p.subtitle}\n  • Tech: ${p.tech.join(", ")}\n  • Live: ${p.liveUrl}`
        )
        .join("\n\n");
      newHistory.push({ id: Date.now() + 1, type: "output", content: projOutput });
    } else if (trimmed === "prashant --experience" || trimmed === "experience") {
      const exp = experienceData[0];
      const expOutput = `ROLE: ${exp.role} @ ${exp.company} (${exp.period})\nMETRICS: 99/100 Lighthouse Performance, 15+ pages deployed.\nHIGHLIGHTS:\n${exp.highlights.map((h) => ` • ${h}`).join("\n")}`;
      newHistory.push({ id: Date.now() + 1, type: "output", content: expOutput });
    } else if (trimmed === "prashant --certs" || trimmed === "certs") {
      const certOutput = certificationsData
        .map((c) => `✔ ${c.title} — ${c.issuer} (${c.date})`)
        .join("\n");
      newHistory.push({ id: Date.now() + 1, type: "output", content: certOutput });
    } else if (trimmed === "prashant --contact" || trimmed === "contact") {
      newHistory.push({ id: Date.now() + 1, type: "output", content: terminalCommands.contact });
    } else if (trimmed === "npm run hire" || trimmed === "hire") {
      launchConfetti();
      newHistory.push({
        id: Date.now() + 1,
        type: "output",
        content: `🎉 SUCCESS: Hire request initialized!
Contacting Prashant Kumar via priority socket:
• Email: pk1819544@gmail.com
• Phone/WhatsApp: +91-8264001306
Opening full resume modal...`
      });
      if (onOpenResume) setTimeout(() => onOpenResume(), 400);
    } else if (trimmed === "cat resume.json" || trimmed === "resume") {
      newHistory.push({
        id: Date.now() + 1,
        type: "output",
        content: JSON.stringify(
          {
            candidate: personalInfo.name,
            contact: { email: personalInfo.email, phone: personalInfo.phone },
            education: "B.Tech CSE @ Lovely Professional University (2023-Present)",
            topProjects: ["Bid Master (Real-time Auction)", "Career Compass (AI Platform)"],
            topCertifications: ["Oracle Cloud AI 2025", "Oracle Data Platform 2025", "Swayam Cloud"]
          },
          null,
          2
        )
      });
    } else {
      newHistory.push({
        id: Date.now() + 1,
        type: "error",
        content: `command not found: "${cmd}". Type "help" or click pills below for available commands.`
      });
    }

    setHistory(newHistory);
    setInputVal("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(inputVal);
  };

  const handleCopyHistory = () => {
    const text = history.map((h) => `${h.type === "user" ? "$ " : ""}${h.content}`).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="terminal" className="py-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>Interactive Developer Shell</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Live <span className="text-gradient-cyan">CLI Console</span>
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Interact with Prashant's live portfolio environment through terminal commands or instant action pills.
          </p>
        </div>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <span className="text-xs font-mono text-slate-500 mr-1 flex items-center gap-1">
            <Play className="w-3 h-3 text-rose-400" /> QUICK EXEC:
          </span>
          {quickCommands.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="px-3 py-1 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/60 hover:border-cyan-400/60 text-[11px] font-mono text-slate-300 hover:text-cyan-300 transition-all hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Window Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-white/10 bg-[#090d16]/95 backdrop-blur-2xl shadow-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
        >
          {/* Terminal Title Bar */}
          <div className="px-4 py-3 bg-[#060910] border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80 shadow-[0_0_8px_rgba(255,59,105,0.5)]" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <span className="text-slate-600">prashant@portfolio-node:</span>
                <span className="text-rose-400">~/profile</span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopyHistory}
                className="p-1.5 rounded-md hover:bg-white/[0.06] text-slate-400 hover:text-white transition-colors text-xs flex items-center gap-1 font-mono cursor-pointer"
                title="Copy Terminal Output"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="text-[10px] hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
              </button>
              <button
                type="button"
                onClick={() => executeCommand("clear")}
                className="p-1.5 rounded-md hover:bg-white/[0.06] text-slate-400 hover:text-rose-400 transition-colors text-xs flex items-center gap-1 font-mono cursor-pointer"
                title="Reset Terminal"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="text-[10px] hidden sm:inline">Clear</span>
              </button>
            </div>
          </div>

          {/* Terminal Output Area */}
          <div
            ref={terminalBodyRef}
            onClick={() => inputRef.current?.focus()}
            className="p-5 h-[360px] sm:h-[420px] overflow-y-auto font-mono text-xs sm:text-sm text-slate-300 space-y-3 cursor-text selection:bg-rose-500 selection:text-white scroll-smooth"
          >
            {history.map((item) => (
              <div key={item.id} className="leading-relaxed">
                {item.type === "system" && (
                  <div className="text-emerald-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{item.content}</span>
                  </div>
                )}
                {item.type === "user" && (
                  <div className="flex items-center gap-2 text-slate-100">
                    <span className="text-rose-500 font-bold">❯</span>
                    <span className="text-cyan-300 font-semibold">{item.content}</span>
                  </div>
                )}
                {item.type === "output" && (
                  <div className="text-slate-300 bg-white/[0.02] p-3 rounded-lg border border-white/[0.04] whitespace-pre-wrap">
                    {item.content}
                  </div>
                )}
                {item.type === "error" && (
                  <div className="text-rose-400 bg-rose-500/10 p-2.5 rounded-lg border border-rose-500/20">
                    {item.content}
                  </div>
                )}
              </div>
            ))}

            {/* Live Command Line Input */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-2">
              <span className="text-rose-500 font-bold">❯</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="type 'help', 'npm run hire', or 'prashant --projects'..."
                className="flex-1 bg-transparent border-none outline-none text-cyan-300 placeholder-slate-600 font-mono text-xs sm:text-sm focus:ring-0 p-0"
              />
              <button
                type="submit"
                aria-label="Send Command"
                className="p-1 rounded bg-white/5 hover:bg-white/10 text-slate-400 hover:text-cyan-300 cursor-pointer"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
