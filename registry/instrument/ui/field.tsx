"use client";

import * as React from "react";
import { Label as LabelPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

/** Stacks a label, a control, and a hint or error. */
export function Field({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("grid gap-1.5", className)} {...props} />;
}

/** Lowercase 13px label. */
export function Label({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      className={cn("text-[13px] lowercase leading-tight text-ink peer-disabled:opacity-40", className)}
      {...props}
    />
  );
}

/** Help text under a control, in micro mono. */
export function FieldHint({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("font-mono text-[11px] font-medium text-ink-muted", className)} {...props} />;
}

/** Error text: ink text led by a signal-red lamp, so the message never depends on red text alone. */
export function FieldError({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  if (!children) return null;
  return (
    <p role="alert" className={cn("flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink", className)} {...props}>
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-signal" />
      {children}
    </p>
  );
}
