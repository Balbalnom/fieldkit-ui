import * as React from "react";

import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  href?: string;
}

/** Lowercase trail separated by muted slashes. The last crumb is the current page. */
export function Breadcrumb({
  items,
  className,
  renderLink,
}: {
  items: Crumb[];
  className?: string;
  /** Swap in your router's Link. Defaults to <a>. */
  renderLink?: (crumb: Crumb, className: string) => React.ReactNode;
}) {
  const link = "text-ink-muted no-underline hover:text-ink";
  return (
    <nav aria-label="breadcrumb" className={cn("text-[13px] lowercase", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              {last || !c.href ? (
                <span aria-current={last ? "page" : undefined} className="text-ink">
                  {c.label}
                </span>
              ) : renderLink ? (
                renderLink(c, link)
              ) : (
                <a href={c.href} className={link}>
                  {c.label}
                </a>
              )}
              {!last && <span aria-hidden="true" className="text-hairline">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
