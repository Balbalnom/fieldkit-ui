import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Article typography for blog posts and long text. Wrap rendered Markdown or MDX in it.
 * Light lowercase-friendly headings, 17px body at 68 characters, code on the black screen.
 */
export function Prose({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "w-full min-w-0 max-w-[68ch] text-[17px] leading-[1.65] text-ink",
        "[&>*+*]:mt-5",
        "[&_h1]:text-[40px] [&_h1]:font-light [&_h1]:leading-[1.08] [&_h1]:tracking-[-0.01em]",
        "[&_h2]:mt-section [&_h2]:text-2xl [&_h2]:font-light [&_h2]:leading-[1.15]",
        "[&_h3]:mt-panel [&_h3]:text-[17px] [&_h3]:font-medium",
        "[&_a]:text-ink [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-[3px] [&_a:hover]:decoration-accent [&_a:hover]:decoration-2",
        "[&_strong]:font-medium",
        "[&_ul]:list-none [&_ul]:pl-0 [&_ul>li]:relative [&_ul>li]:pl-5 [&_ul>li]:before:absolute [&_ul>li]:before:left-0 [&_ul>li]:before:top-[0.7em] [&_ul>li]:before:size-1.5 [&_ul>li]:before:bg-ink [&_ul>li]:before:content-['']",
        "[&_ol]:list-decimal [&_ol]:pl-5 [&_ol>li]:marker:font-mono [&_ol>li]:marker:text-[13px] [&_ol>li]:marker:text-ink-muted",
        "[&_li+li]:mt-2",
        "[&_blockquote]:border-l-[1.5px] [&_blockquote]:border-ink [&_blockquote]:pl-element [&_blockquote]:text-2xl [&_blockquote]:font-light [&_blockquote]:leading-snug",
        "[&_:not(pre)>code]:bg-well [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.85em]",
        "[&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:border [&_pre]:border-hairline [&_pre]:bg-screen [&_pre]:p-element [&_pre]:font-mono [&_pre]:text-[13px] [&_pre]:leading-relaxed [&_pre]:text-screen-ink",
        "[&_hr]:my-section [&_hr]:border-0 [&_hr]:border-t [&_hr]:border-hairline",
        "[&_img]:w-full [&_img]:border [&_img]:border-hairline",
        "[&_figcaption]:mt-2 [&_figcaption]:font-mono [&_figcaption]:text-[11px] [&_figcaption]:font-medium [&_figcaption]:text-ink-muted",
        "[&_table]:w-full [&_table]:text-[15px] [&_th]:border-b [&_th]:border-ink [&_th]:py-2 [&_th]:text-left [&_th]:font-mono [&_th]:text-[11px] [&_th]:font-medium [&_th]:text-ink-muted [&_td]:border-b [&_td]:border-hairline [&_td]:py-2",
        className
      )}
      {...props}
    />
  );
}
