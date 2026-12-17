# TP-7 pixel assets

SVG exports of the icons in **TP-7 UI Kit** by Anton Stallbörger
(Figma Community, https://www.figma.com/community/file/1323746433714424292), licensed
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Extracted cell for cell from the kit's
2×2 px rectangles and merged into one path per glyph.

- `icons/` 27 interface icons (names for the kit's unnamed components were chosen from their shapes)
- `settings/` 14 system-settings tiles (19×19 cells)
- `playback/` 3 playback-speed strips

The files are drawn in ink `#111114`; the kit's original ink is `#f5f5f5` on a black display. In React, use
`PixelIcon` from `registry/instrument/ui/pixel.tsx`, which draws in `currentColor`.

The kit recreates the interface of teenage engineering's TP-7. Using these icons in your own app is in the
spirit of the license; check before shipping them in a public package.

The kit's display alphabets are not included: pixel text is set in Departure Mono (`font-pixel`).
