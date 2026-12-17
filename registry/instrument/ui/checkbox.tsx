"use client";

import * as React from "react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

/** 18px square box: ink outline, ink fill with a pixel tick when checked. */
export function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        "peer grid size-[18px] shrink-0 cursor-pointer place-items-center border-[1.5px] border-ink bg-panel text-panel outline-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        "data-[state=checked]:bg-ink data-[state=indeterminate]:bg-ink disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="font-pixel text-[11px] leading-none">
        {props.checked === "indeterminate" ? "\u2013" : "\u2713"}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
