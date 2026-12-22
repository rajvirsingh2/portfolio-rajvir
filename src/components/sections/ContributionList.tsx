"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitMerge, GitPullRequest, GitPullRequestClosed } from "lucide-react";
import { type Contribution, type PullRequestStatus, isExternalContribution } from "@/lib/contributions";

const statusDetails = {
  open: { label: "Open", icon: GitPullRequest, color: "text-emerald-800 dark:text-emerald-300" },
  merged: { label: "Merged", icon: GitMerge, color: "text-blue-ink" },
  closed: { label: "Closed", icon: GitPullRequestClosed, color: "text-accent" },
};

const dateFormat = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const statuses = ["open", "merged", "closed"] as const;
const pageSize = 8;

export function ContributionList({ contributions }: { contributions: Contribution[] }) {
  const [includePersonal, setIncludePersonal] = useState(false);
  const [status, setStatus] = useState<PullRequestStatus | "all">("all");
  const [page, setPage] = useState(0);
  const scoped = includePersonal ? contributions : contributions.filter(isExternalContribution);
  const visible = status === "all" ? scoped : scoped.filter((pr) => pr.status === status);
  const pageCount = Math.ceil(visible.length / pageSize);
  const pageItems = visible.slice(page * pageSize, (page + 1) * pageSize);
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
            <button key={String(personal)} type="button" aria-pressed={includePersonal === personal} onClick={() => { setIncludePersonal(personal); setStatus("all"); setPage(0); }} className={`px-3 py-2 text-xs sm:text-sm cursor-pointer transition-colors ${includePersonal === personal ? "bg-foreground text-background" : "text-foreground/75 hover:text-foreground"}`}>
              {personal ? "All public repos" : "Open source"}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-stretch gap-2 sm:gap-4 border-y border-foreground/20 mb-4" role="group" aria-label="Filter by pull request status">
        {(["all", ...statuses] as const).map((value) => (
          <button key={value} type="button" aria-pressed={status === value} onClick={() => { setStatus(value); setPage(0); }} className={`flex items-center gap-2 py-3 px-2 sm:px-3 text-sm cursor-pointer border-b-2 transition-colors ${status === value ? "border-accent text-accent font-semibold" : "border-transparent text-foreground/75 hover:text-foreground"}`}>
            {value === "all" ? "All" : statusDetails[value].label}<span className="font-mono text-xs tabular-nums">{counts[value]}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center flex-wrap justify-between gap-2 text-xs sm:text-sm text-foreground/65 mb-4">
        <p aria-live="polite">{visible.length} of {scoped.length} PRs across {repositoryCount} {repositoryCount === 1 ? "repository" : "repositories"}</p>
        <span>Updated weekly from GitHub</span>
      </div>
      <ul id="contribution-page" aria-live="polite" aria-atomic="true" className="border-y border-foreground/20 divide-y divide-foreground/20">
        {pageItems.map((pr) => {
          const details = statusDetails[pr.status];
          const Icon = details.icon;
          const date = pr.mergedAt ?? pr.closedAt ?? pr.openedAt;
          const dateLabel = pr.status === "open" ? "Opened" : details.label;
          return (
            <li key={pr.url}>
              <a href={pr.url} target="_blank" rel="noopener noreferrer" data-hover className="group grid gap-2 px-1 py-4 transition-colors hover:bg-foreground/[.035] sm:grid-cols-[1fr_8rem] sm:gap-6 sm:py-5">
                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-foreground/65">
                    <span className={`inline-flex items-center gap-1.5 font-semibold ${details.color}`}><Icon className="h-4 w-4" /> {details.label}</span>
                    <span aria-hidden="true">·</span>
                    <span className="break-all">{pr.repository} #{pr.number}</span>
                  </div>
                  <h4 className="text-base font-medium leading-snug transition-colors group-hover:text-accent">{pr.title}</h4>
                </div>
                <div className="flex items-center gap-2 text-xs text-foreground/65 sm:flex-col sm:items-end sm:gap-1">
                  <span>{dateLabel} <time dateTime={date}>{dateFormat.format(new Date(date))}</time></span>
                  <ArrowUpRight className="h-4 w-4 text-foreground/75 group-hover:text-accent" aria-hidden="true" />
                </div>
              </a>
            </li>
          );
        })}
        {visible.length === 0 && <li className="py-8 text-sm text-foreground/70">No pull requests match this filter.</li>}
      </ul>
      {pageCount > 1 && (
        <nav className="mt-4 flex items-center justify-end gap-3" aria-label="Pull request pages">
          <span className="mr-auto text-xs font-mono tabular-nums text-foreground/65" aria-live="polite">
            {page * pageSize + 1}–{Math.min((page + 1) * pageSize, visible.length)} of {visible.length}
          </span>
          <button type="button" aria-label="Previous pull request page" aria-controls="contribution-page" disabled={page === 0} onClick={() => setPage((current) => Math.max(0, current - 1))} className="grid h-11 w-11 place-items-center border border-foreground/25 transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next pull request page" aria-controls="contribution-page" disabled={page >= pageCount - 1} onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))} className="grid h-11 w-11 place-items-center border border-foreground/25 transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </section>
  );
}
