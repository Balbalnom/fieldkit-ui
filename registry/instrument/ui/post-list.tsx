import * as React from "react";

import { cn } from "@/lib/utils";
import { Badge } from "@/registry/instrument/ui/badge";

export interface PostSummary {
  href: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  excerpt?: string;
  tags?: string[];
  readingMinutes?: number;
}

function stamp(iso: string) {
  // 2026-12-16 -> 16.12.26, like a date on a tape label
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y?.slice(2)}`;
}

/** Blog index: one hairline row per post with a mono date, a light title, an excerpt and tags. */
export function PostList({
  posts,
  className,
  renderLink,
}: {
  posts: PostSummary[];
  className?: string;
  /** Swap in your router's Link. Defaults to <a>. */
  renderLink?: (post: PostSummary, children: React.ReactNode, className: string) => React.ReactNode;
}) {
  return (
    <ol className={cn("grid border-t border-hairline", className)}>
      {posts.map((p) => {
        const title = <span className="text-2xl font-light leading-[1.15] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{p.title}</span>;
        const linkClass = "group text-ink no-underline outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";
        return (
          <li key={p.href} className="grid gap-2 border-b border-hairline py-group md:grid-cols-[120px_minmax(0,1fr)] md:gap-x-group">
            <time dateTime={p.date} className="pt-1.5 font-mono text-[13px] font-medium tabular-nums text-ink-muted">
              {stamp(p.date)}
            </time>
            <div className="grid gap-2">
              {renderLink ? renderLink(p, title, linkClass) : <a href={p.href} className={linkClass}>{title}</a>}
              {p.excerpt && <p className="max-w-[68ch] text-[15px] text-ink-muted">{p.excerpt}</p>}
              {p.tags?.length || p.readingMinutes ? (
                <div className="flex flex-wrap items-center gap-1.5">
                  {p.tags?.map((t) => (
                    <Badge key={t} variant="muted">
                      {t}
                    </Badge>
                  ))}
                  {p.readingMinutes && <span className="ml-1 font-mono text-[11px] font-medium text-ink-muted">{p.readingMinutes} min</span>}
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
