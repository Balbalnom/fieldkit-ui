import * as React from "react";

import { cn } from "@/lib/utils";

/** Hairline rows, mono lowercase headers, numbers right-aligned and tabular. Scrolls sideways on narrow screens. */
export function Table({ className, ...props }: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={cn("w-full border-collapse text-[15px]", className)} {...props} />
    </div>
  );
}

export function TableHeader(props: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <thead {...props} />;
}

export function TableBody(props: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props} />;
}

export function TableRow({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={cn("border-b border-hairline hover:bg-well/50 aria-selected:bg-well", className)} {...props} />;
}

export function TableHead({ className, numeric, ...props }: React.ThHTMLAttributes<HTMLTableCellElement> & { numeric?: boolean }) {
  return (
    <th
      className={cn(
        "h-9 whitespace-nowrap border-b border-ink px-3 text-left align-bottom font-mono text-[11px] font-medium lowercase text-ink-muted first:pl-0 last:pr-0",
        numeric && "text-right",
        className
      )}
      {...props}
    />
  );
}

export function TableCell({ className, numeric, ...props }: React.TdHTMLAttributes<HTMLTableCellElement> & { numeric?: boolean }) {
  return (
    <td
      className={cn("h-11 px-3 align-middle first:pl-0 last:pr-0", numeric && "text-right font-mono text-[13px] font-medium tabular-nums", className)}
      {...props}
    />
  );
}

export function TableCaption({ className, ...props }: React.HTMLAttributes<HTMLTableCaptionElement>) {
  return <caption className={cn("caption-bottom pt-3 text-left font-mono text-[11px] font-medium text-ink-muted", className)} {...props} />;
}
