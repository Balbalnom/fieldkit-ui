import * as React from "react";

import { cn } from "@/lib/utils";

/** A panel with a hairline edge. No radius, no shadow. */
export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("grid content-start border border-hairline bg-panel text-ink", className)} {...props} />;
}

/** Title on the left, an optional micro label or action on the right, hairline underneath. */
export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-wrap items-center gap-x-element gap-y-1 border-b border-hairline px-element py-3", className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("mr-auto text-[15px] font-normal lowercase leading-tight", className)} {...props} />;
}

/** Small mono tag for the header's right side: a range, a unit, a count. */
export function CardMeta({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("font-mono text-[11px] font-medium text-ink-muted", className)} {...props} />;
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-element", className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-wrap items-center gap-2 border-t border-hairline px-element py-3", className)} {...props} />;
}
