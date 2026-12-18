import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { contributions, githubUsername } from "@/lib/contributions";
import { ContributionList } from "./ContributionList";

export default function OpenSourceSection() {
  return (
    <div className="editorial-container">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-14 items-end mb-10">
        <div>
          <h2 className="chapter-heading mb-5">Open <em className="text-accent">source.</em></h2>
          <a href={`https://github.com/${githubUsername}`} target="_blank" rel="noopener noreferrer" className="editorial-link" data-hover><FaGithub className="w-4 h-4" /> @{githubUsername} <ArrowUpRight className="w-4 h-4" /></a>
        </div>
        <p className="text-base sm:text-lg leading-relaxed text-foreground/75 max-w-xl">
          I contribute fixes to Wikipedia Android, Wikimedia Commons and Scribe Android. My work includes date and time handling, backup compatibility, media sharing, keyboard interactions and download recovery.
        </p>
      </div>
      <ContributionList contributions={contributions} />
    </div>
  );
}
