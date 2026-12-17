import * as React from "react";

import { cn } from "@/lib/utils";

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: React.ReactNode;
  unit?: string;
  /** Change since the last period, e.g. 12.4 or -3. Shown with a pixel arrow; never colour alone. */
  delta?: number;
  deltaSuffix?: string;
  /** Mark a fall as good (e.g. bounce rate), so the delta is described correctly. */
  lowerIsBetter?: boolean;
  /** An optional sparkline or meter under the number. */
  children?: React.ReactNode;
}

/** A dashboard number: lowercase label, big light figure, mono delta. */
export function Stat({ label, value, unit, delta, deltaSuffix = "%", lowerIsBetter, className, children, ...props }: StatProps) {
  const up = (delta ?? 0) > 0;
  const good = delta === undefined || delta === 0 ? undefined : up !== !!lowerIsBetter;
  return (
    <div className={cn("grid content-start gap-1.5 border border-hairline bg-panel p-element", className)} {...props}>
      <span className="text-[13px] lowercase text-ink-muted">{label}</span>
      <span className="flex items-baseline gap-1.5">
        <span className="text-[40px] font-light leading-none tracking-[-0.01em] tabular-nums">{value}</span>
        {unit && <span className="font-mono text-[13px] font-medium text-ink-muted">{unit}</span>}
      </span>
      {delta !== undefined && (
        <span className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink">
          <span aria-hidden="true" className={cn("font-pixel", good === false && "text-signal")}>
            {delta === 0 ? "\u25AC" : up ? "\u25B2" : "\u25BC"}
          </span>
          <span>
            {up ? "+" : delta < 0 ? "\u2212" : ""}
            {Math.abs(delta)}
            {deltaSuffix}
          </span>
          <span className="sr-only">{good === undefined ? "no change" : good ? "improved" : "worse"}</span>
        </span>
      )}
      {children && <div className="pt-1.5">{children}</div>}
    </div>
  );
}
