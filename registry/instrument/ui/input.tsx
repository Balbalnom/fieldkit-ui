import * as React from "react";

import { cn } from "@/lib/utils";

const field =
  "w-full border border-ink-muted bg-panel px-3 text-[15px] text-ink placeholder:text-ink-muted outline-none transition-colors " +
  "hover:border-ink focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink " +
  "disabled:cursor-not-allowed disabled:opacity-40 aria-[invalid=true]:border-signal";

/** Single-line text input, 44px, square. Mark errors with aria-invalid. */
export function Input({ className, type = "text", ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input type={type} className={cn(field, "h-11", className)} {...props} />;
}

/** Multi-line text input. */
export function Textarea({ className, rows = 4, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={rows} className={cn(field, "min-h-24 resize-y py-2.5 leading-normal", className)} {...props} />;
}
