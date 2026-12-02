"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { GitHubRepoCard } from "@/components/features/projects/GitHubRepoCard";
import { fetchGitHubRepos, selectFeatured, type GitHubRepo } from "@/lib/github";

// If you want to pin specific repos as the top three, list their names here.
// Any name that isn't found is silently skipped; empties get filled by stars/recency.
const PINNED: string[] = [];

export function FeaturedProjects() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchGitHubRepos();
      setRepos(data);
    } catch {
      setError("Could not reach GitHub right now.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const featured = selectFeatured(repos, PINNED, 3);

  return (
    <section
      id="projects"
      className="relative border-t border-border/60"
    >
      <div className="container mx-auto max-w-6xl px-4 py-24 md:py-32 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="label-mono">03 — Selected work</span>
              <span className="h-px flex-1 max-w-[80px] bg-border" />
            </div>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
              Recent projects.
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Pulled live from GitHub — the full set is on the projects page.
            </p>
          </div>

          <Button variant="outline" size="lg" asChild className="group self-start rounded-full">
            <Link href="/projects">
              All projects
              <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-56 w-full rounded-lg" />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16 text-center">
            <AlertCircle className="mb-3 h-8 w-8 text-muted-foreground" />
            <p className="mb-5 text-muted-foreground">{error}</p>
            <Button variant="outline" onClick={load} className="gap-2 rounded-full">
              <RefreshCw className="h-4 w-4" /> Retry
            </Button>
          </div>
        ) : featured.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border py-16 text-center text-muted-foreground">
            No public repositories yet.
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4 }}
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {featured.map((repo, i) => (
              <GitHubRepoCard key={repo.id} repo={repo} index={i} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
