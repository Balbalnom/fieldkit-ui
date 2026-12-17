# Design source of truth

The look of this project is defined by the **Fieldkit** design system:
https://claude.ai/artifact/Vhk377sSeBjE6w3fPJGYzD

It holds the tokens, the brand book (principles, voice, accessibility rules) and a live preview and guidelines for every component. When the two disagree, update the design system first, then mirror the change here.

## Where the tokens live in code

| design system | code |
| --- | --- |
| `tokens.json` colours (Aluminum / Black themes) | `app/globals.css` `:root` and `.dark` blocks, and `registry.json` › `theme` › `cssVars` |
| type families `sans`, `mono`, `pixel` | `app/layout.tsx` (next/font: Inter and JetBrains Mono from Google, Departure Mono from `app/fonts/`) and `--font-*` in `@theme` |
| spacing 15 / 22 / 33 / 66 | `--spacing-element`, `--spacing-group`, `--spacing-panel`, `--spacing-section` |
| radii | everything 0, `rounded-key` (3px) for physical keys, `rounded-full` for knobs and LEDs |

## References

- Light theme: teenage engineering TP-7 field recorder.
- Pixel type: Departure Mono by Helena Zhang (SIL OFL 1.1), on its 11px grid: 11, 16.5, 22 or 33px.
- Pixel icons: copied cell for cell from the community **TP-7 UI Kit** by Anton Stallbörger (Figma, CC BY 4.0). Attribution is required wherever they ship.
- Dark theme: teenage engineering OP-XY (all black, grayscale, red for recording).
- Website rhythm: a refero.design capture of teenage-engineering.com.

This is an independent project inspired by that work. It does not use teenage engineering's names, logos or product renders, and must not be presented as theirs. The TP-7 kit icons recreate the TP-7's on-screen interface: decide before a public release whether to ship them or draw an original set. The kit's display alphabet is no longer used.
