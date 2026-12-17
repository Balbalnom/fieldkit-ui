"use client";

import * as React from "react";
import { Slider as SliderPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

/**
 * A mixer fader: a recessed slot with the accent fill running inside it, and a solid ink cap
 * with one index line across it. Horizontal by default; pass orientation="vertical" for a
 * channel strip (give it a height).
 *
 * thumbAlignment="edge" keeps the cap under the pointer for the whole travel and stops it
 * jumping when you grab it off-centre.
 */
export function Fader({
  className,
  orientation = "horizontal",
  thumbAlignment = "edge",
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  const vertical = orientation === "vertical";
  const thumbs = (props.value ?? props.defaultValue ?? [0]).length;
  return (
    <SliderPrimitive.Root
      orientation={orientation}
      thumbAlignment={thumbAlignment}
      className={cn(
        "group/fader relative flex cursor-pointer touch-none select-none items-center",
        vertical ? "h-40 w-8 flex-col" : "h-8 w-full",
        "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        className={cn("relative grow overflow-hidden border border-hairline bg-well", vertical ? "w-1.5" : "h-1.5")}
      >
        <SliderPrimitive.Range className={cn("absolute bg-accent", vertical ? "w-full" : "h-full")} />
      </SliderPrimitive.Track>
      {Array.from({ length: thumbs }, (_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          aria-label={thumbs > 1 && ariaLabel ? `${ariaLabel} ${i + 1}` : ariaLabel}
          className={cn(
            "relative block cursor-grab bg-ink outline-none active:cursor-grabbing",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
            "after:absolute after:bg-panel after:content-['']",
            vertical
              ? "h-3.5 w-7 after:inset-x-1 after:top-1/2 after:h-0.5 after:-translate-y-1/2"
              : "h-7 w-3.5 after:inset-y-1 after:left-1/2 after:w-0.5 after:-translate-x-1/2"
          )}
        />
      ))}
    </SliderPrimitive.Root>
  );
}
