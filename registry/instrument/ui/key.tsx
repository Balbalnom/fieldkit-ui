"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Led, type LedColor } from "@/registry/instrument/ui/led";

export interface KeyProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  variant?: "default" | "accent" | "ink";
  /** Printed number in the top-left corner. */
  number?: React.ReactNode;
  /** Show a status LED in the top-right corner; lit while pressed. */
  led?: LedColor;
  /** Make the key latch. Controlled with `pressed`, or uncontrolled with `defaultPressed`. */
  toggle?: boolean;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

const variants = {
  default: "border-hairline bg-well text-ink",
  accent: "border-accent bg-accent text-ink-on-accent",
  ink: "border-ink bg-ink text-panel",
};

/** A 56px physical key with a pixel glyph, optional number and LED. Latching keys use aria-pressed. */
export function Key({
  variant = "default",
  number,
  led,
  toggle = false,
  pressed: pressedProp,
  defaultPressed = false,
  onPressedChange,
  onClick,
  className,
  children,
  type = "button",
  ...props
}: KeyProps) {
  const [inner, setInner] = React.useState(defaultPressed);
  const pressed = pressedProp ?? inner;

  return (
    <button
      type={type}
      aria-pressed={toggle ? pressed : undefined}
      onClick={(e) => {
        onClick?.(e);
        if (toggle && !e.defaultPrevented) {
          setInner(!pressed);
          onPressedChange?.(!pressed);
        }
      }}
      className={cn(
        "relative grid size-14 cursor-pointer place-items-center rounded-key border p-1 transition-transform duration-75 active:translate-y-px",
        variants[variant],
        toggle && pressed && "border-[1.5px] border-ink",
        className
      )}
      {...props}
    >
      {number !== undefined && (
        <span className="absolute left-[5px] top-[3px] font-mono text-[11px] font-medium opacity-70">{number}</span>
      )}
      {led && <Led color={led} on={toggle ? pressed : false} className="absolute right-[5px] top-[5px]" />}
      <span className="font-pixel text-[16.5px] leading-none">{children}</span>
    </button>
  );
}
