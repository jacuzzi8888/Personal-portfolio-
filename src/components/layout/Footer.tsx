"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter, ArrowUp, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/60 bg-background/95">
      <div className="container mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Giant display name */}
        <div className="pointer-events-none select-none overflow-hidden">
          <p className="font-display text-[20vw] leading-none tracking-tighter text-foreground/[0.04]">
            {siteConfig.name.toUpperCase()}
          </p>
        </div>

        <div className="mt-8 grid gap-10 border-t border-border/40 pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-xl">{siteConfig.name}</p>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground"
            >
              <Mail className="h-3.5 w-3.5" />
              {siteConfig.email}
            </a>
          </div>

          <div className="md:col-span-3">
            <div className="label-mono mb-4">Navigate</div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/projects" className="text-muted-foreground hover:text-foreground">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-foreground">
                  Writing
                </Link>
              </li>
              <li>
                <Link href="/#about" className="text-muted-foreground hover:text-foreground">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-muted-foreground hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="label-mono mb-4">Elsewhere</div>
            <ul className="space-y-2 text-sm">
              {siteConfig.social.github && (
                <li>
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span className="font-mono text-xs">github.com/{siteConfig.githubUsername}</span>
                  </a>
                </li>
              )}
              {siteConfig.social.linkedin && (
                <li>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span className="font-mono text-xs">LinkedIn</span>
                  </a>
                </li>
              )}
              {siteConfig.social.twitter && (
                <li>
                  <a
                    href={siteConfig.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                  >
                    <Twitter className="h-3.5 w-3.5" />
                    <span className="font-mono text-xs">X / Twitter</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/40 pt-6 md:flex-row md:items-center">
          <div className="font-mono text-xs text-muted-foreground">
            © {year} {siteConfig.name}. Built with Next.js.
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={scrollToTop}
              className="h-8 w-8 rounded-full border border-border hover:border-primary"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
