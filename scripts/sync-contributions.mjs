import { readFile, writeFile } from "node:fs/promises";

const username = "rajvirsingh2";
const snapshotPath = new URL("../src/lib/contributions.json", import.meta.url);
const pageSize = 100;

async function fetchPage(page) {
  const url = new URL("https://api.github.com/search/issues");
  url.search = new URLSearchParams({
    q: `is:pr is:public author:${username}`,
    sort: "created",
    order: "desc",
    per_page: String(pageSize),
    page: String(page),
  });

  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "rajvir-portfolio-contributions",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    signal: AbortSignal.timeout(30_000),
  });

  if (!response.ok) {
    throw new Error(`GitHub search failed: ${response.status} ${response.statusText}`);
  }

  const result = await response.json();
  if (result.incomplete_results || !Array.isArray(result.items)) {
    throw new Error("GitHub returned incomplete pull request results.");
  }
  return result;
}

function toContribution(item) {
  const mergedAt = item.pull_request.merged_at ?? null;
  return {
    repository: item.repository_url.split("/").slice(-2).join("/"),
    number: item.number,
    title: item.title,
    url: item.html_url,
    status: mergedAt ? "merged" : item.state,
    openedAt: item.created_at,
    closedAt: item.closed_at,
    mergedAt,
  };
}

async function fetchContributions() {
  const first = await fetchPage(1);
  const total = first.total_count;
  if (total > 1000) {
    throw new Error("Pull request history exceeds GitHub's search limit. Refine the query before syncing.");
  }

  const items = [...first.items];
  for (let page = 2; page <= Math.ceil(total / pageSize); page++) {
    const result = await fetchPage(page);
    items.push(...result.items);
  }

  const contributions = items.map(toContribution);
  if (contributions.length !== total || new Set(contributions.map((pr) => pr.url)).size !== total) {
    throw new Error("Pull request history changed during pagination. Try the sync again.");
  }

  return contributions.sort((a, b) => b.openedAt.localeCompare(a.openedAt) || a.url.localeCompare(b.url));
}

const contributions = await fetchContributions();
let previous = [];
try {
  previous = JSON.parse(await readFile(snapshotPath, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const previousByUrl = new Map(previous.map((pr) => [pr.url, pr]));
const added = contributions.filter((pr) => !previousByUrl.has(pr.url));
const newlyMerged = contributions.filter((pr) => pr.status === "merged" && previousByUrl.get(pr.url)?.status !== "merged");

// Replace the snapshot only after every search page has succeeded.
await writeFile(snapshotPath, `${JSON.stringify(contributions, null, 2)}\n`);

const summary = `Synced ${contributions.length} public pull requests. ${added.length} new, ${newlyMerged.length} newly merged.`;
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) {
  await writeFile(process.env.GITHUB_STEP_SUMMARY, `${summary}\n`, { flag: "a" });
}
