import snapshot from "./contributions.json";

export const githubUsername = "rajvirsingh2";

export type PullRequestStatus = "open" | "merged" | "closed";

export interface Contribution {
  repository: string;
  number: number;
  title: string;
  url: string;
  status: PullRequestStatus;
  openedAt: string;
  closedAt: string | null;
  mergedAt: string | null;
}

export const contributions = snapshot as Contribution[];

export function isExternalContribution(pr: Contribution) {
  return pr.repository.split("/")[0].toLowerCase() !== githubUsername;
}
