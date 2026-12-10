import { GitCommitHorizontal } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const USER = process.env.NEXT_PUBLIC_GITHUB_USERNAME || siteConfig.githubUsername;
// Server-only. A token with `read:user` lets us read the contribution calendar,
// which includes private-repo contributions (counts only, never names/messages).
const TOKEN = process.env.GITHUB_TOKEN;
const WEEKS = 24;

interface GhEvent {
  type: string;
  created_at: string;
  repo: { name: string };
}
interface Day {
  date: string;
  n: number;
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

/** Full contribution calendar incl. private contributions (needs GITHUB_TOKEN). */
async function fetchCalendar(): Promise<Day[] | null> {
  if (!TOKEN) return null;
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}`,
        variables: { login: USER },
      }),
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const weeks =
      json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
    if (!Array.isArray(weeks)) return null;
    return weeks.flatMap((w: { contributionDays: { date: string; contributionCount: number }[] }) =>
      w.contributionDays.map((d) => ({ date: d.date, n: d.contributionCount })),
    );
  } catch {
    return null;
  }
}

function level(n: number) {
  if (n === 0) return "bg-muted";
  if (n <= 2) return "bg-primary/25";
  if (n <= 5) return "bg-primary/50";
  if (n <= 9) return "bg-primary/75";
  return "bg-primary";
}

/**
 * Server component. With GITHUB_TOKEN: real contribution calendar including
 * private work. Without it: public push events only. The "latest commit" line
 * only ever comes from public repos, so private repo names never leak.
 */
export async function HeroActivity() {
  const [calendar, events] = await Promise.all([
    fetchCalendar(),
    gh<GhEvent[]>(`/users/${USER}/events/public?per_page=100`),
  ]);
  if (!calendar && !events) return null;

  const pushes = (events ?? []).filter((e) => e.type === "PushEvent");

  // Map date -> count from whichever source we have.
  const perDay = new Map<string, number>();
  if (calendar) {
    for (const d of calendar) perDay.set(d.date, d.n);
  } else {
    for (const e of pushes) {
      const day = e.created_at.slice(0, 10);
      perDay.set(day, (perDay.get(day) ?? 0) + 1);
    }
  }

  // WEEKS columns x 7 rows ending this week, weeks start on Sunday.
  const today = new Date();
  const end = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()),
  );
  const start = new Date(end);
  start.setUTCDate(end.getUTCDate() - end.getUTCDay() - (WEEKS - 1) * 7);

  let total = 0;
  const cols: { date: string; n: number; future: boolean }[][] = [];
  for (let w = 0; w < WEEKS; w++) {
    const col = [];
    for (let d = 0; d < 7; d++) {
      const dt = new Date(start);
      dt.setUTCDate(start.getUTCDate() + w * 7 + d);
      const key = dt.toISOString().slice(0, 10);
      const future = dt > end;
      const n = future ? 0 : (perDay.get(key) ?? 0);
      total += n;
      col.push({ date: key, n, future });
    }
    cols.push(col);
  }

  // Latest commit from the most recent PUBLIC push.
  let latest: { message: string; repo: string; url: string } | null = null;
  const lastPush = pushes[0];
  if (lastPush) {
    const commits = await gh<{ html_url: string; commit: { message: string } }[]>(
      `/repos/${lastPush.repo.name}/commits?per_page=1`,
    );
    if (commits?.[0]) {
      latest = {
        message: commits[0].commit.message.split("\n")[0],
        repo: lastPush.repo.name.split("/")[1],
        url: commits[0].html_url,
      };
    }
  }

  const noun = calendar ? "contribution" : "push";
  const caption = calendar
    ? `${total} ${noun}${total === 1 ? "" : "s"} · last ${WEEKS} weeks · incl. private`
    : `${total} ${noun}${total === 1 ? "" : "es"} · public only`;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-8">
      <figure className="flex flex-col gap-2" aria-label={caption}>
        <div className="flex gap-[3px]" role="img" aria-hidden>
          {cols.map((col, i) => (
            <div key={i} className="flex flex-col gap-[3px]">
              {col.map((c) => (
                <span
                  key={c.date}
                  title={
                    c.future
                      ? undefined
                      : `${c.date}: ${c.n} ${calendar ? "contribution" : "push"}${c.n === 1 ? "" : calendar ? "s" : "es"}`
                  }
                  className={`h-2.5 w-2.5 rounded-[2px] ${c.future ? "opacity-0" : level(c.n)}`}
                />
              ))}
            </div>
          ))}
        </div>
        <figcaption className="label-mono">{caption}</figcaption>
      </figure>

      {latest && (
        <a
          href={latest.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group min-w-0 max-w-md"
        >
          <span className="label-mono">Latest public commit</span>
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
