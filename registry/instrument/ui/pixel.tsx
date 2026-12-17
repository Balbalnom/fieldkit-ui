import * as React from "react";

import { cn } from "@/lib/utils";
import { icons, playback, settings, type Glyph, type IconName } from "@/registry/instrument/lib/tp7-glyphs";

function bits(g: Glyph) {
  const [w, , hex] = g;
  return hex.split(".").map((r) =>
    parseInt(r, 16).toString(2).padStart(r.length * 4, "0").slice(0, w)
  );
}

/** One SVG path of merged horizontal runs: crisp at any integer cell size. */
function glyphPath(g: Glyph, cell = 1) {
  let d = "";
  bits(g).forEach((row, y) => {
    for (const m of row.matchAll(/1+/g)) {
      const x = m.index ?? 0;
      const n = m[0].length;
      d += `M${x * cell} ${y * cell}h${n * cell}v${cell}h${-n * cell}z`;
    }
  });
  return d;
}

const allIcons: Record<string, Glyph> = { ...icons, ...settings, ...playback };

export interface PixelIconProps extends Omit<React.SVGAttributes<SVGSVGElement>, "name"> {
  name: IconName;
  /** Size of one pixel cell in CSS px. The kit is drawn at 2. */
  cell?: number;
  /** Accessible name. Leave out for a decorative icon next to visible text. */
  label?: string;
}

/** A TP-7 pixel icon in currentColor. */
export function PixelIcon({ name, cell = 2, label, className, ...props }: PixelIconProps) {
  const g = allIcons[name];
  if (!g) return null;
  const [w, h] = g;
  return (
    <svg
      width={w * cell}
      height={h * cell}
      viewBox={`0 0 ${w * cell} ${h * cell}`}
      shapeRendering="crispEdges"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("inline-block h-auto max-w-full shrink-0", className)}
      {...props}
    >
      <path fill="currentColor" d={glyphPath(g, cell)} />
    </svg>
  );
}
