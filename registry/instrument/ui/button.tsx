import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 cursor-pointer items-center gap-2 border-[1.5px] px-element font-pixel text-[16.5px] uppercase leading-none transition-colors disabled:cursor-not-allowed disabled:opacity-40",
  {
    variants: {
      variant: {
        default: "border-ink bg-panel text-ink hover:bg-ink hover:text-panel",
        solid: "border-ink bg-ink text-panel hover:bg-panel hover:text-ink",
        accent: "border-accent bg-accent text-ink-on-accent hover:border-ink hover:bg-ink hover:text-panel",
        ghost: "border-transparent bg-transparent text-ink hover:border-ink",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

/** Square, hairline-outlined action with a pixel readout label (Departure Mono, uppercase). One `accent` per view. */
export function Button({ className, variant, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export { buttonVariants };
