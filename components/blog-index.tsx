"use client";

import Link from "next/link";
import * as React from "react";

import { posts } from "@/lib/sample";
import { Pagination } from "@/registry/instrument/ui/pagination";
import { PostList } from "@/registry/instrument/ui/post-list";
import { Tabs, TabsList, TabsTrigger } from "@/registry/instrument/ui/tabs";

const tags = ["all", "design", "engineering", "type"];

export function BlogIndex() {
  const [tag, setTag] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const shown = tag === "all" ? posts : posts.filter((p) => p.tags?.includes(tag));
  return (
    <div className="grid gap-group">
      <Tabs value={tag} onValueChange={setTag}>
        <TabsList aria-label="filter by tag">
          {tags.map((t) => (
            <TabsTrigger key={t} value={t}>{t}</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <PostList
        posts={shown}
        renderLink={(p, children, className) => (
          <Link href={p.href} className={className}>{children}</Link>
        )}
      />
      <Pagination page={page} total={3} onPageChange={setPage} />
    </div>
  );
}
