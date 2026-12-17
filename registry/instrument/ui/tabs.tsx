"use client";

import * as React from "react";
import { Tabs as TabsPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

export const Tabs = TabsPrimitive.Root;

/** A segmented control: one ink-framed row, the active segment filled with ink. */
export function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List className={cn("inline-flex border-[1.5px] border-ink", className)} {...props} />;
}

export function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "h-9 cursor-pointer border-l border-ink px-4 text-[13px] lowercase text-ink outline-none first:border-l-0",
        "hover:bg-well focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink",
        "data-[state=active]:bg-ink data-[state=active]:text-panel data-[state=active]:focus-visible:outline-panel",
        "disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content className={cn("pt-element outline-none", className)} {...props} />;
}
