"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/* Instrument charts: hand-drawn SVG, hairline axes, mono labels, ink marks and one accent.
   Every chart also renders its data as a visually hidden table for screen readers. */

export interface Datum {
  label: string;
  value: number;
}

function useWidth<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);
  const [width, setWidth] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.floor(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

const defaultFormat = (v: number) =>
  Math.abs(v) >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : String(Math.round(v * 10) / 10);

function SrTable({ title, rows, unit }: { title: string; rows: { label: string; values: (string | number)[] }[]; unit?: string }) {
  return (
    <table className="sr-only">
      <caption>{title}</caption>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">{r.label}</th>
            {r.values.map((v, i) => (
              <td key={i}>
                {v}
                {unit ? ` ${unit}` : ""}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Tip({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
  return (
    <div
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap bg-screen px-2 py-1 font-mono text-[11px] font-medium text-screen-ink"
      style={{ left: x, top: y - 8 }}
    >
      {children}
    </div>
  );
}

const PAD = { top: 12, right: 8, bottom: 26, left: 40 };

function Grid({ w, h, max, ticks, format }: { w: number; h: number; max: number; ticks: number; format: (v: number) => string }) {
  return (
    <g>
      {Array.from({ length: ticks + 1 }, (_, i) => {
        const v = (max / ticks) * i;
        const y = PAD.top + (h - PAD.top - PAD.bottom) * (1 - v / max);
        return (
          <g key={i}>
            <line x1={PAD.left} x2={w - PAD.right} y1={y} y2={y} strokeWidth={1} className={i === 0 ? "stroke-ink" : "stroke-hairline"} />
            <text x={PAD.left - 8} y={y} dy="0.32em" textAnchor="end" className="fill-ink-muted font-mono text-[11px] font-medium">
              {format(v)}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export interface BarChartProps {
  data: Datum[];
  title: string;
  height?: number;
  unit?: string;
  /** Which bar to light in accent. Defaults to the last one (the current period). Pass -1 for none. */
  highlight?: number;
  format?: (v: number) => string;
  className?: string;
}

/** Columns in ink with one accent bar. Hover or focus a bar for its value. */
export function BarChart({ data, title, height = 220, unit, highlight, format = defaultFormat, className }: BarChartProps) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [hover, setHover] = React.useState<number | null>(null);
  const hi = highlight ?? data.length - 1;
  const max = niceMax(Math.max(...data.map((d) => d.value)));
  const plotW = Math.max(0, w - PAD.left - PAD.right);
  const plotH = height - PAD.top - PAD.bottom;
  const band = data.length ? plotW / data.length : 0;
  const barW = Math.max(2, band * 0.6);
  const every = Math.max(1, Math.ceil(data.length / Math.max(1, Math.floor(plotW / 44))));

  return (
    <figure ref={ref} className={cn("relative m-0 w-full", className)}>
      {w > 0 && (
        <svg width={w} height={height} role="img" aria-label={title} onMouseLeave={() => setHover(null)}>
          <Grid w={w} h={height} max={max} ticks={4} format={format} />
          {data.map((d, i) => {
            const bh = (d.value / max) * plotH;
            const x = PAD.left + band * i + (band - barW) / 2;
            return (
              <g key={d.label} onMouseEnter={() => setHover(i)}>
                <rect x={PAD.left + band * i} y={PAD.top} width={band} height={plotH} fill="transparent" />
                <rect
                  x={x}
                  y={PAD.top + plotH - bh}
                  width={barW}
                  height={bh}
                  className={i === hi ? "fill-accent" : hover === i ? "fill-ink-muted" : "fill-ink"}
                />
                {i % every === 0 && (
                  <text x={x + barW / 2} y={height - 8} textAnchor="middle" className="fill-ink-muted font-mono text-[11px] font-medium">
                    {d.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      )}
      {hover !== null && w > 0 && (
        <Tip x={PAD.left + band * hover + band / 2} y={PAD.top + plotH - (data[hover].value / max) * plotH}>
          {data[hover].label} · {format(data[hover].value)}
          {unit ? ` ${unit}` : ""}
        </Tip>
      )}
      <SrTable title={title} unit={unit} rows={data.map((d) => ({ label: d.label, values: [d.value] }))} />
    </figure>
  );
}

export interface Series {
  name: string;
  values: number[];
}

export interface LineChartProps {
  labels: string[];
  /** One or two series. The first is drawn in ink, the second in muted ink. */
  series: Series[];
  title: string;
  height?: number;
  unit?: string;
  format?: (v: number) => string;
  className?: string;
}

/** 1.5px ink lines on hairline gridlines; a hairline crosshair and black chip on hover. */
export function LineChart({ labels, series, title, height = 220, unit, format = defaultFormat, className }: LineChartProps) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [hover, setHover] = React.useState<number | null>(null);
  const max = niceMax(Math.max(...series.flatMap((s) => s.values)));
  const plotW = Math.max(0, w - PAD.left - PAD.right);
  const plotH = height - PAD.top - PAD.bottom;
  const n = labels.length;
  const x = (i: number) => PAD.left + (n <= 1 ? plotW / 2 : (plotW * i) / (n - 1));
  const y = (v: number) => PAD.top + plotH * (1 - v / max);
  const every = Math.max(1, Math.ceil(n / Math.max(1, Math.floor(plotW / 56))));
  const tones = ["stroke-ink", "stroke-ink-muted"];

  return (
    <figure ref={ref} className={cn("relative m-0 w-full", className)}>
      {series.length > 1 && (
        <figcaption className="mb-2 flex flex-wrap gap-element font-mono text-[11px] font-medium text-ink-muted">
          {series.map((s, i) => (
            <span key={s.name} className="inline-flex items-center gap-1.5">
              <svg width="16" height="2" aria-hidden="true">
                <line x1="0" x2="16" y1="1" y2="1" strokeWidth={i ? 1 : 1.5} className={tones[i]} />
              </svg>
              {s.name}
            </span>
          ))}
        </figcaption>
      )}
      {w > 0 && (
        <svg
          width={w}
          height={height}
          role="img"
          aria-label={title}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const i = Math.round(((e.clientX - r.left - PAD.left) / plotW) * (n - 1));
            setHover(Math.min(n - 1, Math.max(0, i)));
          }}
          onMouseLeave={() => setHover(null)}
        >
          <Grid w={w} h={height} max={max} ticks={4} format={format} />
          {labels.map((l, i) =>
            i % every === 0 ? (
              <text key={l + i} x={x(i)} y={height - 8} textAnchor="middle" className="fill-ink-muted font-mono text-[11px] font-medium">
                {l}
              </text>
            ) : null
          )}
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={PAD.top + plotH} strokeWidth={1} className="stroke-hairline" />}
          {series.slice(0, 2).map((s, si) => (
            <g key={s.name}>
              <polyline
                fill="none"
                strokeWidth={si ? 1 : 1.5}
                strokeLinejoin="miter"
                className={tones[si]}
                points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
              />
              {hover !== null && (
                <rect x={x(hover) - 3} y={y(s.values[hover]) - 3} width={6} height={6} className={si ? "fill-ink-muted" : "fill-accent"} />
              )}
            </g>
          ))}
        </svg>
      )}
      {hover !== null && w > 0 && (
        <Tip x={x(hover)} y={y(Math.max(...series.map((s) => s.values[hover])))}>
          {labels[hover]} · {series.map((s) => format(s.values[hover])).join(" / ")}
          {unit ? ` ${unit}` : ""}
        </Tip>
      )}
      <SrTable title={title} unit={unit} rows={labels.map((l, i) => ({ label: l, values: series.map((s) => s.values[i]) }))} />
    </figure>
  );
}

/** A tiny trend line for stat tiles: ink line, the latest value marked with an accent square. */
export function Sparkline({
  values,
  width = 120,
  height = 28,
  label,
  className,
}: {
  values: number[];
  width?: number;
  height?: number;
  label: string;
  className?: string;
}) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => [2 + ((width - 4) * i) / Math.max(1, values.length - 1), 2 + (height - 4) * (1 - (v - min) / span)]);
  const [lx, ly] = pts[pts.length - 1] ?? [0, 0];
  return (
    <svg width={width} height={height} role="img" aria-label={label} className={cn("block overflow-visible", className)}>
      <polyline fill="none" strokeWidth={1.5} className="stroke-ink" points={pts.map((p) => p.join(",")).join(" ")} />
      <rect x={lx - 2.5} y={ly - 2.5} width={5} height={5} className="fill-accent" />
    </svg>
  );
}
