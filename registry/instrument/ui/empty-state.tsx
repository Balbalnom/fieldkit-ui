import * as React from "react";

import { cn } from "@/lib/utils";

/** Nothing here yet: a pixel glyph on a small black screen, one lowercase line, an optional action. */
export function EmptyState({
  glyph = "--",
  title,
  description,
  action,
  className,
}: {
  glyph?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid justify-items-center gap-3 border border-hairline bg-panel px-element py-panel text-center", className)}>
      <span aria-hidden="true" className="grid h-12 min-w-16 place-items-center bg-screen px-3 font-pixel text-[16.5px] uppercase text-screen-ink">
        {glyph}
      </span>
      <p className="text-[15px] lowercase text-ink">{title}</p>
      {description && <p className="max-w-[44ch] text-[13px] text-ink-muted">{description}</p>}
      {action}
    </div>
  );
}
