"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export interface KnobProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label: string;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  unit?: string;
  variant?: "default" | "ink" | "accent";
  /** Diameter of the dial in px, ticks included. */
  size?: number;
}

const A0 = -135;
const A1 = 135;
const TICKS = 20;

const capClass = {
  default: "fill-panel stroke-ink",
  ink: "fill-ink stroke-ink",
  accent: "fill-accent stroke-accent",
};
const pointerClass = {
  default: "stroke-ink",
  ink: "stroke-panel",
  accent: "stroke-ink-on-accent",
};

function format(v: number, step: number) {
  return (step < 1 ? v.toFixed(1) : String(Math.round(v))).replace("-", "\u2212");
}

/**
 * Rotary encoder for one continuous value. Drag up/down (Shift = fine), scroll,
 * arrow keys (Shift = ×10), Page Up/Down, Home/End; double-click resets.
 */
export function Knob({
  label,
  min = 0,
  max = 100,
  step = 1,
  value: valueProp,
  defaultValue = min,
  onValueChange,
  unit = "",
  variant = "default",
  size = 64,
  className,
  ...props
}: KnobProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const value = valueProp ?? inner;
  const ref = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef<{ y: number; v: number } | null>(null);

  const set = React.useCallback(
    (n: number) => {
      const next = Math.min(max, Math.max(min, Math.round(n / step) * step));
      setInner(next);
      onValueChange?.(next);
    },
    [min, max, step, onValueChange]
  );

  // wheel needs a non-passive listener to stop the page scrolling
  const latest = React.useRef({ value, set, step });
  latest.current = { value, set, step };
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const { value, set, step } = latest.current;
      set(value - Math.sign(e.deltaY) * step);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const c = size / 2;
  const t = (value - min) / (max - min);
  const angle = A0 + (A1 - A0) * t;
  const pol = (r: number, a: number) => [c + r * Math.sin((a * Math.PI) / 180), c - r * Math.cos((a * Math.PI) / 180)];
  const k = size / 64;
  const [px1, py1] = pol(6 * k, angle);
  const [px2, py2] = pol(17 * k, angle);
  const text = `${format(value, step)}${unit ? " " + unit : ""}`;

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={text}
      className={cn("inline-grid cursor-ns-resize touch-none select-none justify-items-center gap-1", className)}
      onPointerDown={(e) => {
        drag.current = { y: e.clientY, v: value };
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.focus();
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        const px = e.shiftKey ? 600 : 150;
        set(drag.current.v + ((drag.current.y - e.clientY) / px) * (max - min));
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
      onDoubleClick={() => set(defaultValue)}
      onKeyDown={(e) => {
        const big = (max - min) / 10;
        const map: Record<string, number> = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: big, PageDown: -big };
        if (e.key in map) {
          e.preventDefault();
          const d = map[e.key];
          set(value + d * (e.shiftKey && Math.abs(d) === step ? 10 : 1));
        } else if (e.key === "Home") {
          e.preventDefault();
          set(min);
        } else if (e.key === "End") {
          e.preventDefault();
          set(max);
        }
      }}
      {...props}
    >
      <svg width={size} height={size} aria-hidden="true" className="overflow-visible">
        {Array.from({ length: TICKS + 1 }, (_, i) => {
          const a = A0 + ((A1 - A0) * i) / TICKS;
          const [x1, y1] = pol(29 * k, a);
          const [x2, y2] = pol((i % 5 ? 26 : 24) * k, a);
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={1}
              className={i / TICKS <= t + 1e-9 ? "stroke-ink" : "stroke-hairline"} />
          );
        })}
        <circle cx={c} cy={c} r={20 * k} strokeWidth={1.5} className={capClass[variant]} />
        <line x1={px1} y1={py1} x2={px2} y2={py2} strokeWidth={1.5} strokeLinecap="square" className={pointerClass[variant]} />
      </svg>
      <span className="font-mono text-[13px] font-medium tabular-nums">{text}</span>
      <span className="text-[13px] lowercase text-ink-muted">{label}</span>
    </div>
  );
}
