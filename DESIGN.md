# Open WSA Next design system

<p align="center">
  <img src="docs/assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

**Open WSA Next looks like the tool it is: a precise, quiet, developer-grade bridge between Android and Windows.** This file is the single source of truth for every visual asset in the repository - README banners, SVG artwork, Markdown diagrams, tables, badges, and documentation components. It follows the same plain-text `DESIGN.md` idea popularised by [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (MIT): a small, readable token document that people and coding agents can apply consistently.

The system is original. Its palette, artwork, and vocabulary are built for Open WSA Next; the inspiration is the *format* and the dark-canvas discipline of developer-tool brands such as Linear and Raycast - near-black surfaces, hairline borders, one confident accent, and typography that carries the hierarchy.

> [!TIP]
> **In this guide:** (1) who this is for, (2) design principles, (3) color, (4) typography, (5) spacing, radius, and motion, (6) components, (7) Markdown-native diagram rules, (8) SVG illustration rules, (9) the asset inventory, (10) do and don't, and (11) how to apply the system when you edit a page.

**Related documents:** [PTPDA](docs/PTPDA.md) (documentation architecture) - [Documentation components](docs/DOCS_COMPONENTS.md) (HTML and CSS inside Markdown) - [Documentation hub](docs/README.md) - [Third-party licenses](THIRD_PARTY_LICENSES.md)

---

## 1. Who this is for

| Reader | Use this file to |
| :--- | :--- |
| **Documentation author** | Choose tokens, badges, tables, and diagram styles that match the rest of the docs. |
| **Designer or illustrator** | Draw new SVG parts with the same canvas, palette, radii, and motion rules. |
| **Coding agent** | Generate a matching page, diagram, or illustration without inventing a new visual language. |
| **Reviewer** | Check a Markdown or asset change against one short list instead of personal taste. |

This document does not replace [PTPDA](docs/PTPDA.md). PTPDA says *which sections a page needs*; this file says *how Open WSA Next looks while saying it*.

---

## 2. Design principles

1. **Dark canvas, quiet chrome.** Artwork and diagrams sit on near-black `#07080A` with hairline `#232830` borders. Color is a signal, not decoration.
2. **One accent, used deliberately.** Cyan `#22D3EE` marks the brand, links in illustrations, focus, and live state. Green `#3DDC84` means Android. Violet `#6366F1` marks the Windows-side output. Everything else is neutral.
3. **The product story is one sentence.** *Android apps, native Windows windows.* The hero banner states it in type beside the animated logo, and every product illustration should make the flow from an Android app to a resizable Windows window visible.
4. **Markdown first, artwork second.** Architecture and flow always live in Markdown (Mermaid, ASCII maps, tables) so they stay searchable, diffable, and readable without an image. SVG is for the brand mark and illustration parts.
5. **Hairlines, not heavy shadows.** 1-1.5 px borders, 10-16 px radii, and soft ambient glows. No drop-shadow stacks, no bevels, no skeuomorphic chrome.
6. **Motion tells the story and then rests.** Animation is short, loops cleanly, and always ships a `prefers-reduced-motion` fallback that shows a complete static mark.
7. **Accessible by default.** Every image has meaningful alt text; every SVG has `<title>` and `<desc>`; every Mermaid diagram has a one-sentence text alternative.

---

## 3. Color

### Tokens

| Role | Token | Value | Use |
| :--- | :--- | :--- | :--- |
| Canvas | `--ow-canvas` | `#07080A` | SVG backdrop, hero and lockup cards, dark surfaces |
| Surface 1 | `--ow-surface-1` | `#0C1117` | Cards, chips, window bodies |
| Surface 2 | `--ow-surface-2` | `#111823` | Title bars, raised rows, hover fills |
| Surface 3 | `--ow-surface-3` | `#151D29` | Selected rows, inset panels |
| Hairline | `--ow-hairline` | `#232830` | Card outlines, dividers |
| Hairline strong | `--ow-hairline-strong` | `#34404E` | Window frames, active outlines |
| Ink | `--ow-ink` | `#F4F7FA` | Headlines, primary text |
| Ink muted | `--ow-ink-muted` | `#C7D2DE` | Taglines, labels on dark |
| Ink subtle | `--ow-ink-subtle` | `#8B96A5` | Body copy in dark artwork |
| Ink tertiary | `--ow-ink-tertiary` | `#5F6B7A` | Footnotes, metadata |
| Brand cyan | `--ow-cyan` | `#22D3EE` | Brand accent, flow beams, focus, live state |
| Brand cyan soft | `--ow-cyan-soft` | `rgba(34, 211, 238, 0.14)` | Glow fills, pill backgrounds |
| Android green | `--ow-green` | `#3DDC84` | Android guest, success, Android app tile |
| Teal | `--ow-teal` | `#14B8A6` | Hero peak, emerald panel shade |
| Violet | `--ow-violet` | `#6366F1` | Windows-side panel, third feature card |
| Amber | `--ow-amber` | `#F59E0B` | Warnings, one feature tile at most |
| Rose | `--ow-rose` | `#F43F5E` | Destructive hints, one feature tile at most |

The static brand artwork uses six app-tile colors - cyan `#22D3EE`, rose `#F43F5E`, green `#22C55E`, amber `#F59E0B`, indigo `#6366F1`, and violet `#A855F7` - so the mark reads as "six different Android apps"; the animated logo draws its seven floating app icons in bright blue, red, green, orange, indigo, violet, and white. None of these app-icon colors are semantic UI colors.

### CSS custom properties (reference)

This block is the canonical token set for any renderer that loads a stylesheet. The published documentation site does not load it; the site uses the standard `jekyll-theme-slate` theme, and all page CSS examples stay inside fenced blocks as described in [Documentation components](docs/DOCS_COMPONENTS.md).

```css
:root {
  /* canvas and surfaces */
  --ow-canvas: #07080A;
  --ow-surface-1: #0C1117;
  --ow-surface-2: #111823;
  --ow-surface-3: #151D29;
  --ow-hairline: #232830;
  --ow-hairline-strong: #34404E;

  /* text */
  --ow-ink: #F4F7FA;
  --ow-ink-muted: #C7D2DE;
  --ow-ink-subtle: #8B96A5;
  --ow-ink-tertiary: #5F6B7A;

  /* brand and semantics */
  --ow-cyan: #22D3EE;
  --ow-cyan-soft: rgba(34, 211, 238, 0.14);
  --ow-green: #3DDC84;
  --ow-teal: #14B8A6;
  --ow-violet: #6366F1;
  --ow-amber: #F59E0B;
  --ow-rose: #F43F5E;

  /* shape */
  --ow-radius-sm: 8px;
  --ow-radius-md: 12px;
  --ow-radius-lg: 16px;
  --ow-radius-xl: 24px;
  --ow-radius-pill: 999px;

  /* type */
  --ow-font-sans: "Segoe UI", "Inter", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  --ow-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, "SF Mono", Menlo, monospace;
}
```

Use raw hex values in SVGs - SVG `<style>` blocks do not inherit page custom properties reliably, and standalone SVG files must render without a host page.

---

## 4. Typography

| Role | Size | Weight | Tracking | Notes |
| :--- | :---: | :---: | :---: | :--- |
| Hero title | 78-92 px | 700 | -0.8 to -3 px | White-to-cyan `#22D3EE` gradient; the only gradient text. The 1200 x 480 hero banner uses 78 px |
| Hero tagline | 26-31 px | 600 | -0.4 px | One sentence, sentence case, ends with a period. The hero banner uses 26 px |
| Section headline | 28-36 px | 600 | -0.6 px | Plain ink; no gradient |
| Body in artwork | 17-18 px | 400 | 0 | `--ow-ink-subtle`, line height 1.45 |
| Chip / label | 13-13.5 px | 600 | 0 | `--ow-ink-muted` on `--ow-surface-1` |
| Eyebrow | 12-12.5 px | 600 | 2.2 px | Uppercase monospace, cyan; use an en dash or middle dot between facts |
| Monospace / meta | 11-13 px | 500 | 0.3 px | Footer, code, path, and metadata lines |

Font stack: the repository uses no web fonts. Sans text resolves to Segoe UI on Windows and the system UI font elsewhere; monospace resolves to Cascadia Code then Consolas. Never add a remote font link to any asset.

---

## 5. Spacing, radius, elevation, motion

- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64 px. Hero padding is 64-72 px; cards use 16-24 px.
- **Radius scale:** 8 px for chips and small tiles, 12 px for cards and mini windows, 16 px for desktop windows and hero cards, 24-28 px for banners and lockup cards, 50 px for the cyan logo panel.
- **Borders:** 1.2-1.5 px hairlines. Active or highlighted edges may use a vertical white-to-transparent or cyan-to-transparent gradient stroke.
- **Glow:** soft radial washes at 20-30 % peak opacity, low-contrast and fading to transparent, with at most one dominant accent per area. Never glow text except the single hero title gradient.
- **Elevation:** one soft ambient shadow (`dy` 6-16 px, blur 5-16 px, 30-55 % black) plus a hairline. No stacked shadows.
- **Grid backdrop:** 32-40 px square lines at 6-9 % white, fading out radially or vertically.
- **Motion:** 2.5-5 s ambient loops (float, bob, chevron nudge, twinkle), a 12 s story loop for the animated logo, and a 12 s typing loop for the hero banner title. Easing: `ease-in-out` for ambient, short overshoot for icon pops, `linear` for the overall story timeline, `step-end` for the typewriter reveal. All animated assets must pause cleanly under `prefers-reduced-motion: reduce`.

---

## 6. Components

These are the visual patterns an Open WSA Next page can use with GitHub-safe Markdown and HTML. Live examples and copy-paste sources for each one live in [Documentation components](docs/DOCS_COMPONENTS.md).

| Component | Looks like | Where to use it |
| :--- | :--- | :--- |
| **Hero banner** | Dark rounded `docs-hero.svg` card: the animated logo on the left, a hairline divider, and the typed title, tagline, and footer on the right | Top of product and landing pages |
| **Brand lockup card** | Dark rounded card with mark, eyebrow, wordmark, tagline | Slides, organization profile, external listings |
| **Diagram card** | Mermaid flowchart on a neutral page; a short italic caption above or below | Architecture, flows, lifecycles |
| **Status table** | Markdown table with a Status column using the four canonical labels | Feature breakdowns and roadmaps |
| **Chips** | 34 px pill, 17 px radius, surface fill, hairline, colored dot + label | Hero chips, capability rows in artwork |
| **Callouts** | GitHub alert syntax (`> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`) | Orientation, safety, release status |
| **Code blocks** | Fenced block with a language tag; never inline styles in live HTML | Commands, source excerpts, fenced CSS examples |
| **Badges** | `shields.io` flat badges only in README headers and component examples | README status row |

### Badge colors

| Meaning | Color |
| :--- | :--- |
| Android / platform | `3DDC84` |
| Windows / host | `0078D4` |
| Brand / docs | `22D3EE` or `2DD4BF` |
| License / baseline | `2563EB` / `22C55E` |
| Warnings / attention | `F59E0B` |

Badges are the only third-party images allowed in content, and only in README headers and the badge section of [Documentation components](docs/DOCS_COMPONENTS.md).

---

## 7. Markdown-native diagrams

**Architecture diagrams, flowcharts, sequence diagrams, and state diagrams are written in Markdown - never exported as SVG for documentation.** They live in the `.md` file, render on GitHub through Mermaid, stay searchable and diffable, and degrade to readable source plus a text alternative on GitHub Pages (which does not run a Mermaid script).

Rules:

1. **Use a fenced `mermaid` block.** Pick the diagram type that matches the question: `flowchart` for structure and flow, `sequenceDiagram` for boot and request order, `stateDiagram-v2` for lifecycle and rollback.
2. **One diagram answers one question.** The heading and the sentence before the diagram state the question.
3. **Name things the way the product does.** Use exact binary, port, folder, and partition names (`OpenWsaService.exe`, `58526`, `boot.vhdx`). Line breaks in node labels use `<br/>`.
4. **Group with `subgraph`.** Host, VM boundary, guest, and storage are the standard groups. Keep nesting shallow - two levels at most.
5. **Keep labels short.** A node label is a noun phrase plus an optional second line. Put detail in the table beside the diagram.
6. **Always add a text alternative.** After every Mermaid block, add a one-sentence italic summary and a compact table or ordered list of the same facts. Screen readers, plain-text viewers, and GitHub Pages readers rely on it.
7. **Use ASCII maps sparingly.** A fenced `text` block is the right choice for a wide layered system picture or a folder tree that Mermaid would crowd.
8. **No SVG copies of documentation diagrams.** Do not add a `.svg` file that duplicates a Mermaid diagram. If an illustration needs artwork, it is a brand or product illustration governed by section 8, not a documentation diagram.

Canonical Mermaid palette (GitHub applies its own theme colors; this palette is for renderers that support `classDef`):

```mermaid
flowchart LR
    A["Open WsaSettings.exe<br/>settings"] -->|named pipe| B["OpenWsaDeviceHost.exe<br/>virtual displays"]
    B -->|"virtio-gpu + gfxstream"| C["Android 15 guest<br/>SurfaceFlinger"]
    C -->|"hwcomposer.windows.so"| D["WsaClient.exe<br/>DisplayHost"]
    D --> E["Win32 app window"]

    classDef host fill:#0C1117,stroke:#22D3EE,color:#F4F7FA
    classDef guest fill:#0C1117,stroke:#3DDC84,color:#F4F7FA
    classDef out fill:#0C1117,stroke:#6366F1,color:#F4F7FA
    class A,B,D host
    class C guest
    class E out
```

---

## 8. SVG illustration rules

SVG files are reserved for **the brand mark and product illustration parts**:

| Family | Files | Purpose |
| :--- | :--- | :--- |
| Brand mark | `docs/assets/logo-animated.svg`, `docs/assets/brand/logo-mark.svg` | Primary animated brand mark and its static, reusable mark |
| Brand typography | `docs/assets/brand/logo-wordmark.svg`, `docs/assets/brand/logo-lockup.svg` | Wordmark card and horizontal lockup |
| Hero illustration | `docs/assets/hero/hero-backdrop.svg`, `hero-logo.svg`, `hero-message.svg` | The three separate parts of the hero banner |
| Composed hero | `docs/assets/docs-hero.svg` | The three hero parts assembled as a 1200 x 480 banner |
| Static raster | `docs/assets/openwsa-logo.png` | Favicon, social preview, and static contexts; never overwrite or recompress it |

Every SVG must:

- declare `xmlns`, `viewBox`, and intrinsic `width`/`height`, plus `role="img"` and `aria-labelledby` pointing at a `<title>` and `<desc>`;
- carry its own dark canvas when text or light ink appears (brand cards, hero, backdrop); transparent silhouette marks (the logo mark) are the exception;
- use the token palette and hairline weights from this document;
- contain no `<script>`, no `<foreignObject>`, no external URLs, no remote fonts, no event attributes, and no embedded raster images;
- keep any animation in CSS inside the file, and give every animated file a `@media (prefers-reduced-motion: reduce)` block that shows a complete static state;
- stay under 64 KB where practical so it renders quickly in READMEs.

Naming: `logo-*.svg` for brand files, `hero-*.svg` inside `docs/assets/hero/`, and no new `*-flow.svg`, `*-pipeline.svg`, or `architecture.svg` files. Diagrams are Markdown.

---

## 9. Asset inventory

| Asset | Size | Use |
| :--- | :--- | :--- |
| [logo-animated.svg](docs/assets/logo-animated.svg) | 1024 x 1024 | Primary animated brand mark in every Markdown hero and in the organization profile (12 s eat-sleep-release loop) |
| [brand/logo-mark.svg](docs/assets/brand/logo-mark.svg) | 1024 x 1024 | Static logo mark from the branding kit (six app tiles) without the loop |
| [brand/logo-wordmark.svg](docs/assets/brand/logo-wordmark.svg) | 1200 x 320 | Wordmark card for listings and slides |
| [brand/logo-lockup.svg](docs/assets/brand/logo-lockup.svg) | 1200 x 440 | Horizontal mark + wordmark lockup |
| [hero/hero-backdrop.svg](docs/assets/hero/hero-backdrop.svg) | 1200 x 480 | Dark rounded card, grid, glows, frame, and vertical divider part of the hero |
| [hero/hero-logo.svg](docs/assets/hero/hero-logo.svg) | 460 x 460 | Current animated logo part of the hero (inlined from `logo-animated.svg`) |
| [hero/hero-message.svg](docs/assets/hero/hero-message.svg) | 700 x 400 | Eyebrow, typed title with cursor, tagline, and footer part of the hero |
| [docs-hero.svg](docs/assets/docs-hero.svg) | 1200 x 480 | Composed hero banner for README and docs home (animated logo + typing title) |
| [openwsa-logo.png](docs/assets/openwsa-logo.png) | 1024 x 1024 | Static raster fallback (unchanged) |

---

## 10. Do and don't

| Do | Don't |
| :--- | :--- |
| Put architecture and flows in fenced `mermaid` blocks with a text alternative | Export a diagram to SVG and embed it as the only explanation |
| Use one cyan accent and let hierarchy come from type and space | Decorate with rainbow gradients or multiple glows per card |
| Keep 1-1.5 px hairlines and 10-16 px radii | Add bevels, heavy shadows, or glossy buttons |
| Reuse `logo-animated.svg` as the hero mark on every page | Create a second stacked logo for one page or use the raster PNG as the hero mark |
| Draw a new hero part as a standalone SVG under `docs/assets/hero/` | Stretch, recolor, or overwrite an existing part for a one-off page |
| Give every diagram and image descriptive text | Use "diagram" or "image" as alt text |
| Show motion as a short, looping story with a reduced-motion state | Autoplay fast, flashing, or one-shot animation that cannot be paused |
| Name real binaries, files, ports, and folders in diagrams | Use vague labels such as "backend" or "service layer" |

---

## 11. Iteration guide

When you add or change a page:

1. Pick tokens from section 3 before inventing a color; if a new color is genuinely needed, add it to this file in the same change.
2. Check whether the page needs a diagram. If so, write Mermaid + a text alternative in Markdown first.
3. Check whether the page needs artwork. If it is brand or hero art, reuse an existing file; if it is a new illustration, split it into named parts and add each part here.
4. Keep badges, chips, and callouts consistent with section 6 and [Documentation components](docs/DOCS_COMPONENTS.md).
5. Verify the result on GitHub and on the GitHub Pages site, in light and dark themes, and at mobile width.
6. Run the checklist in [PTPDA](docs/PTPDA.md#reviewer-checklist) before merging.

---

## 12. Credits and license

The `DESIGN.md` format is inspired by [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md), released under the MIT License. No text, brand names, design tokens, fonts, or artwork from that collection were copied into this repository. All Open WSA Next visual assets are original and are licensed with the project under Apache-2.0. See [Third-party licenses](THIRD_PARTY_LICENSES.md) for the full attribution list.

**Related documents**

- [PTPDA](docs/PTPDA.md) - the documentation architecture every Markdown file follows
- [Documentation components](docs/DOCS_COMPONENTS.md) - live HTML and CSS examples with fenced sources
- [Documentation hub](docs/README.md) - the complete index and the published GitHub Pages home
- [Architecture](docs/ARCHITECTURE.md) - the system these diagrams and illustrations describe
- [Contributing](CONTRIBUTING.md) - how to propose changes to docs and visual assets
