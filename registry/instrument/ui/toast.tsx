"use client";

import * as React from "react";
import { Toast as ToastPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

type Tone = "default" | "accent" | "signal";
type ToastData = { id: number; title: string; description?: string; tone?: Tone };

let counter = 0;
const listeners = new Set<(t: ToastData) => void>();

/** Show a toast from anywhere: toast({ title: "saved", description: "draft 04" }). Needs <Toaster /> mounted once. */
export function toast(t: Omit<ToastData, "id">) {
  const data = { ...t, id: ++counter };
  listeners.forEach((l) => l(data));
}

const lamp: Record<Tone, string> = { default: "bg-screen-ink", accent: "bg-accent", signal: "bg-signal" };

/** Toasts look like a message on the device screen: black, pixel title, mono body, a status lamp. */
export function Toaster({ duration = 4000 }: { duration?: number }) {
  const [items, setItems] = React.useState<ToastData[]>([]);
  React.useEffect(() => {
    const add = (t: ToastData) => setItems((xs) => [...xs.slice(-2), t]);
    listeners.add(add);
    return () => void listeners.delete(add);
  }, []);

  return (
    <ToastPrimitive.Provider duration={duration} swipeDirection="right">
      {items.map((t) => (
        <ToastPrimitive.Root
          key={t.id}
          onOpenChange={(open) => !open && setItems((xs) => xs.filter((x) => x.id !== t.id))}
          className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-2.5 gap-y-1 border border-hairline bg-screen px-3 py-2.5 text-screen-ink data-[state=open]:animate-[iu-fade_120ms_ease-out]"
        >
          <span aria-hidden="true" className={cn("mt-1 size-2 rounded-full", lamp[t.tone ?? "default"])} />
          <div className="grid gap-1">
            <ToastPrimitive.Title className="font-pixel text-[16.5px] uppercase leading-none">{t.title}</ToastPrimitive.Title>
            {t.description && (
              <ToastPrimitive.Description className="font-mono text-[11px] font-medium leading-snug text-screen-ink/80">
                {t.description}
              </ToastPrimitive.Description>
            )}
          </div>
          <ToastPrimitive.Close aria-label="dismiss" className="cursor-pointer font-pixel text-[16.5px] leading-none text-screen-ink/70 hover:text-screen-ink">
            &#215;
          </ToastPrimitive.Close>
        </ToastPrimitive.Root>
      ))}
      <ToastPrimitive.Viewport className="fixed bottom-4 right-4 z-[100] grid w-[min(360px,calc(100%-2rem))] gap-2 outline-none" />
    </ToastPrimitive.Provider>
  );
}
