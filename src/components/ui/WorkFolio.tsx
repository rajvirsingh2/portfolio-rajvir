"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, GitPullRequest, GitMerge, GitPullRequestClosed } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { contributions, isExternalContribution } from "@/lib/contributions";

const buildProject = projects.find((project) => project.slug === "ascend");
const researchProject = projects.find((project) => project.slug === "deepfake-detection");
const external = contributions.filter(isExternalContribution);
const latestContribution = external[0];
const mergedCount = external.filter((pr) => pr.status === "merged").length;
const openCount = external.filter((pr) => pr.status === "open").length;

const tabs = [
  { id: "build", label: "Engineering", available: Boolean(buildProject) },
  { id: "research", label: "Research", available: Boolean(researchProject) },
  { id: "open-source", label: "Open source", available: true },
] as const;

const availableTabs = tabs.filter((tab) => tab.available);
type FolioTab = typeof tabs[number]["id"];

function ProjectLink({ project }: { project: Project }) {
  return <a href={`#project-${project.slug}`} className="folio-link group" data-hover>Explore project <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" /></a>;
}

function BuildPage({ project }: { project: Project }) {
  return (
    <>
      <p className="folio-meta">{project.period}</p>
      <h3 className="folio-title">{project.title}</h3>
      <p className="folio-description">{project.description}</p>
      <div className="folio-diagram" aria-label="Ascend architecture: Android client, Go API gateway, and Phi-3 LoRA engine">
        <div className="folio-diagram-node"><strong>Android</strong><span>Kotlin · Room</span></div>
        <ArrowRight className="folio-diagram-arrow" aria-hidden="true" />
        <div className="folio-diagram-node"><strong>Gateway</strong><span>Go API</span></div>
        <ArrowRight className="folio-diagram-arrow" aria-hidden="true" />
        <div className="folio-diagram-node"><strong>AI engine</strong><span>Phi-3 · LoRA</span></div>
      </div>
      <div className="folio-page-footer"><ProjectLink project={project} /></div>
    </>
  );
}

function ResearchPage({ project }: { project: Project }) {
  return (
    <>
      <p className="folio-meta">{project.period} · Thesis research</p>
      <h3 className="folio-title">{project.title}</h3>
      <p className="folio-description">Investigating how models can learn new deepfake patterns without forgetting previously learned ones.</p>
      <div className="folio-research-result">
        <span className="folio-result-number">98.9<span>%</span></span>
        <p>In-domain detection accuracy achieved with A-GEM.</p>
      </div>
      <div className="folio-page-footer"><ProjectLink project={project} /></div>
    </>
  );
}

function OpenSourcePage() {
  if (!latestContribution) {
    return (
      <>
        <p className="folio-meta">GitHub</p>
        <h3 className="folio-title">Contributing to open source</h3>
        <p className="folio-description">Explore my public pull request history.</p>
        <div className="folio-page-footer"><a href="#open-source" className="folio-link">See contributions <ArrowUpRight className="w-4 h-4" /></a></div>
      </>
    );
  }

  const status = {
    open: { label: "Open PR", icon: GitPullRequest },
    merged: { label: "Merged PR", icon: GitMerge },
    closed: { label: "Closed PR", icon: GitPullRequestClosed },
  }[latestContribution.status];
  const Icon = status.icon;

  return (
    <>
      <p className="folio-meta break-words">{latestContribution.repository} #{latestContribution.number}</p>
      <h3 className="folio-title folio-pr-title">{latestContribution.title}</h3>
      <a href={latestContribution.url} target="_blank" rel="noopener noreferrer" className="folio-pr-status" data-hover><Icon className="w-4 h-4" /> {status.label} <ArrowUpRight className="w-3.5 h-3.5" /></a>
      <dl className="folio-contribution-counts">
        <div><dt>Merged PRs</dt><dd>{mergedCount}</dd></div>
        <div><dt>Open PRs</dt><dd>{openCount}</dd></div>
      </dl>
      <div className="folio-page-footer"><a href="#open-source" className="folio-link" data-hover>See contributions <ArrowUpRight className="w-4 h-4" /></a></div>
    </>
  );
}

export function WorkFolio() {
  const [selected, setSelected] = useState<FolioTab>(availableTabs[0].id);

  return (
    <aside className="work-folio min-w-0" data-folio={selected} aria-labelledby="folio-heading">
      <h2 id="folio-heading" className="folio-heading">Work, up close.</h2>
      <div className="folio-tabs" role="group" aria-label="Select work highlight">
        {availableTabs.map((tab) => (
          <button key={tab.id} type="button" className="folio-tab" aria-pressed={selected === tab.id} aria-controls="folio-sheet" onClick={() => setSelected(tab.id)} data-hover>{tab.label}</button>
        ))}
      </div>
      <div id="folio-sheet" className="folio-sheet" aria-live="polite">
        <div key={selected} className="folio-sheet-page">
          {selected === "build" && buildProject && <BuildPage project={buildProject} />}
          {selected === "research" && researchProject && <ResearchPage project={researchProject} />}
          {selected === "open-source" && <OpenSourcePage />}
        </div>
      </div>
    </aside>
  );
}
