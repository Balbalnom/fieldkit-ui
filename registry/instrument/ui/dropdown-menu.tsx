"use client";

import * as React from "react";
import { DropdownMenu as MenuPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

export const DropdownMenu = MenuPrimitive.Root;
export const DropdownMenuTrigger = MenuPrimitive.Trigger;
export const DropdownMenuGroup = MenuPrimitive.Group;
export const DropdownMenuRadioGroup = MenuPrimitive.RadioGroup;

export function DropdownMenuContent({ className, sideOffset = 4, align = "start", ...props }: React.ComponentProps<typeof MenuPrimitive.Content>) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Content
        sideOffset={sideOffset}
        align={align}
        className={cn("z-50 min-w-48 border border-ink bg-panel p-1 text-ink outline-none", className)}
        {...props}
      />
    </MenuPrimitive.Portal>
  );
}

const item =
  "group relative flex h-9 cursor-pointer select-none items-center gap-2 px-3 text-[15px] lowercase outline-none " +
  "data-[highlighted]:bg-ink data-[highlighted]:text-panel data-[disabled]:pointer-events-none data-[disabled]:opacity-40";

/** `destructive` adds a signal-red lamp; the text stays ink so contrast holds on every ground. */
export function DropdownMenuItem({
  className,
  destructive,
  children,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Item> & { destructive?: boolean }) {
  return (
    <MenuPrimitive.Item className={cn(item, destructive && "pl-7", className)} {...props}>
      {destructive && <span aria-hidden="true" className="absolute left-2.5 size-2 rounded-full bg-signal" />}
      {children}
    </MenuPrimitive.Item>
  );
}

export function DropdownMenuCheckboxItem({ className, children, ...props }: React.ComponentProps<typeof MenuPrimitive.CheckboxItem>) {
  return (
    <MenuPrimitive.CheckboxItem className={cn(item, "pl-7", className)} {...props}>
      <MenuPrimitive.ItemIndicator className="absolute left-2.5 font-pixel text-[11px]">&#10003;</MenuPrimitive.ItemIndicator>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

export function DropdownMenuRadioItem({ className, children, ...props }: React.ComponentProps<typeof MenuPrimitive.RadioItem>) {
  return (
    <MenuPrimitive.RadioItem className={cn(item, "pl-7", className)} {...props}>
      <MenuPrimitive.ItemIndicator className="absolute left-2.5 size-2 rounded-full bg-accent group-data-[highlighted]:bg-panel" />
      {children}
    </MenuPrimitive.RadioItem>
  );
}

export function DropdownMenuLabel({ className, ...props }: React.ComponentProps<typeof MenuPrimitive.Label>) {
  return <MenuPrimitive.Label className={cn("px-3 py-1.5 font-mono text-[11px] font-medium text-ink-muted", className)} {...props} />;
}

export function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<typeof MenuPrimitive.Separator>) {
  return <MenuPrimitive.Separator className={cn("my-1 h-px bg-hairline", className)} {...props} />;
}

/** Keyboard shortcut, right-aligned in micro mono. */
export function DropdownMenuShortcut({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("ml-auto pl-4 font-mono text-[11px] font-medium normal-case opacity-70", className)} {...props} />;
}
