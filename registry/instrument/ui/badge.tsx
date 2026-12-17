import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex h-6 items-center gap-1.5 whitespace-nowrap border px-2 font-mono text-[11px] font-medium lowercase leading-none",
  {
    variants: {
      variant: {
        default: "border-ink text-ink",
        solid: "border-ink bg-ink text-panel",
        accent: "border-accent bg-accent text-ink-on-accent",
        muted: "border-hairline bg-well text-ink",
        /** live / recording / error: an ink tag led by a red lamp */
        signal: "border-ink text-ink before:size-1.5 before:rounded-full before:bg-signal before:content-['']",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

/** A square tag: categories, statuses, counts. */
export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
