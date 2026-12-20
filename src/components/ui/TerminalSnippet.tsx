"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { scrollToSection, sectionIds } from "@/components/layout/ScrollNavigation";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export type TerminalLine = { text: string; type: "cmd" | "system" | "output" | "success" | "error" };

const defaultLines: TerminalLine[] = [
  { text: "$ ./rajvir --info", type: "cmd" },
  { text: "Rajvir Singh · Software engineer", type: "output" },
  { text: "IIIT Gwalior · B.Tech + M.Tech IT (2022–2027)", type: "output" },
  { text: "Go · Kotlin · Python · PyTorch", type: "output" },
  { text: "Research: continual learning for deepfake detection", type: "output" },
  { text: "Open source: Wikipedia, Commons, Scribe", type: "success" },
  { text: "Type 'help' for commands or 'rajvir' for the full story.", type: "system" },
];

function easterEgg(cmd: string): TerminalLine[] | null {
  if (cmd === "friends") {
    return [
      { text: "Friends list:", type: "output" },
      { text: " - harsh (type 'harsh' to visit his portfolio)", type: "output" },
      { text: " - raghav (type 'raghav' to visit his portfolio)", type: "output" },
      { text: " - anupam (type 'anupam' to visit his portfolio)", type: "output" },
      { text: " - purav (type 'purav' to visit his portfolio)", type: "output" },
    ];
  }
  if (cmd === "help") {
    return [
      { text: "Available: rajvir | about | projects | open-source | experience | contact | home", type: "output" },
      { text: "Also try: whoami, ls, sudo, coffee, rm -rf /, friends", type: "system" },
    ];
  }
  if (cmd === "rajvir" || cmd === "./rajvir") {
    return [
      { text: "> Compiling human... done in 0.42s", type: "system" },
      { text: "Name       : Rajvir Singh", type: "output" },
      { text: "Focus      : Android · Backend · ML research", type: "output" },
      { text: "Education  : IIIT Gwalior — Integrated B.Tech+M.Tech IT (2022—2027)", type: "output" },
      { text: "Stack      : Kotlin · Go · Python · PyTorch · LangGraph · FAISS", type: "output" },
      { text: "Achievement: Goldman Sachs India Hackathon — All India Rank 72", type: "success" },
      { text: "Achievement: Amazon ML Summer School '25 and '26 — top 3,000 of 100,000+", type: "success" },
      { text: "Research   : System E — 13-feature local gate for adaptive RAG verification", type: "output" },
      { text: "             1.04 ms CPU inference; zero LLM tokens; OOF ROC-AUC 0.7152", type: "output" },
      { text: "Results    : HotpotQA balanced preset — 39.9% fewer tokens, 55.2% lower latency", type: "success" },
      { text: "             vs. full Agentic RAG, with no significant quality difference", type: "output" },
      { text: "Validation : 50-answer human audit; 200-query held-out evaluation", type: "output" },
      { text: "Research   : Deepfake detection — 190,335 images; A-GEM 88.81% test accuracy", type: "output" },
      { text: "Projects   : Ascend (Go · PostgreSQL · Redis Streams · QLoRA Phi-3)", type: "output" },
      { text: "Projects   : Kotlin CLI — 8 modules, published on Docker Hub", type: "output" },
      { text: "Open Source: Wikipedia Android, Wikimedia Commons, Scribe Android. Type 'open-source' to explore pull requests.", type: "output" },
      { text: "Leadership : Led a 4-person team to ship Twaran-25", type: "output" },
      { text: "Outside work: Volunteer educator at a community NGO", type: "output" },
      { text: "Status     : Open to internships & freelance — type 'contact'", type: "success" },
    ];
  }
  if (cmd === "ls") {
    return [{ text: "about/  projects/  open-source/  experience/  contact/  secrets/ [ACCESS DENIED]", type: "output" }];
  }
  if (cmd === "whoami") {
    return [{ text: "guest — but Rajvir would love an upgrade. Try 'contact'.", type: "output" }];
  }
  if (cmd.startsWith("sudo")) {
    return [{ text: "Permission denied: this incident will be reported to Rajvir.", type: "error" }];
  }
  if (cmd.includes("rm -rf")) {
    return [
      { text: "Blocked by self-preservation protocol.", type: "error" },
      { text: "> Portfolio chooses to live.", type: "system" },
    ];
  }
  if (cmd === "coffee" || cmd === "brew") {
    return [{ text: "Error 418: I'm a teapot. Coffee module ships in v2.", type: "error" }];
  }
  if (cmd === "hi" || cmd === "hello" || cmd === "hey") {
    return [{ text: "Hello human. Beep boop. Try 'contact' to reach my creator.", type: "success" }];
  }
  if (cmd === "vim" || cmd === "vi") {
    return [{ text: "Entering vim... good luck exiting. (:q! works here, promise)", type: "output" }];
  }
  if (cmd === ":q!" || cmd === ":wq") {
    return [{ text: "You escaped vim. Achievement unlocked.", type: "success" }];
  }
  return null;
}

export function TerminalSnippet({ lines = defaultLines, className = "" }: { lines?: TerminalLine[]; className?: string }) {
  const [visibleLines, setVisibleLines] = useState(() => Math.min(3, lines.length));
  const [history, setHistory] = useState<TerminalLine[]>([]);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const shownLineCount = reduceMotion ? lines.length : visibleLines;
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setVisibleLines((v) => {
        if (v < lines.length) return v + 1;
        clearInterval(timer);
        return v;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [lines, reduceMotion]);

  useEffect(() => () => {
    if (navigationTimer.current) clearTimeout(navigationTimer.current);
  }, []);

  // Auto-scroll logic inside the container
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [shownLineCount, history]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const cmd = inputValue.trim().toLowerCase();
      if (!cmd) return;

      const newHistory: TerminalLine[] = [...history, { text: `$ ${inputValue}`, type: "cmd" }];
      
      if (cmd === "harsh") {
        newHistory.push({ text: `> Opening Harsh's portfolio...`, type: "system" });
        setHistory(newHistory);
        setInputValue("");
        window.location.href = "https://portfolio-teal-omega-30.vercel.app/";
        return;
      }

      if (cmd === "raghav") {
        newHistory.push({ text: `> Opening Raghav's portfolio...`, type: "system" });
        setHistory(newHistory);
        setInputValue("");
        window.location.href = "https://personal-portfolio-px2f1wgx2-raghavbagdi87-7337s-projects.vercel.app/";
        return;
      }

      if (cmd === "anupam") {
        newHistory.push({ text: `> Opening Anupam's portfolio...`, type: "system" });
        setHistory(newHistory);
        setInputValue("");
        window.location.href = "https://personal-portfolio-three-mu-20.vercel.app/";
        return;
      }

      if (cmd === "purav") {
        newHistory.push({ text: `> Opening Purav's portfolio...`, type: "system" });
        setHistory(newHistory);
        setInputValue("");
        window.location.href = "https://purav-portfolio-ten.vercel.app/";
        return;
      }

      const section = sectionIds.find((id) => id === cmd);
      if (section) {
        newHistory.push({ text: `> Scrolling to #${section}...`, type: "system" });
        setHistory(newHistory);
        setInputValue("");
        if (navigationTimer.current) clearTimeout(navigationTimer.current);
        navigationTimer.current = setTimeout(() => {
          scrollToSection(section);
        }, 500);
      } else {
        const egg = easterEgg(cmd);
        if (egg) {
          newHistory.push(...egg);
        } else {
          newHistory.push({
            text: `Error: Command '${cmd}' not found. Type something real buddy! Try 'help'.`,
            type: "error",
          });
        }
        setHistory(newHistory);
        setInputValue("");
      }
    }
  };

  const isInitialDone = shownLineCount >= lines.length;
  const displayLines = [...lines.slice(0, shownLineCount), ...history];

  return (
    <div
      className={`w-full max-w-2xl mx-auto text-left ${className}`}
    >
      <div
        className="terminal-window rounded-xl overflow-hidden bg-[#0d1117] border border-white/10 transition-colors duration-300"
        onClick={() => isInitialDone && inputRef.current?.focus()}
      >
        {/* Terminal Header */}
        <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-white/5 cursor-default">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="ml-4 text-xs font-mono text-white/40">guest@rajvir-portfolio:~</div>
        </div>
        
        {/* Terminal Body */}
        <div 
          ref={containerRef}
          className="p-4 sm:p-5 font-mono text-[13px] sm:text-sm leading-relaxed overflow-y-auto h-[300px]"
        >
          {displayLines.map((line, i) => (
            <motion.div
              key={i}
              initial={reduceMotion ? false : { opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className={`
                ${line.type === "cmd" ? "text-blue-400" : ""}
                ${line.type === "system" ? "text-white/40 italic" : ""}
                ${line.type === "output" ? "text-emerald-400/90" : ""}
                ${line.type === "success" ? "text-emerald-500 font-bold" : ""}
                ${line.type === "error" ? "text-red-400" : ""}
                mb-1
              `}
            >
              {line.text}
            </motion.div>
          ))}

          {/* Active Input Line */}
          {isInitialDone && (
            <div className="flex items-center text-blue-400 mt-1">
              <span className="mr-2">$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent outline-none text-white font-mono caret-white/60 placeholder-white/20"
                spellCheck={false}
                aria-label="Terminal command"
                placeholder="Type help"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
