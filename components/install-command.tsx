"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/** The GitHub registry: `npx shadcn add Balbalnom/fieldkit-ui/<item>` works with no hosting. */
export const REGISTRY = "Balbalnom/fieldkit-ui";

export function installCommand(item: string) {
  return `npx shadcn add ${REGISTRY}/${item}`;
}

/** One copyable install line. */
export function InstallCommand({ item, className }: { item: string; className?: string }) {
  const command = installCommand(item);
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <div className={cn("flex min-w-0 max-w-full items-stretch border border-ink bg-panel", className)}>
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap px-3 py-2.5 font-mono text-[13px] font-medium leading-5 text-ink">
        {command}
      </code>
      <button
        type="button"
        onClick={() => navigator.clipboard?.writeText(command).then(() => setCopied(true), () => {})}
        className="shrink-0 cursor-pointer border-l border-ink px-3 font-pixel text-[11px] uppercase leading-none text-ink outline-none transition-colors hover:bg-ink hover:text-panel focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink"
      >
        <span aria-live="polite">{copied ? "copied" : "copy"}</span>
      </button>
    </div>
  );
}
