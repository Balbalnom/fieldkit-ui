# Fieldkit

Aluminum, pixels and one bright key. A shadcn/ui-compatible component registry inspired by pocket audio hardware: square corners, hairlines instead of shadows, a pixel display, and controls you can grab.

**Live demo: [fieldkit-ui.vercel.app](https://fieldkit-ui.vercel.app)**

Design source of truth: see [DESIGN.md](DESIGN.md).

```bash
npx shadcn add Balbalnom/fieldkit-ui/theme
```

| aluminum | black |
| --- | --- |
| ![Components page, aluminum theme](docs/screenshots/home-light.png) | ![Components page, black theme](docs/screenshots/home-dark.png) |
| ![Hardware components: button, key, LED, knob, display](docs/screenshots/components-light.png) | ![Dashboard with stats and charts, black theme](docs/screenshots/dashboard-dark.png) |

![Blog article set with the Prose component](docs/screenshots/blog-light.png)

## Components

Install `theme` first, then any of these.

| group | items |
| --- | --- |
| hardware | `reel`, `knob`, `key`, `led`, `display`, `fader` |
| forms | `input` (input + textarea), `field` (label, hint, error), `select`, `checkbox`, `radio-group`, `switch` |
| overlays | `dialog`, `popover`, `tooltip`, `dropdown-menu`, `toast` |
| navigation | `nav-bar`, `tabs`, `breadcrumb`, `pagination` |
| data | `card`, `table`, `badge`, `progress`, `stat`, `empty-state` |
| charts | `chart` (BarChart, LineChart, Sparkline; hand-drawn SVG, no chart library) |
| blog | `prose` (article typography), `post-list` |
| actions | `button` |
| pixel | `pixel` (`PixelIcon` for 44 TP-7 icons); pixel text is the `font-pixel` utility (Departure Mono) |

Overlays, forms and tabs are built on [Radix](https://www.radix-ui.com/) through the `radix-ui` package, like stock shadcn/ui. Mount `<TooltipProvider>` and `<Toaster />` once near the root (see `app/layout.tsx`), then call `toast({ title, description })` from anywhere.

## TP-7 assets

`assets/tp7/` holds SVG exports of the icons from the TP-7 UI Kit by Anton Stallbörger (Figma Community, CC BY 4.0); `registry/instrument/lib/tp7-glyphs.ts` holds the same icons as data for `PixelIcon`. Keep the attribution when you ship them. See `assets/tp7/README.md`.

## Example pages

- `/` all components, plus a working recorder demo
- `/blog` and `/blog/[slug]` a blog index and an article
- `/dashboard` stats, charts, a table and menus

Sample content lives in `lib/sample.ts`.

## Develop

```bash
npm install
npm run dev            # showcase at http://localhost:3000
npm run registry:build # writes public/r/*.json
```

## Use the registry in another project

Straight from GitHub, no hosting needed. In any shadcn project:

```bash
npx shadcn add Balbalnom/fieldkit-ui/theme
npx shadcn add Balbalnom/fieldkit-ui/knob Balbalnom/fieldkit-ui/fader
```

Pin a release with a tag: `npx shadcn add Balbalnom/fieldkit-ui/knob#v0.1.0`.

Or from the hosted registry, by URL (`npx shadcn add https://fieldkit-ui.vercel.app/r/knob.json`) or by name after registering it once:

```bash
npx shadcn registry add @fieldkit=https://fieldkit-ui.vercel.app/r/{name}.json
npx shadcn add @fieldkit/theme @fieldkit/knob
```

Fonts are not shipped by the registry. Add Inter, JetBrains Mono and Departure Mono (see `app/layout.tsx`; Departure Mono is in `app/fonts/` under the SIL OFL) and expose them as `--font-inter`, `--font-jetbrains` and `--font-departure`.

Departure Mono is drawn on an 11px grid. Set pixel type at 11, 16.5, 22 or 33px: other sizes split its pixels unevenly.

## Structure

```
app/                     showcase app (layout, globals.css with all tokens)
components/              showcase-only pieces (site nav, recorder demo, gallery, blog index, dashboard)
lib/sample.ts            sample posts and analytics numbers for the example pages
registry/instrument/ui/  the publishable components
hooks/                   use-reduced-motion (shipped with reel)
registry.json            shadcn registry manifest
DESIGN.md                link to the design system and token mapping
```

## License

MIT, see [LICENSE](LICENSE). The TP-7 icons (`assets/tp7/`, `tp7-glyphs.ts`) are CC BY 4.0 by Anton Stallbörger, and Departure Mono (`app/fonts/`) is SIL OFL 1.1 by Helena Zhang; both keep their own licenses and attribution.
