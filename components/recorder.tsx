"use client";

import * as React from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Display, DisplayChip, DisplayLine, DisplayMeter } from "@/registry/instrument/ui/display";
import { Key } from "@/registry/instrument/ui/key";
import { Knob } from "@/registry/instrument/ui/knob";
import { Led } from "@/registry/instrument/ui/led";
import { Reel, formatTime } from "@/registry/instrument/ui/reel";

const DURATION = 180;

/** A small field-recorder face built only from registry pieces. Demo state, no audio. */
export function Recorder() {
  const reduced = useReducedMotion();
  const [time, setTime] = React.useState(1.37);
  const [playing, setPlaying] = React.useState(false);
  const [recording, setRecording] = React.useState(false);
  const [scrubbing, setScrubbing] = React.useState(false);
  const [levels, setLevels] = React.useState([0.55, 0.48]);
  const [gain, setGain] = React.useState(-6);
  // transport clock
  React.useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setTime((t) => {
        const next = Math.min(DURATION, t + dt);
        if (next >= DURATION) setPlaying(false);
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // fake meter while running; frozen under Reduce Motion
  React.useEffect(() => {
    if (reduced || !(playing || recording)) return;
    const id = setInterval(() => {
      setLevels((ls) => ls.map((l) => Math.min(0.95, Math.max(0.15, l + (Math.random() - 0.5) * 0.25))));
    }, 120);
    return () => clearInterval(id);
  }, [reduced, playing, recording]);

  const state = scrubbing ? "SCRUB" : recording ? "REC" : playing ? "PLAY" : "STOP";

  return (
    <section aria-label="recorder demo" className="grid gap-group">
      <h2 className="text-2xl font-light leading-[1.15]">recorder</h2>

      <div className="flex flex-wrap items-center gap-panel border border-hairline bg-panel p-element sm:p-panel">
        <Reel
          value={time}
          onValueChange={setTime}
          duration={DURATION}
          onScrubChange={setScrubbing}
          onTogglePlay={() => setPlaying((p) => !p)}
        />

        <div className="grid min-w-[240px] flex-1 gap-element">
          <Display className="max-w-[360px]" aria-label={`${state}, ${formatTime(time)}`}>
            <DisplayLine>
              <span className={recording ? "text-signal" : "text-screen-dim"}>&#9679;</span>
              <span>REC</span>
              <span className="ml-auto text-screen-dim">48K</span>
            </DisplayLine>
            <DisplayLine size="lg">{state}</DisplayLine>
            <DisplayLine>
              <span className="tabular-nums">{formatTime(time)}</span>
              <DisplayChip>04</DisplayChip>
              <span className="text-screen-dim">/ 03:00</span>
            </DisplayLine>
            <DisplayMeter level={playing || recording ? levels[0] : 0} />
            <DisplayMeter level={playing || recording ? levels[1] : 0} />
          </Display>

          <div className="flex flex-wrap items-end gap-group">
            <div className="flex gap-2">
              <Key toggle pressed={playing} onPressedChange={setPlaying} led="accent" aria-label="play">
                &#9654;
              </Key>
              <Key aria-label="return to start" onClick={() => setTime(0)}>
                &#9664;&#9664;
              </Key>
              <Key
                variant="accent"
                toggle
                pressed={recording}
                onPressedChange={(on) => {
                  setRecording(on);
                  if (on) setPlaying(true);
                }}
                aria-label="memo record"
              >
                M
              </Key>
            </div>
            <Knob label="gain" min={-24} max={24} step={0.5} value={gain} onValueChange={setGain} defaultValue={-6} unit="dB" />
            <span className="inline-flex items-center gap-2">
              <Led on={recording} color="signal" size="lg" blink={recording} />
              <span className="text-[13px] lowercase text-ink-muted">{recording ? "recording" : "standby"}</span>
            </span>
          </div>
          <p className="font-mono text-[11px] font-medium text-ink-muted">grab the reel to scrub · one turn = 4 s · space plays</p>
        </div>
      </div>
    </section>
  );
}
