"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Hero background: a slow crossfade of public-domain paintings (The Met Open
 * Access) with Leonardo da Vinci drawings layered over them and a teal
 * "construction diagram" drawn in SVG on top. Purely decorative (aria-hidden).
 */
const PAINTINGS = [
  {
    src: "/art/bouquet-van-gogh.jpg",
    title: "Bouquet of Flowers in a Vase",
    artist: "Vincent van Gogh",
    year: "1890",
  },
  {
    src: "/art/allegory-tiepolo.jpg",
    title: "Allegory of the Planets and Continents",
    artist: "Giovanni Battista Tiepolo",
    year: "1752",
  },
  {
    src: "/art/basket-delacroix.jpg",
    title: "Basket of Flowers",
    artist: "Eugène Delacroix",
    year: "1848–49",
  },
] as const;

const SLIDE_MS = 8000;
const TEAL = "oklch(0.74 0.11 195)";

export function HeroArt() {
  const reduce = useReducedMotion();
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (reduce) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % PAINTINGS.length),
      SLIDE_MS,
    );
    return () => clearInterval(id);
  }, [reduce]);

  const current = PAINTINGS[index];

  return (
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {/* Paintings (all mounted so they are preloaded; only the active one is visible) */}
        <div className="absolute inset-0 opacity-95 saturate-[1.4] dark:opacity-85">
          {PAINTINGS.map((p, i) => (
            <motion.div
              key={p.src}
              className="absolute inset-0"
              initial={{ opacity: i === 0 ? 1 : 0 }}
              animate={{ opacity: i === index ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 2.2, ease: "easeInOut" }}
            >
              <motion.div
                className="absolute inset-0"
                animate={reduce ? undefined : { scale: [1.04, 1.12] }}
                transition={{
                  duration: 22,
                  ease: "linear",
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              >
                <Image
                  src={p.src}
                  alt=""
                  fill
                  sizes="100vw"
                  priority={i === 0}
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Readability wash: strongest behind the text on the left and at the bottom */}
        <div className="absolute inset-0 bg-transparent dark:bg-background/10" />
        <div className="absolute inset-0 bg-background/45 md:bg-transparent md:bg-[linear-gradient(to_right,var(--background)_0%,color-mix(in_oklch,var(--background)_78%,transparent)_38%,transparent_72%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-transparent to-background" />

        {/* Leonardo drawings, tinted amber in dark mode and inked in light mode.
            Below md the drawing is pinned near the top and kept short, so it sits
            behind the headline and ends above the GitHub activity row instead of
            running underneath it. From md up it is centred and full height. */}
        <div className="absolute right-[-20%] top-16 h-[34rem] aspect-[949/1300] translate-y-0 sm:right-[-14%] md:right-[-9%] md:top-1/2 md:h-[104%] md:-translate-y-1/2">
          <Image
            src="/art/vitruvian.jpg"
            alt=""
            fill
            sizes="540px"
            className="object-contain opacity-50 mix-blend-multiply [mask-image:radial-gradient(closest-side,black_72%,transparent)] md:opacity-95 dark:opacity-45 dark:md:opacity-90 dark:mix-blend-screen dark:[filter:invert(1)_sepia(1)_saturate(5)_hue-rotate(-8deg)]"
          />
          <DiagramOverlay reduce={!!reduce} />
        </div>
        <div className="absolute bottom-[-8%] right-[1%] hidden aspect-[3/4] w-[340px] rotate-6 md:block">
          <Image
            src="/art/flying-machine.jpg"
            alt=""
            fill
            sizes="300px"
            className="object-contain opacity-60 mix-blend-multiply [mask-image:radial-gradient(closest-side,black_65%,transparent)] dark:opacity-55 dark:mix-blend-screen dark:[filter:invert(1)_sepia(1)_saturate(4)_hue-rotate(-8deg)]"
          />
        </div>
      </div>

      {/* Credit line for the currently visible painting */}
      <div className="absolute bottom-3 right-4 z-10 hidden max-w-[22rem] text-right sm:block lg:right-8">
        <AnimatePresence mode="wait">
          <motion.p
            key={current.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] leading-relaxed text-muted-foreground"
          >
            {current.title} — {current.artist}, {current.year}
            <br />
            The Met Open Access · drawings by Leonardo da Vinci
          </motion.p>
        </AnimatePresence>
      </div>
    </>
  );
}

/** Teal construction lines drawn over the Vitruvian drawing. */
function DiagramOverlay({ reduce }: { reduce: boolean }) {
  const draw = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 2.2, delay, ease: "easeOut" as const },
        };

  const cx = 50;
  const cy = 53;
  const rad = (deg: number) => (deg * Math.PI) / 180;
  // Degree ticks around the outer circle (long every 30°, short every 10°).
  const ticks = Array.from({ length: 36 }, (_, k) => {
    const a = k * 10;
    const r1 = 47;
    const r2 = a % 30 === 0 ? 51.5 : 49.2;
    return `M${(cx + r1 * Math.cos(rad(a))).toFixed(2)} ${(cy + r1 * Math.sin(rad(a))).toFixed(2)} L${(cx + r2 * Math.cos(rad(a))).toFixed(2)} ${(cy + r2 * Math.sin(rad(a))).toFixed(2)}`;
  }).join(" ");
  // Spokes every 15° from the centre out to the inner circle.
  const spokes = Array.from({ length: 24 }, (_, k) => {
    const a = k * 15;
    return `M${cx} ${cy} L${(cx + 39 * Math.cos(rad(a))).toFixed(2)} ${(cy + 39 * Math.sin(rad(a))).toFixed(2)}`;
  }).join(" ");
  const base = Array.from({ length: 17 }, (_, i) => `M${11 + i * 4.875} 108 v${i % 4 === 0 ? 4.5 : 2.4}`).join(" ");
  const side = Array.from({ length: 17 }, (_, i) => `M5 ${14 + i * 4.875} h${i % 4 === 0 ? -3.5 : -1.8}`).join(" ");

  const label = {
    fill: TEAL,
    stroke: "none",
    fontSize: 2.4,
    fontFamily: "var(--font-mono)",
    letterSpacing: 0.4,
  } as const;

  return (
    <svg
      viewBox="0 0 100 137"
      className="absolute inset-0 h-full w-full overflow-visible"
      fill="none"
      stroke={TEAL}
      strokeWidth={0.45}
    >
      {/* Circles: outer (dashed), measured (solid), inner, and a centre mark */}
      <motion.circle cx={cx} cy={cy} r={47} strokeDasharray="1.2 1.6" {...draw(0.1)} />
      <motion.circle cx={cx} cy={cy} r={39} strokeOpacity={0.9} {...draw(0.3)} />
      <motion.circle cx={cx} cy={cy} r={24} strokeOpacity={0.45} strokeDasharray="0.8 1.4" {...draw(0.5)} />
      <motion.circle cx={cx} cy={cy} r={1.4} {...draw(0.8)} />
      <motion.path d={ticks} strokeOpacity={0.85} {...draw(0.6)} />
      <motion.path d={spokes} strokeOpacity={0.28} {...draw(0.9)} />

      {/* Square, its diagonals, and golden-section guides */}
      <motion.rect x={11} y={14} width={78} height={78} strokeOpacity={0.8} {...draw(0.7)} />
      <motion.path d="M11 14 L89 92 M89 14 L11 92" strokeOpacity={0.4} {...draw(1)} />
      <motion.path
        d="M11 43.8 H89 M11 62.2 H89 M59.2 14 V92 M40.8 14 V92"
        strokeOpacity={0.4}
        strokeDasharray="2 1.4"
        {...draw(1.2)}
      />
      <motion.path d="M50 0 V108 M-2 53 H102" strokeOpacity={0.55} {...draw(1.1)} />

      {/* Ruler along the base and the left edge, with a span dimension line */}
      <motion.path d={base} strokeOpacity={0.85} {...draw(1.4)} />
      <motion.path d={side} strokeOpacity={0.85} {...draw(1.5)} />
      <motion.path d="M11 97 H89 M11 94.8 V99.2 M89 94.8 V99.2" strokeOpacity={0.9} {...draw(1.6)} />
      <motion.path d="M96 14 V92 M93.8 14 H98.2 M93.8 92 H98.2" strokeOpacity={0.9} {...draw(1.7)} />

      <text x={11} y={121} {...label}>FIG. 1 — HOMO AD CIRCULUM</text>
      <text x={50} y={95.6} textAnchor="middle" {...label} fontSize={2}>SPAN = HEIGHT</text>
      <text x={72} y={9} textAnchor="end" {...label}>φ = 1.618</text>
      <text x={53} y={50.5} {...label} fontSize={2}>O</text>
      <text x={11} y={11} {...label} fontSize={2}>A</text>
    </svg>
  );
}
