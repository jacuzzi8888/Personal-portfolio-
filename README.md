# Personal portfolio

The source for [omotoye.dev](https://omotoye.dev). Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + shadcn-style primitives, deployed on Vercel.

The site pulls projects live from GitHub, so the "Work" and "Recent projects" sections update whenever you push — no CMS to touch.

## Stack

- **Framework** · Next.js 16 (Turbopack)
- **Language** · TypeScript, React 19
- **Styling** · Tailwind CSS v4 + `tw-animate-css` + custom tokens in `src/app/globals.css`
- **Typography** · Inter (sans), JetBrains Mono (mono), Instrument Serif (display)
- **Motion** · framer-motion
- **Icons** · lucide-react
- **Email (contact form)** · Resend
- **Optional auth / admin** · Supabase (left in place but not required — the site runs without it)

## Getting started

```bash
npm install
cp .env.example .env.local   # if you want Resend / Supabase / a custom GitHub handle
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Making it yours

Nearly all identity and content lives in one file:

**`src/lib/site-config.ts`** — your name, role, bio, skills, email, social links, GitHub handle, hero tagline, availability chip, and the "Now" blurb.

A few other things worth knowing:

- Pin specific GitHub repos to the "Recent projects" grid by adding their names to `PINNED` in `src/components/features/home/FeaturedProjects.tsx`.
- Replace `public/resume.pdf` with your own CV (linked from the hero).
- Blog posts are Markdown files in `src/content/blog/`.
- The `/admin` dashboard, `/login`, and project CRUD stores (`src/stores/`) only do anything when Supabase env vars are set; otherwise they mock out silently.

## Environment variables

```bash
# Optional — for the contact form
RESEND_API_KEY=
CONTACT_EMAIL_TO=
CONTACT_EMAIL_FROM=

# Optional — override the GitHub handle used by the projects fetch
NEXT_PUBLIC_GITHUB_USERNAME=

# Optional — enables /admin + /login
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint

## Layout

```
src/
├── app/                   # Routes
├── components/
│   ├── features/
│   │   ├── home/          # Hero, About, FeaturedProjects, Now, Contact
│   │   ├── projects/      # GitHub grid + card
│   │   └── blog/
│   ├── layout/            # Header, Footer
│   └── ui/                # shadcn primitives
├── content/blog/          # Markdown posts
├── lib/
│   ├── site-config.ts     # ← edit this first
│   ├── github.ts          # live repo fetch + helpers
│   ├── blog.ts
│   └── supabase.ts        # no-op client when env vars are missing
└── stores/                # Zustand stores (only active with Supabase)
```

## License

MIT.
