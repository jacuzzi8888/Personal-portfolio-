"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Briefcase,
  Copy,
  FileDown,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  PenLine,
  Search,
  Sun,
  User,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { fetchGitHubRepos, type GitHubRepo } from "@/lib/github";

const itemClass =
  "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground outline-none data-[selected=true]:bg-accent data-[selected=true]:text-foreground";
const groupClass =
  "px-1 pb-1 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted-foreground/70";

export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = React.useState(false);
  const [repos, setRepos] = React.useState<GitHubRepo[]>([]);
  const [copied, setCopied] = React.useState(false);
  const loaded = React.useRef(false);

  // ⌘K / Ctrl+K toggles; a custom event lets buttons open it too.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  // Load repos lazily the first time the palette opens.
  React.useEffect(() => {
    if (!open || loaded.current) return;
    loaded.current = true;
    fetchGitHubRepos().then((r) => setRepos(r.slice(0, 8)));
  }, [open]);

  const run = (fn: () => void) => {
    setOpen(false);
    // Let the dialog close before navigating/scrolling.
    setTimeout(fn, 50);
  };

  const go = (href: string) => run(() => router.push(href));
  const external = (href: string) =>
    run(() => window.open(href, "_blank", "noopener,noreferrer"));

  const copyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
    setOpen(false);
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command palette"
      overlayClassName="fixed inset-0 z-[100] bg-background/70 backdrop-blur-sm"
      contentClassName="fixed left-1/2 top-[18vh] z-[101] w-[92vw] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-popover shadow-2xl"
    >
      <DialogPrimitive.Title className="sr-only">
        Command palette
      </DialogPrimitive.Title>
      <div className="flex items-center gap-3 border-b border-border px-4">
        <Search className="h-4 w-4 text-muted-foreground" aria-hidden />
        <Command.Input
          placeholder="Type a command or search…"
          className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
        />
        <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:block">
          esc
        </kbd>
      </div>

      <Command.List className="max-h-[50vh] overflow-y-auto p-2">
        <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
          No results.
        </Command.Empty>

        <Command.Group heading="Navigate" className={groupClass}>
          <Command.Item className={itemClass} onSelect={() => go("/")}>
            <Home className="h-4 w-4" /> Home
          </Command.Item>
          <Command.Item className={itemClass} onSelect={() => go("/projects")}>
            <Briefcase className="h-4 w-4" /> Work
          </Command.Item>
          <Command.Item className={itemClass} onSelect={() => go("/#about")}>
            <User className="h-4 w-4" /> About
          </Command.Item>
          <Command.Item className={itemClass} onSelect={() => go("/blog")}>
            <PenLine className="h-4 w-4" /> Writing
          </Command.Item>
          <Command.Item className={itemClass} onSelect={() => go("/#contact")}>
            <Mail className="h-4 w-4" /> Contact
          </Command.Item>
        </Command.Group>

        {repos.length > 0 && (
          <Command.Group heading="Repositories" className={groupClass}>
            {repos.map((r) => (
              <Command.Item
                key={r.id}
                value={`repo ${r.name} ${r.description ?? ""}`}
                className={itemClass}
                onSelect={() => external(r.html_url)}
              >
                <Github className="h-4 w-4" />
                <span className="font-mono text-xs">{r.name}</span>
                <ArrowUpRight className="ml-auto h-3 w-3 opacity-50" />
              </Command.Item>
            ))}
          </Command.Group>
        )}

        <Command.Group heading="Actions" className={groupClass}>
          <Command.Item className={itemClass} onSelect={copyEmail}>
            <Copy className="h-4 w-4" /> {copied ? "Copied!" : "Copy email"}
            <span className="ml-auto font-mono text-xs opacity-60">
              {siteConfig.email}
            </span>
          </Command.Item>
          <Command.Item
            className={itemClass}
            onSelect={() =>
              run(() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark"),
              )
            }
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
            Toggle theme
          </Command.Item>
          <Command.Item
            className={itemClass}
            onSelect={() => run(() => window.open("/resume.pdf", "_blank"))}
          >
            <FileDown className="h-4 w-4" /> Open résumé
          </Command.Item>
          {siteConfig.social.github && (
            <Command.Item
              className={itemClass}
              onSelect={() => external(siteConfig.social.github)}
            >
              <Github className="h-4 w-4" /> GitHub profile
            </Command.Item>
          )}
          {siteConfig.social.linkedin && (
            <Command.Item
              className={itemClass}
              onSelect={() => external(siteConfig.social.linkedin)}
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </Command.Item>
          )}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}

/** Small trigger button for the header / hero. */
export function CommandPaletteHint() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
      className="hidden items-center gap-2 rounded-full border border-border px-3 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground md:flex"
      aria-label="Open command palette"
    >
      <Search className="h-3 w-3" />
      Search
      <kbd className="rounded border border-border px-1 text-[10px]">⌘K</kbd>
    </button>
  );
}
