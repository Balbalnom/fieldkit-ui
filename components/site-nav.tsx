"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { Label } from "@/registry/instrument/ui/field";
import { Switch } from "@/registry/instrument/ui/switch";

import { NavBar, NavBrand, NavLink } from "@/registry/instrument/ui/nav-bar";

const links = [
  { href: "/", label: "components" },
  { href: "/blog", label: "blog" },
  { href: "/dashboard", label: "dashboard" },
];

export function SiteNav() {
  const path = usePathname();
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return (
    <NavBar aria-label="main">
      <NavBrand asChild>
        <Link href="/">fieldkit</Link>
      </NavBrand>
      <div className="flex items-center gap-x-group gap-y-1 max-sm:w-full max-sm:justify-between max-sm:border-t max-sm:border-hairline max-sm:gap-x-4">
        {links.map((l) => (
          <NavLink key={l.href} asChild active={l.href === "/" ? path === "/" : path.startsWith(l.href)}>
            <Link href={l.href}>{l.label}</Link>
          </NavLink>
        ))}
        <span className="flex items-center gap-2">
          <Switch id="theme" checked={dark} onCheckedChange={setDark} />
          <Label htmlFor="theme">black</Label>
        </span>
      </div>
    </NavBar>
  );
}
