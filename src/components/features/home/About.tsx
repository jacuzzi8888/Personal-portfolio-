"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export function About() {
  return (
    <section id="about" className="relative border-t border-border/60">
      <div className="container mx-auto max-w-6xl px-4 py-24 md:py-32 lg:px-8">
        <div className="grid gap-16 md:grid-cols-12">
          {/* Label column */}
          <motion.div
            initial={{ opacity: 1, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
            className="md:col-span-4"
          >
            <div className="flex items-center gap-3">
              <span className="label-mono">02 — About</span>
              <span className="h-px flex-1 max-w-[80px] bg-border" />
            </div>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
              A little about me.
            </h2>
          </motion.div>

          {/* Body column */}
          <motion.div
            initial={{ opacity: 1, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="md:col-span-8"
          >
            <div className="space-y-5 text-lg text-foreground/90 md:text-xl text-balance">
              {siteConfig.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Stack */}
            <div className="mt-12">
              <div className="label-mono mb-4">Stack I reach for</div>
              <ul className="flex flex-wrap gap-x-2 gap-y-2">
                {siteConfig.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-background/60 px-3 py-1 font-mono text-xs text-foreground/80 transition-colors hover:border-primary/60 hover:text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
