import * as React from "react";

import { cn } from "@/lib/utils";

/** OLED-style screen: black glass, white pixel type, uppercase. Same in both themes. */
export function Display({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "grid gap-1.5 border border-hairline bg-screen px-3 py-2.5 font-pixel uppercase leading-none text-screen-ink",
        className
      )}
      {...props}
    />
  );
}

export interface DisplayLineProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: "lg" | "sm";
  dim?: boolean;
}

/** One line of the display: `lg` is the 33px main readout, `sm` a 16.5px secondary line (3× and 1.5× the font's 11px grid). */
export function DisplayLine({ size = "sm", dim, className, ...props }: DisplayLineProps) {
  return (
    <span
      className={cn(
        size === "lg" ? "text-[33px]" : "flex items-center gap-2 text-[16.5px]",
        dim && "text-screen-dim",
        className
      )}
      {...props}
    />
  );
}

/** A short inverted tag: a take letter, a time signature. */
export function DisplayChip({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("bg-screen-ink px-1 pb-0.5 pt-px text-[11px] text-screen", className)} {...props} />;
}

export interface DisplayMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Level from 0 to 1. */
  level: number;
  cells?: number;
}

/** One channel of a segmented level meter. Decorative: aria-hidden. */
export function DisplayMeter({ level, cells = 24, className, ...props }: DisplayMeterProps) {
  const lit = Math.round(Math.min(1, Math.max(0, level)) * cells);
  return (
    <div
      aria-hidden="true"
      className={cn("grid h-1.5 gap-0.5", className)}
      style={{ gridTemplateColumns: `repeat(${cells}, minmax(0, 1fr))` }}
      {...props}
    >
      {Array.from({ length: cells }, (_, i) => (
        <i key={i} className={i < lit ? "bg-screen-ink" : "bg-screen-dim"} />
      ))}
    </div>
  );
}
