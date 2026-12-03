import { siteConfig } from "./site-config";

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
}

const GITHUB_USERNAME =
  process.env.NEXT_PUBLIC_GITHUB_USERNAME || siteConfig.githubUsername;

/**
 * Fetch public (non-fork, non-archived) repos for the configured user.
 * Called from client components; next.revalidate keeps it cheap.
 */
export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
      {
        headers: { Accept: "application/vnd.github.v3+json" },
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      console.error("GitHub API error:", response.status);
      return [];
    }

    const repos: GitHubRepo[] = await response.json();
    if (!Array.isArray(repos)) return [];

    return repos.filter((r) => !r.fork && !r.archived && !r.private);
  } catch (error) {
    console.error("Failed to fetch GitHub repos:", error);
    return [];
  }
}

/**
 * Pick featured repos: pinned by name (from site config override), then top by
 * stars, falling back to most recent push. Deduped, max N results.
 */
export function selectFeatured(
  repos: GitHubRepo[],
  pinned: string[] = [],
  max = 3,
): GitHubRepo[] {
  const byName = new Map(repos.map((r) => [r.name, r]));
  const picks: GitHubRepo[] = [];
  for (const n of pinned) {
    const r = byName.get(n);
    if (r && !picks.includes(r)) picks.push(r);
    if (picks.length >= max) return picks;
  }
  const rest = repos
    .filter((r) => !picks.includes(r))
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return (
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
      );
    });
  for (const r of rest) {
    picks.push(r);
    if (picks.length >= max) break;
  }
  return picks;
}

export function formatRepoDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffDays = Math.floor(
    (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays === 0) return "today";
  if (diffDays === 1) return "yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
  return `${Math.floor(diffDays / 365)}y ago`;
}

export const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#ffac45",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  "Jupyter Notebook": "#DA5B0B",
  MDX: "#fcb32c",
};
