"use client";

import * as React from "react";

import { days, readers, topPosts, visitors, weekly } from "@/lib/sample";
import { Badge } from "@/registry/instrument/ui/badge";
import { Button } from "@/registry/instrument/ui/button";
import { Card, CardContent, CardHeader, CardMeta, CardTitle } from "@/registry/instrument/ui/card";
import { BarChart, LineChart, Sparkline } from "@/registry/instrument/ui/chart";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/registry/instrument/ui/dropdown-menu";
import { EmptyState } from "@/registry/instrument/ui/empty-state";
import { Progress } from "@/registry/instrument/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/instrument/ui/select";
import { Stat } from "@/registry/instrument/ui/stat";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/instrument/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/registry/instrument/ui/tabs";
import { toast } from "@/registry/instrument/ui/toast";

const sources = [
  { name: "search", share: 46 },
  { name: "direct", share: 27 },
  { name: "newsletter", share: 18 },
  { name: "social", share: 9 },
];

export function Dashboard() {
  const [range, setRange] = React.useState("14d");
  const [site, setSite] = React.useState("blog");

  return (
    <div className="grid gap-panel">
      <div className="flex flex-wrap items-end gap-element">
        <div className="mr-auto grid gap-2">
          <h1 className="text-[40px] font-light leading-[1.08] tracking-[-0.01em]">dashboard</h1>
          <p className="font-mono text-[11px] font-medium text-ink-muted">sample data · updated 2 min ago</p>
        </div>
        <div className="w-40">
          <Select value={site} onValueChange={setSite}>
            <SelectTrigger aria-label="site"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="blog">blog</SelectItem>
              <SelectItem value="docs">docs</SelectItem>
              <SelectItem value="shop">shop</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Tabs value={range} onValueChange={setRange}>
          <TabsList aria-label="range">
            <TabsTrigger value="24h">24h</TabsTrigger>
            <TabsTrigger value="14d">14d</TabsTrigger>
            <TabsTrigger value="90d">90d</TabsTrigger>
          </TabsList>
        </Tabs>
        <Button variant="accent" onClick={() => toast({ title: "exported", description: `${site} · ${range} · csv`, tone: "accent" })}>
          export
        </Button>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="visitors" value="14.2k" delta={12.4}><Sparkline values={visitors} label="visitors trend" /></Stat>
        <Stat label="readers" value="7.7k" delta={8.1}><Sparkline values={readers} label="readers trend" /></Stat>
        <Stat label="avg. read" value="3:41" unit="min" delta={-4} />
        <Stat label="bounce" value="38" unit="%" delta={-2.1} lowerIsBetter />
      </div>

      <div className="grid gap-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader><CardTitle>visitors and readers</CardTitle><CardMeta>daily · last 14 days</CardMeta></CardHeader>
          <CardContent>
            <LineChart title="visitors and readers per day" labels={days} series={[{ name: "visitors", values: visitors }, { name: "readers", values: readers }]} height={240} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>sources</CardTitle><CardMeta>share of visits</CardMeta></CardHeader>
          <CardContent className="grid content-start gap-element">
            {sources.map((s, i) => (
              <div key={s.name} className="grid gap-1.5">
                <span className="flex justify-between text-[13px] lowercase">
                  {s.name}
                  <span className="font-mono font-medium tabular-nums">{s.share} %</span>
                </span>
                <Progress value={s.share} tone={i === 0 ? "accent" : "ink"} aria-label={`${s.name} share`} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <Card>
          <CardHeader><CardTitle>page views</CardTitle><CardMeta>per week</CardMeta></CardHeader>
          <CardContent><BarChart title="page views per week" data={weekly} unit="views" height={240} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>top posts</CardTitle><CardMeta>by views</CardMeta></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>post</TableHead>
                  <TableHead numeric>views</TableHead>
                  <TableHead numeric>read %</TableHead>
                  <TableHead><span className="sr-only">actions</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topPosts.map((p, i) => (
                  <TableRow key={p.title}>
                    <TableCell>
                      <span className="flex flex-wrap items-center gap-2">
                        {p.title}
                        {i === 0 && <Badge variant="accent">top</Badge>}
                      </span>
                    </TableCell>
                    <TableCell numeric>{p.views.toLocaleString("en-US")}</TableCell>
                    <TableCell numeric>{p.read}</TableCell>
                    <TableCell className="w-10 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="min-h-9 px-2" aria-label={`actions for ${p.title}`}>&#8943;</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>open</DropdownMenuItem>
                          <DropdownMenuItem>edit</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem destructive>unpublish</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>comments to review</CardTitle><Badge variant="muted">0</Badge></CardHeader>
        <CardContent>
          <EmptyState glyph="OK" title="all caught up" description="new comments that need a look will show up here." />
        </CardContent>
      </Card>
    </div>
  );
}
