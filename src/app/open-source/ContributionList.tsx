"use client";

import { useState } from "react";
import { ArrowUpRight, GitMerge, GitPullRequest, GitPullRequestClosed } from "lucide-react";
import { type Contribution, type PullRequestStatus, isExternalContribution } from "@/lib/contributions";

const statusDetails = {
  open: { label: "Open", icon: GitPullRequest, color: "text-emerald-400", surface: "bg-emerald-500/10 border-emerald-500/20" },
  merged: { label: "Merged", icon: GitMerge, color: "text-violet-400", surface: "bg-violet-500/10 border-violet-500/20" },
  closed: { label: "Closed", icon: GitPullRequestClosed, color: "text-red-400", surface: "bg-red-500/10 border-red-500/20" },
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
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="font-display text-2xl font-bold tracking-tight">Pull Requests</h2>
        <div className="flex flex-wrap gap-1 p-1 rounded-xl border border-foreground/10 bg-foreground/[0.03]" role="group" aria-label="Repository scope">
          {[false, true].map((personal) => (
            <button
              key={String(personal)}
              type="button"
              aria-pressed={includePersonal === personal}
              onClick={() => { setIncludePersonal(personal); setStatus("all"); }}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${includePersonal === personal ? "bg-foreground/10 text-foreground" : "text-foreground/55 hover:text-foreground"}`}
            >
              {personal ? "All public repos" : "Open source"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5" role="group" aria-label="Filter by pull request status">
        {(["all", ...statuses] as const).map((value) => {
          const details = value === "all" ? null : statusDetails[value];
          const Icon = details?.icon ?? GitPullRequest;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={status === value}
              onClick={() => setStatus(value)}
              className={`text-left rounded-xl card-surface p-4 sm:p-5 transition-all cursor-pointer ${status === value ? "!border-emerald-500/50 ring-1 ring-emerald-500/20" : "hover:!border-foreground/20"}`}
              data-hover
            >
              <span className="flex items-center gap-2 text-xs font-mono text-foreground/65 mb-3">
                <Icon className={`w-4 h-4 ${details?.color ?? "text-foreground/55"}`} />
                {details?.label ?? "All PRs"}
              </span>
              <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">{counts[value]}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs font-mono text-foreground/55">
        <p aria-live="polite">{visible.length} of {scoped.length} PRs across {repositoryCount} {repositoryCount === 1 ? "repository" : "repositories"}</p>
        <span>Synced weekly from GitHub</span>
      </div>

      <ul className="rounded-2xl card-surface overflow-hidden divide-y divide-foreground/[0.08]">
        {visible.map((pr) => {
          const details = statusDetails[pr.status];
          const Icon = details.icon;
          const date = pr.mergedAt ?? pr.closedAt ?? pr.openedAt;
          const dateLabel = pr.status === "open" ? "Opened" : details.label;

          return (
            <li key={pr.url}>
              <a
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block px-4 sm:px-6 py-5 hover:bg-foreground/[0.035] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500/70 transition-colors"
                data-hover
                data-cursor={`gh pr view ${pr.number}`}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-2">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md border text-xs font-medium text-foreground/80 ${details.surface}`}>
                    <Icon className={`w-3.5 h-3.5 ${details.color}`} /> {details.label}
                  </span>
                  <span className="font-mono text-xs text-foreground/55 break-all">{pr.repository} #{pr.number}</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-medium text-foreground/90 group-hover:text-foreground leading-snug break-words">{pr.title}</h3>
                    <p className="text-xs text-foreground/50 mt-2">{dateLabel} <time dateTime={date}>{dateFormat.format(new Date(date))}</time></p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 mt-1 shrink-0 text-foreground/40 group-hover:text-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </div>
              </a>
            </li>
          );
        })}
        {visible.length === 0 && (
          <li className="p-8 text-center text-sm text-foreground/60">No pull requests match this filter.</li>
        )}
      </ul>
    </section>
  );
}
