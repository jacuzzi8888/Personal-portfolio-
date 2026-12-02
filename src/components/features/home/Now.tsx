"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fetchGitHubRepos, formatRepoDate, type GitHubRepo } from "@/lib/github";
import { siteConfig } from "@/lib/site-config";
import { Skeleton } from "@/components/ui/skeleton";

export function Now() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const data = await fetchGitHubRepos();
      setRepos(data.slice(0, 4));
      setIsLoading(false);
    })();
  }, []);

  return (
    <section id="now" className="relative border-t border-border/60 bg-muted/30">
      <div className="container mx-auto max-w-6xl px-4 py-24 md:py-28 lg:px-8">
        <div className="grid gap-16 md:grid-cols-12">
          {/* Left */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="label-mono">04 — Now</span>
              <span className="h-px flex-1 max-w-[80px] bg-border" />
            </div>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
              What I&apos;m <em className="not-italic text-primary">building</em> right now.
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground text-balance">
              {siteConfig.now}
            </p>
          </div>

          {/* Right — latest repo pushes */}
          <div className="md:col-span-7">
            <div className="label-mono mb-6">Latest commits by repository</div>

            {isLoading ? (
              <div className="space-y-3">
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-md" />
                ))}
              </div>
            ) : repos.length === 0 ? (
              <p className="text-muted-foreground">No activity found.</p>
            ) : (
              <ul className="divide-y divide-border border-y border-border">
                {repos.map((repo, i) => (
                  <motion.li
                    key={repo.id}
                    initial={{ opacity: 1, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-5 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-sm text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="truncate font-display text-xl text-foreground transition-colors group-hover:text-primary">
                            {repo.name}
                          </span>
                        </div>
                        {repo.description && (
                          <p className="ml-9 mt-1 line-clamp-1 text-sm text-muted-foreground">
                            {repo.description}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-4 text-right">
                        <span className="font-mono text-xs text-muted-foreground">
                          {formatRepoDate(repo.pushed_at)}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                      </div>
                    </a>
                  </motion.li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
