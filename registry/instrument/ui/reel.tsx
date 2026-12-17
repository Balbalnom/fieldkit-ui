"use client";

import * as React from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export interface ReelProps extends Omit<React.SVGAttributes<SVGSVGElement>, "onChange"> {
  /** Position in seconds. The reel is controlled: pass `value` and update it in `onValueChange`. */
  value: number;
  onValueChange: (seconds: number) => void;
  /** Length in seconds. */
  duration: number;
  /** How many seconds one full turn scrubs. */
  secondsPerTurn?: number;
  /** Called with true when a scrub starts and false when it ends. */
  onScrubChange?: (scrubbing: boolean) => void;
  /** Space toggles play when the reel has focus. */
  onTogglePlay?: () => void;
  size?: number;
  label?: string;
}

export function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  const cs = Math.floor((s % 1) * 100);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}

/**
 * The hero dial: grab and turn to scrub through time. Angle, not distance, drives it.
 * While the parent advances `value` during playback the reel turns with it; under Reduce
 * Motion it holds still except while the person is scrubbing.
 */
export function Reel({
  value,
  onValueChange,
  duration,
  secondsPerTurn = 4,
  onScrubChange,
  onTogglePlay,
  size = 220,
  label = "scrub position",
  className,
  ...props
}: ReelProps) {
  const reduced = useReducedMotion();
  const [scrubbing, setScrubbing] = React.useState(false);
  const lastAngle = React.useRef(0);
  const shown = React.useRef(0);
  const c = 110;

  const clamp = (n: number) => Math.min(duration, Math.max(0, n));
  const target = (value / secondsPerTurn) * 360;
  if (!reduced || scrubbing) shown.current = target;

  const angleOf = (e: React.PointerEvent<SVGSVGElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    return (Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2)) * 180) / Math.PI;
  };
  const end = () => {
    if (!scrubbing) return;
    setScrubbing(false);
    onScrubChange?.(false);
  };

  return (
    <svg
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={duration}
      aria-valuenow={Number(value.toFixed(2))}
      aria-valuetext={formatTime(value)}
      width={size}
      height={size}
      viewBox="0 0 220 220"
      className={cn("block cursor-grab touch-none select-none rounded-full active:cursor-grabbing", className)}
      onPointerDown={(e) => {
        lastAngle.current = angleOf(e);
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.focus();
        setScrubbing(true);
        onScrubChange?.(true);
      }}
      onPointerMove={(e) => {
        if (!scrubbing) return;
        const a = angleOf(e);
        let d = a - lastAngle.current;
        if (d > 180) d -= 360;
        if (d < -180) d += 360;
        lastAngle.current = a;
        onValueChange(clamp(value + (d / 360) * secondsPerTurn));
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onKeyDown={(e) => {
        const steps: Record<string, number> = { ArrowRight: 0.1, ArrowUp: 0.1, ArrowLeft: -0.1, ArrowDown: -0.1 };
        if (e.key in steps) {
          e.preventDefault();
          onValueChange(clamp(value + steps[e.key] * (e.shiftKey ? 10 : 1)));
        } else if (e.key === "Home") {
          e.preventDefault();
          onValueChange(0);
        } else if (e.key === "End") {
          e.preventDefault();
          onValueChange(duration);
        } else if (e.key === " " && onTogglePlay) {
          e.preventDefault();
          onTogglePlay();
        }
      }}
      {...props}
    >
      <circle cx={c} cy={c} r={106} strokeWidth={1} className="fill-panel stroke-hairline" />
      <g transform={`rotate(${shown.current} ${c} ${c})`}>
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={c} cy={c} r={34 + i * 5} fill="none" strokeWidth={0.6} className="stroke-hairline" />
        ))}
        <line x1={c} y1={c - 30} x2={c} y2={c - 106} strokeWidth={1} className="stroke-ink-muted" />
        <circle cx={c + 70} cy={c + 30} r={3} className="fill-ink" />
      </g>
      <circle cx={c} cy={c} r={28} strokeWidth={1} className="fill-well stroke-hairline" />
      <circle cx={c} cy={c} r={4} className="fill-ink" />
    </svg>
  );
}
