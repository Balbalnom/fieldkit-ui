"use client";

import * as React from "react";
import { Switch as SwitchPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

/**
 * A hardware slide switch: a 1.5px ink frame, a square ink cap with 2px clearance on every side.
 * On fills the slot with accent; the frame and cap stay the same, so off and on mirror each other.
 */
export function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "peer relative inline-block h-6 w-11 shrink-0 cursor-pointer border-[1.5px] border-ink bg-well outline-none transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        "data-[state=checked]:bg-accent disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="absolute inset-y-0.5 left-0.5 block w-4 bg-ink transition-[left] data-[state=checked]:left-[calc(100%-18px)] data-[state=checked]:bg-ink-on-accent" />
    </SwitchPrimitive.Root>
  );
}
