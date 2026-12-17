import { Gallery } from "@/components/gallery";
import { InstallCommand } from "@/components/install-command";
import { Recorder } from "@/components/recorder";
import { Specimens } from "@/components/specimens";

export default function Home() {
  return (
    <main className="mx-auto grid max-w-[1200px] gap-section px-element py-section">
      <header className="grid gap-2">
        <h1 className="text-[40px] font-light leading-[1.08] tracking-[-0.01em]">components</h1>
        <p className="max-w-[60ch] text-ink-muted">
          aluminum or black, pixels and one bright key. a component registry for shadcn/ui: add the theme, then any
          piece below the same way.
        </p>
        <InstallCommand item="theme" className="mt-2 w-fit" />
      </header>
      <Recorder />
      <Specimens />
      <Gallery />
    </main>
  );
}
