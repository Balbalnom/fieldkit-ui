"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

function pages(current: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, current - 1, current, current + 1].filter((p) => p >= 1 && p <= total));
  const sorted = [...set].sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    if (i && p - sorted[i - 1] > 1) out.push("gap");
    out.push(p);
  });
  return out;
}

/** Numbered square keys; the current page is filled with ink. Page numbers are mono. */
export function Pagination({
  page,
  total,
  onPageChange,
  className,
}: {
  page: number;
  total: number;
  onPageChange: (page: number) => void;
  className?: string;
}) {
  const key =
    "grid h-9 min-w-9 cursor-pointer place-items-center border border-hairline bg-panel px-2 font-mono text-[13px] font-medium text-ink outline-none " +
    "hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <nav aria-label="pagination" className={cn("flex flex-wrap items-center gap-1", className)}>
      <button className={key} disabled={page <= 1} onClick={() => onPageChange(page - 1)} aria-label="previous page">
        &#8592;
      </button>
      {pages(page, total).map((p, i) =>
        p === "gap" ? (
          <span key={`g${i}`} className="px-1 font-mono text-[13px] text-ink-muted">
            &#8230;
          </span>
        ) : (
          <button
            key={p}
            aria-current={p === page ? "page" : undefined}
            onClick={() => onPageChange(p)}
            className={cn(key, p === page && "border-ink bg-ink text-panel")}
          >
            {String(p).padStart(2, "0")}
          </button>
        )
      )}
      <button className={key} disabled={page >= total} onClick={() => onPageChange(page + 1)} aria-label="next page">
        &#8594;
      </button>
    </nav>
  );
}
