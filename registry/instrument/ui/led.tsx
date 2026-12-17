import * as React from "react";

import { cn } from "@/lib/utils";

export type LedColor = "accent" | "signal" | "ink";

export interface LedProps extends React.HTMLAttributes<HTMLSpanElement> {
  on?: boolean;
  color?: LedColor;
  size?: "sm" | "lg";
  /** Hard one-second blink. Stops under Reduce Motion. */
  blink?: boolean;
}

const lit: Record<LedColor, string> = {
  accent: "border-accent bg-accent",
  signal: "border-signal bg-signal",
  ink: "border-ink bg-ink",
};

/** A small round status lamp. Never the only carrier of meaning: pair it with a label. */
export function Led({ on = false, color = "accent", size = "sm", blink = false, className, ...props }: LedProps) {
  return (
    <span
      aria-hidden={props["aria-label"] ? undefined : true}
      className={cn(
        "inline-block shrink-0 rounded-full border",
        size === "lg" ? "size-3" : "size-2",
        on ? lit[color] : "border-hairline bg-well",
        on && blink && "animate-[iu-blink_1s_steps(1)_infinite]",
        className
      )}
      {...props}
    />
  );
}
