"use client";

import { useEffect, useMemo, useState } from "react";
import { GitHubRepo, fetchGitHubRepos } from "@/lib/github";
import { GitHubRepoCard } from "./GitHubRepoCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

type SortMode = "updated" | "stars" | "name";

export function GitHubRepoGrid() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<string | null>(null);
  const [sort, setSort] = useState<SortMode>("updated");

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      try {
        const data = await fetchGitHubRepos();
        setRepos(data);
        setError(null);
      } catch {
        setError("Could not reach GitHub right now.");
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const languages = useMemo(() => {
    const set = new Set<string>();
    repos.forEach((r) => r.language && set.add(r.language));
    return Array.from(set).sort();
  }, [repos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = repos.filter((r) => {
      if (language && r.language !== language) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        (r.description?.toLowerCase().includes(q) ?? false) ||
        r.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
    if (sort === "stars") {
      list = [...list].sort((a, b) => b.stargazers_count - a.stargazers_count);
    } else if (sort === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list = [...list].sort(
        (a, b) =>
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime(),
      );
    }
    return list;
  }, [repos, query, language, sort]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-56 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-border/60 bg-card/40 p-8 text-center">
        <p className="label-mono mb-2">Error</p>
        <p className="text-muted-foreground">{error}</p>
      </div>
    );
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search repositories..."
            className="pl-9 font-mono text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="label-mono mr-1">Sort</span>
          {(["updated", "stars", "name"] as SortMode[]).map((s) => (
            <button
              key={s}
              onClick={() => setSort(s)}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                sort === s
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Languages */}
      {languages.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="label-mono mr-1">Language</span>
          <button
            onClick={() => setLanguage(null)}
            className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              language === null
                ? "border-foreground text-foreground"
                : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
            }`}
          >
            All
          </button>
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang === language ? null : lang)}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                language === lang
                  ? "border-foreground text-foreground"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      )}

      {/* Count */}
      <p className="label-mono mb-6">
        {filtered.length} / {repos.length} repositor{repos.length === 1 ? "y" : "ies"}
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-16 text-center text-muted-foreground">
          No repositories match the current filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((repo, i) => (
            <GitHubRepoCard key={repo.id} repo={repo} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
