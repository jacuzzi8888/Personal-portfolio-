"use client";

import { GitHubRepo, formatRepoDate, languageColors } from "@/lib/github";
import { ArrowUpRight, Star, GitFork } from "lucide-react";

interface GitHubRepoCardProps {
  repo: GitHubRepo;
  index?: number;
}

export function GitHubRepoCard({ repo, index }: GitHubRepoCardProps) {
  const languageColor = repo.language ? languageColors[repo.language] || "#888" : null;
  const target = repo.homepage || repo.html_url;
  const hasLive = !!repo.homepage;

  return (
    <a
      href={target}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full flex-col rounded-lg border border-border bg-card/40 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-card/80"
    >
      {/* Index badge */}
      {typeof index === "number" && (
        <span className="label-mono absolute right-5 top-5 opacity-60">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}

      {/* Title */}
      <div className="flex items-start gap-2 pr-10">
        <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground">
          {repo.name}
        </h3>
        <ArrowUpRight className="mt-1.5 h-4 w-4 flex-shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>

      {/* Description */}
      <p className="mt-3 line-clamp-3 flex-grow text-sm text-muted-foreground">
        {repo.description || <span className="italic opacity-60">No description provided.</span>}
      </p>

      {/* Topics */}
      {repo.topics?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-full border border-border/80 bg-background/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Meta row */}
      <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4 font-mono text-[11px] text-muted-foreground">
        <div className="flex items-center gap-4">
          {repo.language && (
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: languageColor || "#888" }}
              />
              {repo.language}
            </span>
          )}
          {repo.stargazers_count > 0 && (
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3" />
              {repo.stargazers_count}
            </span>
          )}
          {repo.forks_count > 0 && (
            <span className="inline-flex items-center gap-1">
              <GitFork className="h-3 w-3" />
              {repo.forks_count}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span>{formatRepoDate(repo.pushed_at)}</span>
          {hasLive && (
            <span className="rounded-sm bg-primary/15 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-primary">
              Live
            </span>
          )}
        </div>
      </div>
    </a>
  );
}
