import { GitCommitHorizontal } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const USER = process.env.NEXT_PUBLIC_GITHUB_USERNAME || siteConfig.githubUsername;
const WEEKS = 13; // GitHub's public events API only reaches back ~90 days.

interface GhEvent {
  type: string;
  created_at: string;
  repo: { name: string };
}

async function gh<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

function level(n: number) {
  if (n === 0) return "bg-muted";
  if (n === 1) return "bg-primary/25";
  if (n <= 3) return "bg-primary/50";
  if (n <= 6) return "bg-primary/75";
  return "bg-primary";
}

/**
 * Server component. Activity = public push events per day (a proxy, not the
 * full contribution calendar, which needs an authenticated GraphQL call).
 * Renders nothing if GitHub is unreachable or rate-limited.
 */
export async function HeroActivity() {
  const events = await gh<GhEvent[]>(`/users/${USER}/events/public?per_page=100`);
  if (!events) return null;

  const pushes = events.filter((e) => e.type === "PushEvent");
  const perDay = new Map<string, number>();
  for (const e of pushes) {
    const day = e.created_at.slice(0, 10);
    perDay.set(day, (perDay.get(day) ?? 0) + 1);
  }

  // Build WEEKS columns x 7 rows ending today, week starting Sunday.
  const today = new Date();
  const end = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  const start = new Date(end);
  start.setUTCDate(end.getUTCDate() - end.getUTCDay() - (WEEKS - 1) * 7);

  const cols: { date: string; n: number; future: boolean }[][] = [];
  for (let w = 0; w < WEEKS; w++) {
    const col = [];
    for (let d = 0; d < 7; d++) {
      const dt = new Date(start);
      dt.setUTCDate(start.getUTCDate() + w * 7 + d);
      const key = dt.toISOString().slice(0, 10);
      col.push({ date: key, n: perDay.get(key) ?? 0, future: dt > end });
    }
    cols.push(col);
  }

  // Latest commit message from the most recently pushed repo.
  let latest: { message: string; repo: string; url: string } | null = null;
  const lastPush = pushes[0];
  if (lastPush) {
    const commits = await gh<
      { html_url: string; commit: { message: string } }[]
    >(`/repos/${lastPush.repo.name}/commits?per_page=1`);
    if (commits?.[0]) {
      latest = {
        message: commits[0].commit.message.split("\n")[0],
        repo: lastPush.repo.name.split("/")[1],
        url: commits[0].html_url,
      };
    }
  }

  const total = pushes.length;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-8">
      <figure
        className="flex flex-col gap-2"
        aria-label={`${total} pushes to GitHub in the last 90 days`}
      >
        <div className="flex gap-[3px]" role="img" aria-hidden>
          {cols.map((col, i) => (
            <div key={i} className="flex flex-col gap-[3px]">
              {col.map((c) => (
                <span
                  key={c.date}
                  title={c.future ? undefined : `${c.date}: ${c.n} push${c.n === 1 ? "" : "es"}`}
                  className={`h-2.5 w-2.5 rounded-[2px] ${c.future ? "opacity-0" : level(c.n)}`}
                />
              ))}
            </div>
          ))}
        </div>
        <figcaption className="label-mono">
          {total} push{total === 1 ? "" : "es"} · last 90 days
        </figcaption>
      </figure>

      {latest && (
        <a
          href={latest.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group min-w-0 max-w-md"
        >
          <span className="label-mono">Latest commit</span>
          <p className="mt-1 flex items-center gap-2 truncate font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground">
            <GitCommitHorizontal className="h-4 w-4 shrink-0 text-primary" />
            <span className="shrink-0 text-foreground/70">{latest.repo}</span>
            <span className="truncate">{latest.message}</span>
          </p>
        </a>
      )}
    </div>
  );
}
