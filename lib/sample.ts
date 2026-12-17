// Sample content for the example pages. Replace with your own data source.
import type { PostSummary } from "@/registry/instrument/ui/post-list";

export const posts: (PostSummary & { slug: string })[] = [
  { slug: "designing-with-one-colour", href: "/blog/designing-with-one-colour", title: "designing with one colour", date: "2026-12-14", excerpt: "what happens to an interface when the only hue left is the one that means on.", tags: ["design", "systems"], readingMinutes: 6 },
  { slug: "a-reel-is-a-scrollbar", href: "/blog/a-reel-is-a-scrollbar", title: "a reel is a scrollbar you can hold", date: "2026-12-02", excerpt: "notes on building a scrub dial that follows angle instead of distance.", tags: ["components", "interaction"], readingMinutes: 4 },
  { slug: "pixel-type-on-the-web", href: "/blog/pixel-type-on-the-web", title: "pixel type on the web", date: "2026-11-21", excerpt: "when a bitmap face earns its place, and the one rule that keeps it readable.", tags: ["type"], readingMinutes: 5 },
  { slug: "hairlines-not-shadows", href: "/blog/hairlines-not-shadows", title: "hairlines, not shadows", date: "2026-11-09", excerpt: "structure from 1px rules: spacing, contrast and the dark theme.", tags: ["design"], readingMinutes: 3 },
  { slug: "shipping-a-shadcn-registry", href: "/blog/shipping-a-shadcn-registry", title: "shipping a shadcn registry", date: "2026-10-30", excerpt: "registry.json, item types, and how a theme travels with its components.", tags: ["engineering"], readingMinutes: 8 },
];

export const days = ["01.12", "02.12", "03.12", "04.12", "05.12", "06.12", "07.12", "08.12", "09.12", "10.12", "11.12", "12.12", "13.12", "14.12"];
export const visitors = [820, 940, 910, 1180, 1320, 760, 690, 1040, 1210, 1490, 1380, 980, 870, 1620];
export const readers = [410, 470, 430, 620, 700, 360, 300, 520, 640, 810, 720, 470, 420, 930];
export const weekly = [
  { label: "w45", value: 5200 },
  { label: "w46", value: 6100 },
  { label: "w47", value: 5800 },
  { label: "w48", value: 7400 },
  { label: "w49", value: 6900 },
  { label: "w50", value: 8800 },
];
export const topPosts = [
  { title: "designing with one colour", views: 3214, read: 72, published: "2026-12-14" },
  { title: "a reel is a scrollbar you can hold", views: 2180, read: 64, published: "2026-12-02" },
  { title: "shipping a shadcn registry", views: 1905, read: 58, published: "2026-10-30" },
  { title: "pixel type on the web", views: 1122, read: 61, published: "2026-11-21" },
  { title: "hairlines, not shadows", views: 840, read: 70, published: "2026-11-09" },
];
