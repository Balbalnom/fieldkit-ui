import * as React from "react";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

/** Top bar, 66px, hairline underneath. Put a wordmark on the left and NavLinks on the right. */
export function NavBar({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <header className={cn("border-b border-hairline bg-canvas", className)}>
      <nav className="mx-auto flex min-h-[66px] max-w-[1200px] flex-wrap items-center gap-x-group gap-y-2 px-element max-sm:pt-3" {...props} />
    </header>
  );
}

/** Lowercase light wordmark. Use asChild to wrap your router's Link. */
export function NavBrand({ className, asChild, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a";
  return <Comp className={cn("mr-auto text-[19px] font-light lowercase leading-none text-ink no-underline", className)} {...props} />;
}

/**
 * A nav link. The current page gets an accent lamp before its label, the way a lit key shows the active mode.
 * Use asChild to wrap your router's Link.
 */
export function NavLink({
  className,
  active,
  asChild,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { active?: boolean; asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a";
  return (
    <Comp
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 text-[13px] lowercase text-ink-muted no-underline hover:text-ink",
        active && "text-ink",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", active ? "bg-accent" : "bg-transparent")} />
      <Slot.Slottable>{children}</Slot.Slottable>
    </Comp>
  );
}
