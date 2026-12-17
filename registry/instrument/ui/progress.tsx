"use client";

import * as React from "react";
import { Progress as ProgressPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

/** A segmented meter, like the level meter on the display but on panel: lit cells ink (or accent), unlit cells well. */
export function Progress({
  value = 0,
  max = 100,
  cells = 20,
  tone = "ink",
  className,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & { cells?: number; tone?: "ink" | "accent" }) {
  const v = value ?? 0;
  const lit = Math.round((Math.min(max, Math.max(0, v)) / max) * cells);
  return (
    <ProgressPrimitive.Root
      value={v}
      max={max}
      className={cn("grid h-2 w-full gap-0.5", className)}
      style={{ gridTemplateColumns: `repeat(${cells}, minmax(0, 1fr))` }}
      {...props}
    >
      {Array.from({ length: cells }, (_, i) => (
        <span key={i} className={i < lit ? (tone === "accent" ? "bg-accent" : "bg-ink") : "bg-well"} />
      ))}
    </ProgressPrimitive.Root>
  );
}
