import { BlogIndex } from "@/components/blog-index";

export const metadata = { title: "blog · fieldkit" };

export default function Blog() {
  return (
    <main className="mx-auto grid max-w-[1200px] gap-panel px-element py-section">
      <header className="grid gap-2">
        <h1 className="text-[40px] font-light leading-[1.08] tracking-[-0.01em]">blog</h1>
        <p className="max-w-[60ch] text-ink-muted">notes on building small, quiet interfaces. sample posts.</p>
      </header>
      <BlogIndex />
    </main>
  );
}
