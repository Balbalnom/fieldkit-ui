import Link from "next/link";
import { notFound } from "next/navigation";

import { posts } from "@/lib/sample";
import { Badge } from "@/registry/instrument/ui/badge";
import { Breadcrumb } from "@/registry/instrument/ui/breadcrumb";
import { Prose } from "@/registry/instrument/ui/prose";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const [y, m, d] = post.date.split("-");

  return (
    <main className="mx-auto grid max-w-[1200px] gap-panel px-element py-section">
      <Breadcrumb
        items={[{ label: "blog", href: "/blog" }, { label: post.tags?.[0] ?? "post", href: "/blog" }, { label: post.title }]}
        renderLink={(c, className) => <Link href={c.href!} className={className}>{c.label}</Link>}
      />
      <article className="grid min-w-0 gap-group">
        <header className="grid gap-3">
          <h1 className="max-w-[20ch] text-[40px] font-light leading-[1.08] tracking-[-0.01em] sm:text-[52px]">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-2">
            <time dateTime={post.date} className="font-mono text-[13px] font-medium text-ink-muted">{`${d}.${m}.${y.slice(2)}`}</time>
            <span className="font-mono text-[13px] text-hairline">/</span>
            <span className="font-mono text-[13px] font-medium text-ink-muted">{post.readingMinutes} min</span>
            {post.tags?.map((t) => <Badge key={t} variant="muted">{t}</Badge>)}
          </div>
        </header>
        <Prose>
          <p>
            Sample article. The question: {post.excerpt} This page shows how the <code>Prose</code> wrapper sets long text: light headings,
            a 17px body held to about 68 characters, and code on the same black glass as the device display.
          </p>
          <h2>start with what the hardware does</h2>
          <p>
            A recorder has very few controls, and each one is <strong>obvious about its state</strong>. A lamp is on or off.
            A key is up or down. The interface borrows that honesty: every control shows its value without a hover.
          </p>
          <ul>
            <li>one highlight colour, used only for “on”</li>
            <li>red reserved for recording and danger</li>
            <li>lines instead of shadows for structure</li>
          </ul>
          <blockquote>
            <p>if it is round on the device, it can be round on screen. everything else is square.</p>
          </blockquote>
          <h2>tokens, then components</h2>
          <p>
            Every colour comes from a token, so the light <a href="#">aluminum</a> theme and the black theme are the same
            components with different values:
          </p>
          <pre><code>{`:root { --accent: #ff5a00; }
.dark { --accent: #e6e6e6; --signal: #ff2d20; }`}</code></pre>
          <ol>
            <li>install the theme item</li>
            <li>add the components you need</li>
            <li>keep your own app code on the semantic classes</li>
          </ol>
          <hr />
          <p>Thanks for reading. Replies go to the comments below the fold, which this sample leaves out.</p>
        </Prose>
      </article>
    </main>
  );
}
