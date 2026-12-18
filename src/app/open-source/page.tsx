import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { contributions, githubUsername } from "@/lib/contributions";
import { ContributionList } from "./ContributionList";

export const metadata: Metadata = {
  title: "Open Source",
  description: "Rajvir Singh's open-source contributions, including pull requests to Wikimedia and Scribe.",
};

export default function OpenSourcePage() {
  return (
    <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 pb-32">
      <span className="block font-mono text-xs tracking-[0.3em] uppercase text-emerald-400/70 mb-4">
        ~/open-source
      </span>
      <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tighter text-gradient mb-6">
        Open Source
      </h1>
      <p className="text-lg text-foreground/60 leading-relaxed max-w-3xl mb-4">
        I contribute to open-source Android projects, working on the everyday details that make apps more reliable and easier to use.
        My recent work with Wikipedia Android, Wikimedia Commons, and Scribe Android covers date and time handling,
        backup compatibility, media sharing, keyboard interactions, and download recovery.
      </p>
      <a
        href={`https://github.com/${githubUsername}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-mono text-foreground/65 hover:text-foreground transition-colors mb-12"
        data-hover
        data-cursor="git log"
      >
        <FaGithub className="w-4 h-4" /> @{githubUsername} <ArrowUpRight className="w-3.5 h-3.5" />
      </a>

      <ContributionList contributions={contributions} />
    </div>
  );
}
