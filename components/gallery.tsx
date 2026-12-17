"use client";

import * as React from "react";

import { days, readers, visitors, weekly } from "@/lib/sample";
import { Badge } from "@/registry/instrument/ui/badge";
import { Breadcrumb } from "@/registry/instrument/ui/breadcrumb";
import { Button } from "@/registry/instrument/ui/button";
import { Card, CardContent, CardHeader, CardMeta, CardTitle } from "@/registry/instrument/ui/card";
import { BarChart, LineChart, Sparkline } from "@/registry/instrument/ui/chart";
import { Checkbox } from "@/registry/instrument/ui/checkbox";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/registry/instrument/ui/dialog";
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger,
} from "@/registry/instrument/ui/dropdown-menu";
import { EmptyState } from "@/registry/instrument/ui/empty-state";
import { Fader } from "@/registry/instrument/ui/fader";
import { Field, FieldError, FieldHint, Label } from "@/registry/instrument/ui/field";
import { Input, Textarea } from "@/registry/instrument/ui/input";
import { Pagination } from "@/registry/instrument/ui/pagination";
import { PixelIcon } from "@/registry/instrument/ui/pixel";
import { icons, settings } from "@/registry/instrument/lib/tp7-glyphs";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/instrument/ui/popover";
import { Progress } from "@/registry/instrument/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/registry/instrument/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/instrument/ui/select";
import { Stat } from "@/registry/instrument/ui/stat";
import { Switch } from "@/registry/instrument/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/instrument/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/instrument/ui/tabs";
import { toast } from "@/registry/instrument/ui/toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/instrument/ui/tooltip";

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-group">
      <h2 className="text-2xl font-light leading-[1.15]">{title}</h2>
      <div className="grid border-t border-hairline">{children}</div>
    </section>
  );
}

function Row({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-element border-b border-hairline py-group md:grid-cols-[200px_minmax(0,1fr)]">
      <span className="text-[15px]">{name}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function Gallery() {
  const [mix, setMix] = React.useState([64]);
  const [page, setPage] = React.useState(3);
  const [drafts, setDrafts] = React.useState(true);

  return (
    <div className="grid gap-section">
      <Group title="forms">
        <Row name="input · field">
          <div className="grid max-w-md gap-element">
            <Field>
              <Label htmlFor="g-title">post title</Label>
              <Input id="g-title" placeholder="designing with one colour" />
              <FieldHint>shown in the list and the browser tab</FieldHint>
            </Field>
            <Field>
              <Label htmlFor="g-slug">slug</Label>
              <Input id="g-slug" defaultValue="Designing With One Colour" aria-invalid="true" aria-describedby="g-slug-err" />
              <FieldError id="g-slug-err">lowercase letters, numbers and hyphens only</FieldError>
            </Field>
            <Field>
              <Label htmlFor="g-excerpt">excerpt</Label>
              <Textarea id="g-excerpt" rows={3} placeholder="one or two sentences" />
            </Field>
          </div>
        </Row>
        <Row name="select">
          <div className="max-w-xs">
            <Select defaultValue="design">
              <SelectTrigger aria-label="category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="design">design</SelectItem>
                <SelectItem value="engineering">engineering</SelectItem>
                <SelectItem value="type">type</SelectItem>
                <SelectItem value="notes">notes</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Row>
        <Row name="checkbox · radio · switch">
          <div className="flex flex-wrap gap-panel">
            <div className="grid gap-2.5">
              <label className="flex items-center gap-2 text-[13px] lowercase"><Checkbox defaultChecked /> allow comments</label>
              <label className="flex items-center gap-2 text-[13px] lowercase"><Checkbox /> pin to top</label>
              <label className="flex items-center gap-2 text-[13px] lowercase opacity-40"><Checkbox disabled /> syndicate</label>
            </div>
            <RadioGroup defaultValue="public" aria-label="visibility">
              {["public", "unlisted", "private"].map((v) => (
                <label key={v} className="flex items-center gap-2 text-[13px] lowercase"><RadioGroupItem value={v} /> {v}</label>
              ))}
            </RadioGroup>
            <div className="grid content-start gap-2.5">
              <span className="flex items-center gap-2"><Switch id="g-drafts" checked={drafts} onCheckedChange={setDrafts} /><Label htmlFor="g-drafts">show drafts</Label></span>
              <span className="flex items-center gap-2"><Switch id="g-news" /><Label htmlFor="g-news">newsletter</Label></span>
            </div>
          </div>
        </Row>
        <Row name="fader">
          <div className="flex flex-wrap items-center gap-panel">
            <div className="grid w-64 gap-1">
              <Fader value={mix} onValueChange={setMix} aria-label="mix" />
              <span className="flex justify-between text-[13px] lowercase text-ink-muted">mix <span className="font-mono font-medium text-ink">{mix[0]} %</span></span>
            </div>
            <div className="flex gap-group">
              {[72, 40, 88, 55].map((v, i) => (
                <div key={i} className="grid justify-items-center gap-1">
                  <Fader orientation="vertical" defaultValue={[v]} aria-label={`channel ${i + 1}`} className="h-32" />
                  <span className="font-mono text-[11px] font-medium text-ink-muted">{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </Row>
      </Group>

      <Group title="overlays">
        <Row name="dialog · popover · tooltip · menu · toast">
          <div className="flex flex-wrap items-center gap-2">
            <Dialog>
              <DialogTrigger asChild><Button>delete post</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>delete this post?</DialogTitle>
                  <DialogDescription>“hairlines, not shadows” and its 12 comments will be removed. this cannot be undone.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild><Button variant="ghost">cancel</Button></DialogClose>
                  <DialogClose asChild><Button variant="solid" onClick={() => toast({ title: "deleted", description: "hairlines, not shadows", tone: "signal" })}>delete</Button></DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Popover>
              <PopoverTrigger asChild><Button>share</Button></PopoverTrigger>
              <PopoverContent className="grid gap-2">
                <Label htmlFor="g-link">link</Label>
                <Input id="g-link" readOnly value="example.com/blog/hairlines" />
                <Button variant="accent" onClick={() => toast({ title: "copied", description: "link is on the clipboard", tone: "accent" })}>copy link</Button>
              </PopoverContent>
            </Popover>

            <Tooltip>
              <TooltipTrigger asChild><Button variant="ghost">hover me</Button></TooltipTrigger>
              <TooltipContent>saved 2 min ago · draft 04</TooltipContent>
            </Tooltip>

            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button>post &#9662;</Button></DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>post</DropdownMenuLabel>
                <DropdownMenuItem>edit<DropdownMenuShortcut>⌘E</DropdownMenuShortcut></DropdownMenuItem>
                <DropdownMenuItem>duplicate<DropdownMenuShortcut>⌘D</DropdownMenuShortcut></DropdownMenuItem>
                <DropdownMenuCheckboxItem checked={drafts} onCheckedChange={(v) => setDrafts(!!v)}>show drafts</DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem destructive>delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="accent" onClick={() => toast({ title: "published", description: "designing with one colour" })}>publish</Button>
          </div>
        </Row>
      </Group>

      <Group title="navigation">
        <Row name="tabs">
          <Tabs defaultValue="week">
            <TabsList aria-label="range">
              <TabsTrigger value="day">day</TabsTrigger>
              <TabsTrigger value="week">week</TabsTrigger>
              <TabsTrigger value="month">month</TabsTrigger>
              <TabsTrigger value="year">year</TabsTrigger>
            </TabsList>
            <TabsContent value="day" className="text-[13px] text-ink-muted">today so far</TabsContent>
            <TabsContent value="week" className="text-[13px] text-ink-muted">the last 7 days</TabsContent>
            <TabsContent value="month" className="text-[13px] text-ink-muted">the last 30 days</TabsContent>
            <TabsContent value="year" className="text-[13px] text-ink-muted">the last 12 months</TabsContent>
          </Tabs>
        </Row>
        <Row name="breadcrumb">
          <Breadcrumb items={[{ label: "blog", href: "/blog" }, { label: "design", href: "/blog" }, { label: "designing with one colour" }]} />
        </Row>
        <Row name="pagination">
          <Pagination page={page} total={12} onPageChange={setPage} />
        </Row>
      </Group>

      <Group title="data">
        <Row name="stat · badge · progress">
          <div className="grid gap-element">
            <div className="grid gap-2 sm:grid-cols-3">
              <Stat label="visitors" value="14.2k" delta={12.4}><Sparkline values={visitors} label="visitors, last 14 days" /></Stat>
              <Stat label="avg. read" value="3:41" unit="min" delta={-4} />
              <Stat label="bounce" value="38" unit="%" delta={-2.1} lowerIsBetter />
            </div>
            <div className="flex flex-wrap gap-1.5">
              <Badge>draft</Badge><Badge variant="solid">published</Badge><Badge variant="accent">featured</Badge><Badge variant="muted">design</Badge><Badge variant="signal">live</Badge>
            </div>
            <div className="grid max-w-sm gap-1.5">
              <span className="flex justify-between text-[13px] lowercase text-ink-muted">storage <span className="font-mono font-medium text-ink">6.2 / 10 gb</span></span>
              <Progress value={62} aria-label="storage used" />
            </div>
          </div>
        </Row>
        <Row name="table">
          <Table>
            <TableHeader>
              <TableRow><TableHead>post</TableHead><TableHead>status</TableHead><TableHead numeric>views</TableHead></TableRow>
            </TableHeader>
            <TableBody>
              <TableRow><TableCell>designing with one colour</TableCell><TableCell><Badge variant="solid">published</Badge></TableCell><TableCell numeric>3,214</TableCell></TableRow>
              <TableRow><TableCell>pixel type on the web</TableCell><TableCell><Badge variant="solid">published</Badge></TableCell><TableCell numeric>1,122</TableCell></TableRow>
              <TableRow><TableCell>the field system</TableCell><TableCell><Badge>draft</Badge></TableCell><TableCell numeric>—</TableCell></TableRow>
            </TableBody>
          </Table>
        </Row>
        <Row name="card · empty state">
          <div className="grid gap-2 md:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>comments</CardTitle><CardMeta>this week</CardMeta></CardHeader>
              <CardContent className="text-[15px] text-ink-muted">24 new, 3 waiting for review.</CardContent>
            </Card>
            <EmptyState glyph="0" title="no drafts" description="drafts you start show up here." action={<Button variant="accent">new post</Button>} />
          </div>
        </Row>
      </Group>

      <Group title="pixel">
        <Row name="pixel icon">
          <div className="grid gap-group">
            <div className="flex flex-wrap gap-1">
              {(Object.keys(icons) as (keyof typeof icons)[]).map((n) => (
                <Tooltip key={n}>
                  <TooltipTrigger asChild>
                    <span tabIndex={0} className="grid size-14 place-items-center border border-hairline bg-panel text-ink outline-none focus-visible:outline-2 focus-visible:outline-ink">
                      <PixelIcon name={n} cell={n === "tracks" || n === "arrow" || n === "play" ? 1 : 2} label={n} />
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>{n}</TooltipContent>
                </Tooltip>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 bg-screen p-3 text-screen-ink">
              {(Object.keys(settings) as (keyof typeof settings)[]).map((n) => (
                <span key={n} className="grid justify-items-center gap-1.5 p-1">
                  <PixelIcon name={n} cell={2} />
                  <span className="font-pixel text-[11px] uppercase leading-none">{n}</span>
                </span>
              ))}
            </div>
          </div>
        </Row>
        <Row name="pixel type">
          <div className="grid min-w-0 gap-3 bg-screen p-element font-pixel uppercase leading-none text-screen-ink [overflow-wrap:anywhere]">
            <span className="text-[33px]">today 04</span>
            <span className="text-[22px]">abcdefghijklmnopqrstuvwxyz</span>
            <span className="text-[22px] tabular-nums">0123456789</span>
            <span className="text-[16.5px] tabular-nums">00:01.37 / 03:00</span>
            <span className="text-[11px] text-screen-dim">11 · 16.5 · 22 · 33 px: whole pixels on the 11px grid</span>
          </div>
          <p className="mt-2 font-mono text-[11px] font-medium text-ink-muted">
            departure mono by helena zhang, sil open font license 1.1.
          </p>
        </Row>
      </Group>

      <Group title="charts">
        <Row name="line chart">
          <LineChart title="visitors and readers, last 14 days" labels={days} series={[{ name: "visitors", values: visitors }, { name: "readers", values: readers }]} />
        </Row>
        <Row name="bar chart">
          <BarChart title="page views per week" data={weekly} unit="views" />
        </Row>
      </Group>
      <p className="font-mono text-[11px] font-medium text-ink-muted">all numbers on this page are sample data.</p>
    </div>
  );
}
