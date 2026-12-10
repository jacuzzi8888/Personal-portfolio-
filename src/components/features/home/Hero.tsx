"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileDown, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { HeroArt } from "./HeroArt";

export function Hero({ activity }: { activity?: React.ReactNode }) {
  const year = new Date().getFullYear();

  return (
    <section className="relative overflow-hidden">
      <HeroArt />

      {/* Grid backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden />

      <div className="container relative z-10 mx-auto max-w-6xl px-4 pt-28 pb-20 md:pt-36 md:pb-28 lg:px-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-3"
        >
          <span className="label-mono">01 — Introduction</span>
          <span className="h-px flex-1 max-w-[120px] bg-border" />
          <span className="label-mono">{year}</span>
        </motion.div>

        {/* Display headline */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-8 max-w-5xl font-display text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          {siteConfig.tagline.pre}{" "}
          <em className="not-italic font-display text-primary">
            {siteConfig.tagline.emphasis}
          </em>{" "}
          {siteConfig.tagline.post}
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl text-balance"
        >
          I&apos;m {siteConfig.name.split(" ")[0]}, a {siteConfig.role.toLowerCase()}. I design and ship full-stack
          web applications — most recently with a lot of AI in the loop.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Button size="lg" asChild className="group h-11 rounded-full px-6">
            <Link href="/projects">
              See projects
              <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="h-11 rounded-full px-6">
            <Link href="/#contact">Get in touch</Link>
          </Button>
          <Button size="lg" variant="ghost" asChild className="h-11 rounded-full px-5 text-muted-foreground hover:text-foreground">
            <a href="/resume.pdf" download>
              <FileDown className="mr-1.5 h-4 w-4" />
              Résumé
            </a>
          </Button>
        </motion.div>

        {/* Availability + GitHub chip row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 flex flex-wrap items-center gap-6 border-t border-border/60 pt-6"
        >
          {siteConfig.availability.available && (
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="label-mono">{siteConfig.availability.text}</span>
            </div>
          )}

          {siteConfig.social.github && (
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4" />
              <span className="font-mono text-xs">
                @{siteConfig.githubUsername}
              </span>
              <ArrowRight className="h-3 w-3 -rotate-45 transition-transform group-hover:-rotate-[20deg]" />
            </a>
          )}
        </motion.div>

        {activity && <div className="mt-8">{activity}</div>}
      </div>
    </section>
  );
}
