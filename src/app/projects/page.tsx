"use client";

import { GitHubRepoGrid } from "@/components/features/projects/GitHubRepoGrid";
import { siteConfig } from "@/lib/site-config";
import { Github, ArrowUpRight } from "lucide-react";

export default function ProjectsPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-16 max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="label-mono">Projects</span>
          <span className="h-px flex-1 max-w-[80px] bg-border" />
        </div>
        <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight md:text-6xl">
          Everything, pulled live from{" "}
          <em className="not-italic text-primary">GitHub</em>.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          The full set of public repositories. Forks and archived repos are
          hidden. Filter by language, sort by stars or recency, or search for a
          name.
        </p>
        {siteConfig.social.github && (
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-foreground"
          >
            <Github className="h-4 w-4" />
            github.com/{siteConfig.githubUsername}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        )}
      </div>

      <GitHubRepoGrid />
    </div>
  );
}
