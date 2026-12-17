"use client";

import * as React from "react";

import { REGISTRY } from "@/components/install-command";

import { Button } from "@/registry/instrument/ui/button";
import { Display, DisplayChip, DisplayLine } from "@/registry/instrument/ui/display";
import { Key } from "@/registry/instrument/ui/key";
import { Knob } from "@/registry/instrument/ui/knob";
import { Led } from "@/registry/instrument/ui/led";

const items: { name: string; install: string; demo: React.ReactNode }[] = [
  {
    name: "button",
    install: "button",
    demo: (
      <div className="flex flex-wrap gap-2">
        <Button>export</Button>
        <Button variant="solid">bounce</Button>
        <Button variant="accent">record</Button>
        <Button variant="ghost">cancel</Button>
        <Button disabled>locked</Button>
      </div>
    ),
  },
  {
    name: "key",
    install: "key",
    demo: (
      <div className="flex flex-wrap gap-2">
        <Key variant="accent" aria-label="memo">M</Key>
        <Key toggle led="signal" aria-label="arm">&#9679;</Key>
        <Key toggle defaultPressed led="accent" aria-label="loop">&#8635;</Key>
        {[1, 2, 3].map((n) => (
          <Key key={n} toggle number={n} led="accent" aria-label={`track ${n}`} />
        ))}
        <Key variant="ink" toggle number={4} led="accent" aria-label="track 4" />
      </div>
    ),
  },
  {
    name: "led",
    install: "led",
    demo: (
      <div className="flex flex-wrap items-center gap-group text-[13px] lowercase text-ink-muted">
        <span className="inline-flex items-center gap-2"><Led /> off</span>
        <span className="inline-flex items-center gap-2"><Led on /> on</span>
        <span className="inline-flex items-center gap-2"><Led on color="ink" /> armed</span>
        <span className="inline-flex items-center gap-2"><Led on color="signal" size="lg" blink /> recording</span>
      </div>
    ),
  },
  {
    name: "knob",
    install: "knob",
    demo: (
      <div className="flex flex-wrap gap-panel">
        <Knob label="tone" defaultValue={62} unit="%" />
        <Knob label="tempo" min={40} max={240} defaultValue={120} unit="bpm" variant="ink" />
        <Knob label="mix" defaultValue={30} unit="%" variant="accent" />
      </div>
    ),
  },
  {
    name: "display",
    install: "display",
    demo: (
      <Display className="w-[150px]">
        <DisplayLine dim>TEMPO</DisplayLine>
        <DisplayLine size="lg">120</DisplayLine>
        <DisplayLine>
          BPM<DisplayChip className="ml-auto">4/4</DisplayChip>
        </DisplayLine>
      </Display>
    ),
  },
];

export function Specimens() {
  return (
    <section aria-label="components" className="grid gap-group">
      <h2 className="text-2xl font-light leading-[1.15]">components</h2>
      <div className="grid border-t border-hairline">
        {items.map((it) => (
          <div key={it.name} className="grid gap-element border-b border-hairline py-group md:grid-cols-[200px_minmax(0,1fr)]">
            <div className="grid content-start gap-1">
              <span className="text-[15px]">{it.name}</span>
              <code className="font-mono text-[11px] font-medium text-ink-muted">
                npx shadcn add <span className="whitespace-nowrap">{REGISTRY}/{it.install}</span>
              </code>
            </div>
            {it.demo}
          </div>
        ))}
      </div>
    </section>
  );
}
