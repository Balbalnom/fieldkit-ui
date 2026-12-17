const REPO_URL = "https://github.com/Balbalnom/fieldkit-ui";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-group gap-y-2 px-element py-group font-mono text-[11px] font-medium leading-4 text-ink-muted">
        <p>
          fieldkit · <a href={`${REPO_URL}/blob/main/LICENSE`} className="underline-offset-2 hover:text-ink hover:underline">mit license</a>
          <span className="max-sm:block">
            <span className="max-sm:hidden"> · </span>icons: tp-7 ui kit by anton stallbörger, cc by 4.0 · type: departure mono, ofl
          </span>
        </p>
        <a
          href={REPO_URL}
          className="inline-flex items-center gap-1.5 text-ink underline-offset-2 outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 fill-current">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          balbalnom/fieldkit-ui
        </a>
      </div>
    </footer>
  );
}
