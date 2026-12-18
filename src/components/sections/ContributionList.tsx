"use client";

import { useState } from "react";
import { ArrowUpRight, GitMerge, GitPullRequest, GitPullRequestClosed } from "lucide-react";
import { type Contribution, type PullRequestStatus, isExternalContribution } from "@/lib/contributions";

const statusDetails = {
  open: { label: "Open", icon: GitPullRequest, color: "text-emerald-800 dark:text-emerald-300" },
  merged: { label: "Merged", icon: GitMerge, color: "text-blue-ink" },
  closed: { label: "Closed", icon: GitPullRequestClosed, color: "text-accent" },
};

const dateFormat = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const statuses = ["open", "merged", "closed"] as const;

export function ContributionList({ contributions }: { contributions: Contribution[] }) {
  const [includePersonal, setIncludePersonal] = useState(false);
  const [status, setStatus] = useState<PullRequestStatus | "all">("all");
  const scoped = includePersonal ? contributions : contributions.filter(isExternalContribution);
  const visible = status === "all" ? scoped : scoped.filter((pr) => pr.status === status);
  const repositoryCount = new Set(scoped.map((pr) => pr.repository)).size;
  const counts = {
    all: scoped.length,
    open: scoped.filter((pr) => pr.status === "open").length,
    merged: scoped.filter((pr) => pr.status === "merged").length,
    closed: scoped.filter((pr) => pr.status === "closed").length,
  };

  return (
    <section aria-label="Pull request history">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-5">
        <h3 className="font-display text-xl font-semibold">Pull requests</h3>
        <div className="flex border border-foreground/25 divide-x divide-foreground/25" role="group" aria-label="Repository scope">
          {[false, true].map((personal) => (
            <button key={String(personal)} type="button" aria-pressed={includePersonal === personal} onClick={() => { setIncludePersonal(personal); setStatus("all"); }} className={`px-3 py-2 text-xs sm:text-sm cursor-pointer transition-colors ${includePersonal === personal ? "bg-foreground text-background" : "text-foreground/75 hover:text-foreground"}`}>
              {personal ? "All public repos" : "Open source"}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-stretch gap-2 sm:gap-4 border-y border-foreground/20 mb-4" role="group" aria-label="Filter by pull request status">
        {(["all", ...statuses] as const).map((value) => (
          <button key={value} type="button" aria-pressed={status === value} onClick={() => setStatus(value)} className={`flex items-center gap-2 py-3 px-2 sm:px-3 text-sm cursor-pointer border-b-2 transition-colors ${status === value ? "border-accent text-accent font-semibold" : "border-transparent text-foreground/75 hover:text-foreground"}`}>
            {value === "all" ? "All" : statusDetails[value].label}<span className="font-mono text-xs tabular-nums">{counts[value]}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center flex-wrap justify-between gap-2 text-xs sm:text-sm text-foreground/65 mb-4">
        <p aria-live="polite">{visible.length} of {scoped.length} PRs across {repositoryCount} {repositoryCount === 1 ? "repository" : "repositories"}</p>
        <span>Updated weekly from GitHub</span>
      </div>
      <ul className="border-y border-foreground/20 divide-y divide-foreground/20">
        {visible.map((pr) => {
          const details = statusDetails[pr.status];
          const Icon = details.icon;
          const date = pr.mergedAt ?? pr.closedAt ?? pr.openedAt;
          const dateLabel = pr.status === "open" ? "Opened" : details.label;
          return (
            <li key={pr.url}>
              <a href={pr.url} target="_blank" rel="noopener noreferrer" data-hover className="group grid sm:grid-cols-[1fr_8rem] gap-2 sm:gap-6 py-4 sm:py-5 px-1 hover:bg-foreground/[.035] transition-colors">
                <div className="min-w-0">
                  <div className="flex flex-wrap gap-2 items-center mb-2 text-xs text-foreground/65">
                    <span className={`inline-flex items-center gap-1.5 font-semibold ${details.color}`}><Icon className="w-4 h-4" /> {details.label}</span>
                    <span aria-hidden="true">·</span>
                    <span className="break-all">{pr.repository} #{pr.number}</span>
                  </div>
                  <h4 className="font-medium text-base leading-snug group-hover:text-accent transition-colors">{pr.title}</h4>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1 text-xs text-foreground/65">
                  <span>{dateLabel} <time dateTime={date}>{dateFormat.format(new Date(date))}</time></span>
                  <ArrowUpRight className="w-4 h-4 text-foreground/75 group-hover:text-accent" aria-hidden="true" />
                </div>
              </a>
            </li>
          );
        })}
        {visible.length === 0 && <li className="py-8 text-sm text-foreground/70">No pull requests match this filter.</li>}
      </ul>
    </section>
  );
}
