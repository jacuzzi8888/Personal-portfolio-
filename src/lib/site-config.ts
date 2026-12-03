/**
 * Single source of truth for the portfolio's identity, links, and content.
 * Edit this file to update your name, role, socials, and homepage copy.
 */

export const siteConfig = {
  name: "Omotoye Odewole",
  // Short role used in <title> and meta.
  role: "Software Engineer",
  // One sentence about you, used in meta and the hero.
  description:
    "Software engineer building honest, well-crafted web applications.",
  // Change this to your deployed URL (used for metadataBase & schema.org).
  url: "https://omotoye.dev",
  // Where the hero display headline lands. Keep it short.
  tagline: {
    pre: "I build",
    emphasis: "quiet, durable",
    post: "software for the web.",
  },
  // A longer paragraph for the About section.
  bio: [
    "I'm a software engineer focused on full-stack web development — TypeScript on the front, Node or Python on the back, and whichever database fits the job. I like code that's easy to delete, interfaces that get out of the way, and APIs that don't surprise you.",
    "Lately I've been building AI-assisted tools and shipping products end-to-end. Most of what I make is on my GitHub below — everything here is pulled directly from there.",
  ],
  // Skills shown as chips on the About section. Keep it to what you actually use.
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "PostgreSQL",
    "Supabase",
    "Tailwind CSS",
    "tRPC",
    "Prisma",
    "Docker",
    "AI/LLM integration",
  ],
  // Email form contact goes to RESEND; this is just the display + mailto.
  email: "odewole@lightgatesolutions.com",
  // Links. Leave an empty string to hide the icon in header/footer.
  social: {
    github: "https://github.com/jacuzzi8888",
    linkedin: "", // put your LinkedIn URL here
    twitter: "", // put your X/Twitter URL here (or leave blank to hide)
  },
  // GitHub handle for the API fetch.
  githubUsername: "jacuzzi8888",
  // Short list of keywords for SEO.
  keywords: [
    "software engineer",
    "fullstack developer",
    "Next.js",
    "TypeScript",
    "React",
    "AI engineering",
    "portfolio",
  ],
  // Availability chip shown in the hero. Set available=false to hide.
  availability: {
    available: true,
    text: "Open to new work",
  },
  // "Now" strip — a line or two about what you're building right now.
  now: "Currently building AI-assisted developer tools and this very portfolio. See the latest commits on the right.",
} as const;

export type SiteConfig = typeof siteConfig;
