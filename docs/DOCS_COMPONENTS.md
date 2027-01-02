---
description: "Copy-paste Open WSA Next documentation components for GitHub Markdown: safe HTML cards, details blocks, tables, keyboard keys, and what GitHub strips."
---

# Documentation components: HTML and CSS inside Markdown

**Open WSA Next documentation is Markdown-first, but it does not stop at plain text.** GitHub renders a safe subset of HTML directly inside `.md` files, so every guide in this repository can contain live HTML cards, collapsible `<details>` blocks, `<kbd>` shortcuts, aligned tables, and `<picture>` elements — and every guide also shows the HTML and CSS source in fenced code blocks so you can copy it into your own page.

This page is the copy-paste component library for those pages. Each component comes with a **live example** (rendered by GitHub as you read this file), the **HTML source**, the **CSS source**, and a plain statement of **what GitHub renders versus what it strips**. Every file follows [PTPDA](PTPDA.md), and the documentation website is Markdown-only: GitHub Pages renders these pages with Jekyll and a standard theme, so the CSS below is optional material for your own renderer rather than a stylesheet this repository loads.

> [!TIP]
> **In a hurry?** Read [The 60-second rules](#the-60-second-rules), copy the component you need, and check your work with the [contributor checklist](#contributor-checklist). If you only remember one thing: **GitHub keeps semantic HTML and strips `<style>`, `<script>`, and inline `style="…"` attributes.**

**In this guide:**

| Section | What you will find |
| :--- | :--- |
| [The 60-second rules](#the-60-second-rules) | What survives GitHub's sanitizer, what disappears, and why |
| [Code block languages](#code-block-languages) | The fence tags this repository uses and what they render |
| [Hero header](#1-hero-header) | Centered logo, title, tagline, badges, and language switcher |
| [Badge row](#2-badge-row) | Static and linked shields.io badges plus an HTML fallback |
| [Animated SVG brand mark and hero banner](#3-animated-svg-brand-mark-and-hero-banner) | Embedding `logo-animated.svg`, the brand parts, and the hero parts |
| [Callout cards](#4-callout-cards) | GitHub alert syntax and pure-HTML callout tables |
| [Feature card grid](#5-feature-card-grid) | Multi-column feature cards built from HTML tables |
| [Comparison table](#6-comparison-table) | Markdown comparison tables with alignment and `<br>` |
| [Collapsible `<details>`](#7-collapsible-details) | FAQ answers and long code blocks that stay out of the way |
| [Steps and timeline](#8-steps-and-timeline) | Numbered workflows as HTML tables and ordered lists |
| [Stat cards](#9-stat-cards) | Four-up headline numbers |
| [Theme-aware `<picture>`](#10-theme-aware-picture) | Images that can switch with light and dark mode |
| [Keyboard shortcuts](#11-keyboard-shortcuts) | `<kbd>` styling for shortcuts like <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> |
| [Anchor navigation](#12-anchor-navigation) | Back-to-top links, heading anchors, and in-page jumps |
| [Mermaid diagrams](#13-mermaid-diagrams) | Native GitHub flowcharts with a text alternative |
| [Table of contents pattern](#14-table-of-contents-pattern) | A collapsible TOC that stays tidy at the top of a README |
| [Design tokens and CSS classes](#design-tokens-and-css-classes) | The optional `:root` tokens used by the examples and the `ow-*` naming kit |
| [Best practices](#html-in-markdown-best-practices) | Rules that keep HTML inside Markdown maintainable |
| [Accessibility](#accessibility-on-github) | Alt text, headings, tables, motion, and contrast |
| [Contributor checklist](#contributor-checklist) | Twelve checks before you open a pull request |

---

## The 60-second rules

GitHub runs Markdown through a sanitizer before it reaches your browser. The sanitizer keeps tags and attributes it considers safe and **removes everything else**, including the contents of `<style>` and `<script>` blocks. That single fact explains every "why does my page look different on GitHub?" question.

| Element or attribute | On GitHub (`.md` rendered in the repo) | On the GitHub Pages docs website (Jekyll theme) |
| :--- | :--- | :--- |
| `<div>`, `<p>`, `<span>`, `<br>`, `<hr>` | **Kept** | **Kept** |
| Headings `<h1>`–`<h6>` | **Kept** (GitHub adds an anchor link) | **Kept** |
| `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` | **Kept** | **Kept** |
| `align`, `width`, `height`, `valign`, `colspan`, `rowspan`, `title` | **Kept** on the elements that accept them | **Kept** |
| `<a href="…">`, `<img src="…" alt="…">` | **Kept** (relative links are resolved against the repository) | **Kept** |
| `<details>`, `<summary>` | **Kept** | **Kept** |
| `<kbd>`, `<sub>`, `<sup>`, `<samp>`, `<code>`, `<pre>` | **Kept** | **Kept** |
| `<picture>`, `<source>` | **Kept** | **Kept** |
| `<style>` blocks | **Stripped** (the CSS text disappears) | **Not used** — the site uses only the standard theme stylesheet; live repository Markdown must not contain them |
| `<script>` blocks | **Stripped** | **Not used** — the site ships no JavaScript; live repository Markdown must not contain them |
| Inline `style="…"` attributes | **Stripped** from every tag | **Avoid** — never add them to live Markdown because GitHub strips them |
| `class="…"` attributes | Passed through, but there is no stylesheet to match them on GitHub | Passed through, but only the theme's classes are styled; the `ow-*` classes are optional examples |
| `onclick`, `onerror`, `onload`, other `on*` handlers | **Stripped** | Avoid — inline handlers are an accessibility and security smell |
| `<iframe>`, `<object>`, `<embed>`, `<form>`, `<input>`, `<button>` | **Stripped** | Avoid unless a page truly needs it |
| `<link rel="stylesheet">` | **Stripped** | **Not used** — the Jekyll theme supplies the stylesheet |
| Markdown inside a raw HTML block | **Not parsed** — write HTML or leave blank lines and close the block | **Not parsed** — write HTML inside the block, as required on GitHub |

**Why does GitHub strip styles?** Because a README is rendered on a page that also holds GitHub's own navigation, sign-in forms, and other repositories' content. Arbitrary CSS or JavaScript in one repository could overlay a fake login form or read another tab's data. The sanitizer is GitHub's safety boundary, and it is the reason this library has **two lives**:

1. **GitHub-safe HTML** — semantic tags with presentational attributes (`align`, `width`, `height`) that render acceptably without any CSS at all.
2. **Optional CSS for your own renderer** — the same structure with `class="…"` names from the `ow-*` examples below. GitHub and the Jekyll-based docs website do not load this CSS; copy it only if you render these Markdown files somewhere you control.

**The golden rule:** *build the component so it reads well on GitHub with no CSS, then add classes only as optional progressive enhancement.*

---

## Code block languages

A fence tag tells GitHub which syntax highlighter to use. GitHub supports `html`, `css`, `powershell`, `cpp`, `c`, `java`, `json`, `xml`, `bash`, `shell`, `python`, `text`, and `mermaid`. Use them deliberately:

| Fence tag | Use it for | Example in this repository |
| :--- | :--- | :--- |
| `html` | Markdown-embedded HTML, manifests, static pages | this page; [Installation](INSTALLATION.md) |
| `css` | Design tokens, optional styles, component styles | this page; [README](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md) |
| `powershell` | Installer, verification, build, and diagnostics commands | [Installation](INSTALLATION.md), [Building](BUILDING.md) |
| `cpp` | Host C++20 excerpts | [Architecture](ARCHITECTURE.md) |
| `c` | Guest HAL and init excerpts | [Architecture](ARCHITECTURE.md) |
| `json` | `openwsa-rom-v1` manifests and bridge RPC payloads | [Custom ROM guide](CUSTOM_ROM_GUIDE.md) |
| `xml` | `AppxManifest.OpenWsa.xml` excerpts | [Architecture](ARCHITECTURE.md) |
| `text` | Directory trees, diagrams, Kconfig fragments, plain output | [Architecture](ARCHITECTURE.md) |
| `mermaid` | Flowcharts rendered natively by GitHub | [Architecture](ARCHITECTURE.md) |
| `bash` / `shell` | Linux-side build helpers | [Building](BUILDING.md) |

> [!NOTE]
> Always add a language tag to a fence. Untagged fences render as plain text and lose highlighting; `text` is the correct tag when no highlighter fits (for example a directory tree or a kernel config fragment).

---

## 1. Hero header

**What it is:** the centered block at the top of the [README](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md) and the guide pages — logo, product name, one-line pitch, badge row, and language switcher. **When to use it:** once, at the very top of a README or a landing guide. Never in the middle of a document.

### Live example

<div align="center">

<img src="assets/logo-animated.svg" width="96" height="96" alt="Animated Open WSA Next logo" />

### Open WSA Next

**Android apps, native Windows windows.**

<sub>Android 15 QPR2 (API 35) · Linux 6.6 LTS · Windows 11 x64 · Apache-2.0</sub>

</div>

### HTML source

```html
<div align="center">

<img src="assets/logo-animated.svg" width="96" height="96" alt="Animated Open WSA Next logo" />

### Open WSA Next

**Android apps, native Windows windows.**

<sub>Android 15 QPR2 (API 35) · Linux 6.6 LTS · Windows 11 x64 · Apache-2.0</sub>

</div>
```

Notice the blank lines: Markdown inside a `<div>` is only parsed when it is separated from the HTML tags by an empty line, and even then the behavior differs between renderers. The safest hero mixes **only a little** Markdown (the `###` heading and `**bold**` pitch) with plain HTML, exactly as above.

### CSS source (optional — for your own renderer)

```css
.ow-hero {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 40px 24px 28px;
  text-align: center;
  background:
    radial-gradient(60% 80% at 20% 0%, var(--glow-1), transparent 70%),
    radial-gradient(50% 70% at 85% 10%, var(--glow-2), transparent 70%),
    var(--bg);
}

.ow-hero img {
  width: 96px;
  height: 96px;
  filter: drop-shadow(0 18px 34px rgba(34, 211, 238, 0.25));
}

.ow-hero h1 {
  margin: 4px 0 0;
  font-size: clamp(2rem, 5vw, 3.4rem);
  letter-spacing: -0.03em;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.ow-hero p {
  margin: 0;
  color: var(--muted);
  font-size: 1.05rem;
}

.ow-hero sub {
  color: var(--faint);
  font-size: 0.8rem;
  letter-spacing: 0.02em;
}
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| `<div align="center">`, the `<img>` with `width`/`height`/`alt`, the `###` heading, `**bold**`, `<sub>` | The `.ow-hero` rules (no stylesheet), any `style="…"` you add |
| `align="center"` centering | `background`, `filter`, gradient text |

**Why it works without CSS:** centering comes from the `align` attribute, sizing from `width` and `height`, and emphasis from Markdown — all GitHub-safe.

---

## 2. Badge row

**What it is:** the row of small status pills under the hero. **When to use it:** once at the top of a README; sparingly elsewhere (one or two inline badges in a guide is fine).

### Live example

![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)
![Android](https://img.shields.io/badge/Android-15%20QPR2%20%28API%2035%29-3DDC84.svg)
![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)
![Platform](https://img.shields.io/badge/Windows-11%20x64%20%28WinUI%203%29-0078D4.svg)
[![Baseline](https://img.shields.io/badge/Baseline-v2.3.0-22c55e.svg)](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md)

### Markdown and HTML source

```markdown
![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)
![Android](https://img.shields.io/badge/Android-15%20QPR2%20%28API%2035%29-3DDC84.svg)
![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)
![Platform](https://img.shields.io/badge/Windows-11%20x64%20%28WinUI%203%29-0078D4.svg)
[![Baseline](https://img.shields.io/badge/Baseline-v2.3.0-22c55e.svg)](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md)
```

If you need the badges in a centered, explicitly sized row, write them as HTML. Static shields.io badges work as plain `<img>` tags, and linked badges are an `<a>` wrapping an `<img>`:

```html
<p align="center">
  <a href="https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-Apache--2.0-blue.svg" alt="License: Apache-2.0" height="20" /></a>
  <img src="https://img.shields.io/badge/Android-15%20QPR2%20%28API%2035%29-3DDC84.svg" alt="Android 15 QPR2 (API 35)" height="20" />
  <img src="https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg" alt="Linux 6.6 LTS kernel" height="20" />
  <img src="https://img.shields.io/badge/Windows-11%20x64%20%28WinUI%203%29-0078D4.svg" alt="Windows 11 x64 with WinUI 3" height="20" />
  <a href="https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md"><img src="https://img.shields.io/badge/Baseline-v2.3.0-22c55e.svg" alt="Current baseline: v2.3.0" height="20" /></a>
</p>
```

> [!TIP]
> Badge text is baked into the image URL. `--` is shields.io's escape for a literal hyphen, `%20` is a space, and `%2F` is a slash. Because the text lives in the image, **always write a real `alt` attribute** (or Markdown alt text) so screen readers and text-only browsers still get the information.

### CSS source (the `ow-badges` kit)

```css
.ow-badges {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 14px 0 0;
}

.ow-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-pill);
  background: var(--chip-bg);
  color: var(--muted);
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-decoration: none;
  transition: background var(--t-fast), border-color var(--t-fast), color var(--t-fast);
}

.ow-badge:hover {
  background: var(--chip-bg-hover);
  border-color: var(--border-strong);
  color: var(--text-strong);
}

.ow-badge--green { border-color: var(--good-border); color: var(--good); }
.ow-badge--cyan  { border-color: var(--info-border); color: var(--info); }
.ow-badge--violet { border-color: rgba(167, 139, 250, 0.35); color: #c4b5fd; }
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| Markdown images, linked images, `height="20"` on `<img>`, the `alt` text | `.ow-badge` classes and `:hover` styles; external images depend on `img.shields.io` being reachable |

---

## 3. Animated SVG brand mark and hero banner

**What it is:** an animated, self-contained SVG embedded with `<img>`. Open WSA Next ships [`logo-animated.svg`](assets/logo-animated.svg), the static brand parts under [`brand/`](assets/brand/logo-mark.svg), the three separate hero parts under [`hero/`](assets/hero/hero-backdrop.svg), and the composed [`docs-hero.svg`](assets/docs-hero.svg). SVG files are reserved for the brand mark and product illustration; architecture and flow diagrams are Markdown-native Mermaid blocks (see [section 13](#13-mermaid-diagrams)). **When to use it:** as the hero mark, the README banner, or a visual overview at the top of a product page.

### Live example

<p align="center">
  <a href="assets/logo-animated.svg"><img src="assets/logo-animated.svg" width="132" height="132" alt="Animated Open WSA Next logo: three glossy panels with a cyan smiling face, two antennae, and seven floating app icons that the face eats, sleeps, and releases" /></a>
</p>

### HTML source

```html
<p align="center">
  <a href="assets/logo-animated.svg"><img src="assets/logo-animated.svg" width="132" height="132" alt="Animated Open WSA Next logo: three glossy panels with a cyan smiling face, two antennae, and seven floating app icons that the face eats, sleeps, and releases" /></a>
</p>
```

A full-width banner uses the same idea with `width="100%"`:

```html
<img src="assets/docs-hero.svg" alt="Open WSA Next hero banner: the animated logo on the left and the title Open WSA Next typed out beside the tagline Android apps, native Windows windows" width="100%" />
```

The banner is a 1200 x 480 SVG composed from three parts (backdrop, animated logo, and typing message). Its title types itself out in a 12-second loop, the cursor blinks while the title rests, and under `prefers-reduced-motion` the complete title and cursor are shown statically.

### CSS source (optional — for your own renderer)

```css
.ow-banner {
  display: block;
  width: 100%;
  max-width: 1080px;
  margin: 22px auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  background: var(--grad-inset);
  box-shadow: 0 24px 60px rgba(2, 8, 20, 0.55);
}

.ow-banner img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: inherit;
}

@media (prefers-reduced-motion: reduce) {
  .ow-banner img { animation: none; }
}
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| `<img>` with a relative `.svg` source, `width`, `height`, `alt`; the SVG's own `<style>` and SMIL/CSS animations play because the SVG is loaded as an image | `<object>`, `<embed>`, `<iframe>`, and inline `<svg>…</svg>` animations that depend on page CSS — GitHub sanitizes or isolates them. Inline `<svg>` is partially supported but its `<style>` blocks are removed, so animated diagrams must be **external `.svg` files referenced with `<img>`** |

> [!IMPORTANT]
> Open WSA Next **brand and hero artwork** is designed with its **own dark canvas** (or as a complete silhouette mark), so it stays readable on GitHub's light theme as well as its dark theme. Architecture and flow diagrams are not SVG files: they are Markdown-native Mermaid blocks with text alternatives, as described in [section 13](#13-mermaid-diagrams).

---

## 4. Callout cards

**What it is:** a colored note, tip, warning, or important box. GitHub has **native alert syntax** that renders as a styled callout on github.com and in most Markdown viewers. For places where you need a card with a title and a link, an HTML `<table>` card works everywhere.

### Live example A: GitHub alerts

> [!NOTE]
> A note adds context or background. Use it when the reader can safely skip the paragraph.

> [!TIP]
> A tip shares a faster or easier way. Use it for shortcuts, recommended settings, and "most people should…" advice.

> [!IMPORTANT]
> Important information affects whether something works. Use it for prerequisites and must-do steps.

> [!WARNING]
> A warning describes something that can lose data or break an installation. Use it before flashing, deleting, or re-locking.

> [!CAUTION]
> Reserve caution for irreversible, high-impact actions. If everything is a warning, nothing is.

### Source A — alert syntax

```markdown
> [!NOTE]
> A note adds context or background.

> [!TIP]
> A tip shares a faster or easier way.

> [!IMPORTANT]
> Important information affects whether something works.

> [!WARNING]
> A warning describes something that can lose data or break an installation.
```

### Live example B: HTML table card

<table>
  <tr>
    <td>
      <h4>Before you flash</h4>
      <p>Unlocking the bootloader <strong>wipes user data</strong>. Copy <code>LocalCache\userdata.vhdx</code> while Open WSA Next is stopped, or back up inside Android first.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/FLASHING_AND_RECOVERY.html#safety-checklist">Read the safety checklist →</a></p>
    </td>
  </tr>
</table>

### Source B — HTML table card

```html
<table>
  <tr>
    <td>
      <h4>Before you flash</h4>
      <p>Unlocking the bootloader <strong>wipes user data</strong>. Copy <code>LocalCache\userdata.vhdx</code> while Open WSA Next is stopped, or back up inside Android first.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/FLASHING_AND_RECOVERY.html#safety-checklist">Read the safety checklist →</a></p>
    </td>
  </tr>
</table>
```

### CSS source — callout cards for your own renderer

```css
.ow-callout {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  margin: 18px 0;
  padding: 16px 18px;
  border: 1px solid var(--info-border);
  border-radius: var(--radius-md);
  background: var(--callout-bg);
  color: var(--text);
}

.ow-callout__icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: rgba(56, 189, 248, 0.16);
  color: var(--info);
  font-weight: 700;
}

.ow-callout__title {
  margin: 0 0 4px;
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--info);
}

.ow-callout p { margin: 0; color: var(--muted); }
.ow-callout p + p { margin-top: 8px; }

.ow-callout--good {
  border-color: var(--good-border);
  background: var(--good-bg);
}
.ow-callout--good .ow-callout__icon,
.ow-callout--good .ow-callout__title { color: var(--good); }

.ow-callout--warn {
  border-color: var(--warn-border);
  background: var(--warn-bg);
}
.ow-callout--warn .ow-callout__icon,
.ow-callout--warn .ow-callout__title { color: var(--warn); }
```

**HTML for the same callout with your own stylesheet** (only works where that stylesheet is loaded):

```html
<div class="ow-callout ow-callout--warn" role="note">
  <span class="ow-callout__icon" aria-hidden="true">!</span>
  <div>
    <p class="ow-callout__title">Before you flash</p>
    <p>Unlocking the bootloader wipes user data. Back up first.</p>
  </div>
</div>
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!CAUTION]` become native colored callouts with icons; the `<table>` card renders with its heading, paragraph, inline code, and link | The `ow-callout` classes and colors; `role="note"` is harmless but the custom icon styling is gone |

> [!NOTE]
> GitHub alert markers only work at the **start of a blockquote** and must be the first line of the quote. A blank line between two alerts creates two separate cards. Older Markdown viewers that do not understand alerts show the literal `[!NOTE]` text inside a quote — which is exactly what you see in a plain-text editor, and still readable.

---

## 5. Feature card grid

**What it is:** a row or grid of short feature summaries. GitHub has no CSS grid, so the trick is an **HTML table** whose cells contain headings, short paragraphs, and links.

### Live example

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Real Windows windows</h3>
      <p>Every app gets its own resizable window with a title bar, taskbar entry, and Alt+Tab support.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/GPU_AND_DISPLAY.html">Display pipeline →</a></p>
    </td>
    <td width="50%" valign="top">
      <h3>Zero-copy graphics</h3>
      <p>Guest Vulkan, ANGLE, and host Direct3D 11 share textures through WDDM NT handles.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/GPU_COMPATIBILITY_PLAN.html">GPU compatibility →</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Private by default</h3>
      <p>WFP isolation blocks the host and LAN by default. Local network access is an explicit switch.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/NETWORKING_AND_BRIDGES.html">Networking and bridges →</a></p>
    </td>
    <td width="50%" valign="top">
      <h3>Recovery built in</h3>
      <p>A virtual bootloader, AOSP Recovery, fastbootd, and rollback snapshots ship with the product.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/FLASHING_AND_RECOVERY.html">Flashing and recovery →</a></p>
    </td>
  </tr>
</table>

### HTML source

```html
<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Real Windows windows</h3>
      <p>Every app gets its own resizable window with a title bar, taskbar entry, and Alt+Tab support.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/GPU_AND_DISPLAY.html">Display pipeline →</a></p>
    </td>
    <td width="50%" valign="top">
      <h3>Zero-copy graphics</h3>
      <p>Guest Vulkan, ANGLE, and host Direct3D 11 share textures through WDDM NT handles.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/GPU_COMPATIBILITY_PLAN.html">GPU compatibility →</a></p>
    </td>
  </tr>
</table>
```

Add a second `<tr>` for more rows. For a three-up layout use `width="33%"`; on narrow screens GitHub allows cells to wrap, which is acceptable for short cards.

### CSS source — a real grid for your own renderer

```css
.ow-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin: 22px 0;
}

.ow-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--grad-card);
  box-shadow: 0 16px 38px rgba(2, 8, 20, 0.35);
  transition: transform var(--t-base), border-color var(--t-base), box-shadow var(--t-base);
}

.ow-card:hover {
  transform: translateY(-3px);
  border-color: var(--border-strong);
  box-shadow: 0 22px 48px rgba(2, 8, 20, 0.5);
}

.ow-card h3 {
  margin: 0;
  font-size: 1.02rem;
  color: var(--text-strong);
}

.ow-card p {
  margin: 0;
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.65;
}

.ow-card a {
  margin-top: auto;
  color: var(--accent-bright);
  font-weight: 600;
  text-decoration: none;
}

.ow-card a:hover { text-decoration: underline; }
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| The table, the 50% widths, top vertical alignment, headings, paragraphs, links | The hover lift, rounded corners, gradient cards, and grid gaps from `.ow-card`; `<style>` blocks are removed so the HTML table is the only grid GitHub will honor |

---

## 6. Comparison table

**What it is:** the Markdown pipe table used throughout the guides. GitHub renders it with alternating row shading, and it is far easier to maintain than HTML. **When to use it:** anything with three or more columns or many rows; use `<br>` for a line break inside a cell and `<sub>`/`<sup>` for small annotations.

### Live example

| Layer | Format | Mode | Contents |
| :--- | :--- | :---: | :--- |
| `system` | ext4 in VHDX | Read-only | Android system image, framework, apps |
| `vendor` | ext4 in VHDX | Read-only | WSA-derived API 33 vendor, Windows HALs, ARM translation |
| `userdata` | ext4 in VHDX | Read-write | User apps and data |
| `boot` | VHDX containing boot image | — | `ANDROID!` boot image (kernel ≤ 64 MiB, ramdisk ≤ 32 MiB) |
| `misc` | VHDX | Read-write | Bootloader Control Block (BCB) |

### Markdown source

```markdown
| Layer | Format | Mode | Contents |
| :--- | :--- | :---: | :--- |
| `system` | ext4 in VHDX | Read-only | Android system image, framework, apps |
| `vendor` | ext4 in VHDX | Read-only | WSA-derived API 33 vendor, Windows HALs, ARM translation |
| `userdata` | ext4 in VHDX | Read-write | User apps and data |
| `boot` | VHDX containing boot image | — | `ANDROID!` boot image (kernel ≤ 64 MiB, ramdisk ≤ 32 MiB) |
| `misc` | VHDX | Read-write | Bootloader Control Block (BCB) |
```

Alignment is set by the separator row: `:---` left, `:---:` center, `---:` right. Put identifiers in backticks so they render as code, and keep long cells short with `<br>`, `<sub>`, or `<sup>`:

```markdown
| Package | GMS | Root | Notes |
| :--- | :---: | :---: | :--- |
| `Stock` | — | — | Cleanest AOSP-style install |
| `GMS` | Minimal | — | Play Store and Play Services without root |
| `Addon-MinimalGMS` | Adds GMS | — | Flashed from Recovery on a Stock install |
```

### HTML source — when a table needs merged cells

Markdown tables cannot merge cells. When you need `colspan`, `rowspan`, or a caption, switch to HTML:

```html
<table>
  <thead>
    <tr>
      <th align="left" scope="col">Partition</th>
      <th align="left" scope="col">Format</th>
      <th align="center" scope="col">Mode</th>
      <th align="left" scope="col">Contents</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>userdata</code></td>
      <td>ext4 in VHDX</td>
      <td align="center">Read-write</td>
      <td>User apps and data</td>
    </tr>
    <tr>
      <td><code>metadata</code></td>
      <td>ext4 in VHDX</td>
      <td align="center">Read-write</td>
      <td>Android metadata partition</td>
    </tr>
  </tbody>
</table>
```

### CSS source — comparison table styling for your own renderer

```css
.ow-table-wrap {
  margin: 20px 0;
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--grad-card-soft);
}

.ow-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.ow-table th {
  padding: 12px 14px;
  background: rgba(125, 211, 252, 0.06);
  color: var(--text-strong);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-align: left;
  text-transform: uppercase;
}

.ow-table td {
  padding: 11px 14px;
  border-top: 1px solid var(--divider);
  color: var(--muted);
  vertical-align: top;
}

.ow-table tbody tr:hover td { background: var(--row-hover); }
.ow-table code { color: var(--accent-bright); }
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| Markdown tables with alignment, inline code, `<br>`, `<sub>`, `<sup>`; HTML tables with `colspan`, `rowspan`, `<th scope="col">` | `.ow-table` classes, hover rows, rounded container, custom uppercase header styling |

---

## 7. Collapsible `<details>`

**What it is:** a native disclosure widget. The summary is always visible; the body opens on click. **When to use it:** long code listings, optional deep dives, FAQ answers, and the README table of contents. **When not to use it:** essential safety warnings or steps the reader must see — collapsed content is easy to miss.

### Live example — a collapsible FAQ

<details>
<summary><strong>Why does resizing an app window not restart it?</strong></summary>

<p>The virtual display is created once at the monitor's maximum size. Resizing only moves the DirectComposition clip rectangle and sends new bounds to Android Freeform, which reflows the app in place. No display is hot-plugged and no activity is restarted.</p>
<p>See <a href="https://open-source-wsa.github.io/Open-WSA-Next/GPU_AND_DISPLAY.html#why-resizing-never-restarts-the-app">GPU and display § Why resizing never restarts the app</a> for the five-step walkthrough.</p>

</details>

### Live example — a collapsible code listing

<details>
<summary><strong>Show the <code>VmConfigBuilder.cpp</code> disk order excerpt</strong></summary>

```cpp
disks_.push_back({InternString(sysPath),    ext4Str, emptyStr, kWslCoreDiskFlagReadOnly | kWslCoreDiskFlagRootFs, 0});
disks_.push_back({InternString(venPath),    ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(sysExtPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(prodPath),   ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(params.userdataVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
disks_.push_back({InternString(params.metadataVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
if (!params.bootVhdxPath.empty()) {
    disks_.push_back({InternString(params.bootVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
}
if (!params.miscVhdxPath.empty()) {
    disks_.push_back({InternString(params.miscVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
}
```

</details>

### HTML source

```html
<details>
<summary><strong>Why does resizing an app window not restart it?</strong></summary>

<p>The virtual display is created once at the monitor's maximum size. Resizing only moves the DirectComposition clip rectangle and sends new bounds to Android Freeform, which reflows the app in place.</p>

</details>

<details>
<summary><strong>Show the <code>VmConfigBuilder.cpp</code> disk order excerpt</strong></summary>

```cpp
disks_.push_back({InternString(sysPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly | kWslCoreDiskFlagRootFs, 0});
```

</details>
```

Two rules make `<details>` reliable on GitHub:

1. **Leave a blank line after `</summary>` and before `</details>`** when the body contains Markdown (paragraphs, fenced code, lists). Without the blank lines, Markdown inside the block is not parsed and code fences show as literal text.
2. **Use `<summary>` as the first child** of `<details>`. Put a `<strong>` or inline `<code>` inside it for emphasis.

### CSS source — styling the disclosure marker

```css
.ow-details {
  margin: 16px 0;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--grad-card-soft);
  overflow: hidden;
}

.ow-details > summary {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  cursor: pointer;
  list-style: none;
  color: var(--text-strong);
  font-weight: 600;
}

.ow-details > summary::-webkit-details-marker { display: none; }

.ow-details > summary::before {
  content: "";
  width: 8px;
  height: 8px;
  border-right: 2px solid var(--accent);
  border-bottom: 2px solid var(--accent);
  transform: rotate(-45deg);
  transition: transform var(--t-fast);
}

.ow-details[open] > summary::before { transform: rotate(45deg); }
.ow-details > summary:focus-visible { outline: 2px solid var(--accent-2); outline-offset: -2px; }

.ow-details__body {
  padding: 0 18px 16px;
  color: var(--muted);
}
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| `<details>`, `<summary>`, the default triangle marker, Markdown inside the body when blank lines are present, nested code fences | Custom marker glyphs, `.ow-details` styling, animations. Do not add `open` unless the content truly must be visible by default |

---

## 8. Steps and timeline

**What it is:** an ordered workflow where each step has a number, a title, and a short explanation. Markdown ordered lists work, but an HTML table gives each step a fixed number column and keeps the text aligned.

### Live example — HTML step table

<table>
  <tr>
    <td align="center" width="56" valign="top"><h3>1</h3></td>
    <td valign="top">
      <h4>Download and verify</h4>
      <p>Get your package and <code>SHA256SUMS.txt</code>, then compare hashes with <code>Get-FileHash</code>.</p>
    </td>
  </tr>
  <tr>
    <td align="center" width="56" valign="top"><h3>2</h3></td>
    <td valign="top">
      <h4>Extract to a permanent folder</h4>
      <p>Use a path such as <code>D:\OpenWSA</code>. Do not move it after installing.</p>
    </td>
  </tr>
  <tr>
    <td align="center" width="56" valign="top"><h3>3</h3></td>
    <td valign="top">
      <h4>Run <code>Run-Install.cmd</code></h4>
      <p>Accept the administrator prompt and wait for the first boot (one to three minutes).</p>
    </td>
  </tr>
</table>

### HTML source

```html
<table>
  <tr>
    <td align="center" width="56" valign="top"><h3>1</h3></td>
    <td valign="top">
      <h4>Download and verify</h4>
      <p>Get your package and <code>SHA256SUMS.txt</code>, then compare hashes with <code>Get-FileHash</code>.</p>
    </td>
  </tr>
  <tr>
    <td align="center" width="56" valign="top"><h3>2</h3></td>
    <td valign="top">
      <h4>Extract to a permanent folder</h4>
      <p>Use a path such as <code>D:\OpenWSA</code>. Do not move it after installing.</p>
    </td>
  </tr>
</table>
```

### Live example — Markdown timeline with `<kbd>`

1. **Hold <kbd>Shift</kbd> during the cold-boot splash** to open the boot menu.
2. **Choose Recovery** and wait for the recovery screen.
3. **Apply update from local file** and pick the `openwsa-rom-v1` package.
4. **Reboot** and watch the first boot complete.

Source:

```markdown
1. **Hold <kbd>Shift</kbd> during the cold-boot splash** to open the boot menu.
2. **Choose Recovery** and wait for the recovery screen.
3. **Apply update from local file** and pick the `openwsa-rom-v1` package.
4. **Reboot** and watch the first boot complete.
```

### CSS source — timeline styling

```css
.ow-steps {
  position: relative;
  display: grid;
  gap: 18px;
  margin: 22px 0;
  padding: 0 0 0 8px;
  list-style: none;
  counter-reset: ow-step;
}

.ow-steps::before {
  content: "";
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: 23px;
  width: 2px;
  background: linear-gradient(180deg, var(--accent-4), var(--accent-2), transparent);
  opacity: 0.45;
}

.ow-steps li {
  position: relative;
  display: grid;
  grid-template-columns: 34px 1fr;
  gap: 14px;
  counter-increment: ow-step;
}

.ow-steps li::before {
  content: counter(ow-step);
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--active-border);
  border-radius: 50%;
  background: var(--active-bg);
  color: var(--accent-bright);
  font-weight: 700;
  font-size: 0.85rem;
}

.ow-steps strong { display: block; color: var(--text-strong); margin-bottom: 2px; }
.ow-steps span { color: var(--muted); font-size: 0.9rem; }
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| HTML step tables with the big number column, `<h4>` titles, and aligned `<kbd>` keys; ordered Markdown lists with bold lead-ins | The connecting gradient line, circular counter badges, and spacing from `.ow-steps` |

---

## 9. Stat cards

**What it is:** three or four big headline numbers with a short caption, used at the top of a release note or an overview page. Implemented on GitHub as a one-row HTML table; implemented with the optional CSS grid below in a renderer that loads it.

### Live example

<table>
  <tr>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>current baseline</sub></td>
    <td align="center" width="25%"><h3>API 35</h3><sub>Android 15 QPR2 · x86_64</sub></td>
    <td align="center" width="25%"><h3>0</h3><sub>display hot-plugs during live resize</sub></td>
    <td align="center" width="25%"><h3>8 + 1</h3><sub>UI languages + Follow Windows</sub></td>
  </tr>
</table>

### HTML source

```html
<table>
  <tr>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>current baseline</sub></td>
    <td align="center" width="25%"><h3>API 35</h3><sub>Android 15 QPR2 · x86_64</sub></td>
    <td align="center" width="25%"><h3>0</h3><sub>display hot-plugs during live resize</sub></td>
    <td align="center" width="25%"><h3>8 + 1</h3><sub>UI languages + Follow Windows</sub></td>
  </tr>
</table>
```

### CSS source

```css
.ow-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 14px;
  margin: 24px 0;
}

.ow-stat {
  padding: 18px 16px;
  text-align: center;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--grad-card);
}

.ow-stat strong {
  display: block;
  font-size: 1.65rem;
  line-height: 1.1;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.ow-stat span {
  display: block;
  margin-top: 6px;
  color: var(--muted);
  font-size: 0.78rem;
}
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| The four-up table with bold numbers and small `<sub>` captions | Gradient text, rounded cards, equal-height grid; numbers should therefore be plain and self-explanatory without color |

---

## 10. Theme-aware `<picture>`

**What it is:** a `<picture>` element with `<source media="(prefers-color-scheme: dark)">` so a browser can pick a different image for light and dark mode.

### Live example

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs-hero.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/docs-hero.svg" />
  <img src="assets/docs-hero.svg" alt="Open WSA Next hero banner: the animated logo on the left and the title Open WSA Next typed out beside the tagline Android apps, native Windows windows" width="100%" />
</picture>

### HTML source

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/docs-hero.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/docs-hero.svg" />
  <img src="assets/docs-hero.svg" alt="Open WSA Next hero banner: the animated logo on the left and the title Open WSA Next typed out beside the tagline Android apps, native Windows windows" width="100%" />
</picture>
```

> [!NOTE]
> The hero banner and brand cards shipped in this repository have their **own dark canvas**, so the example above points both sources at the same SVG on purpose - it renders correctly on GitHub's light and dark themes. When you add a light-only variant of a new illustration, give it a `-light.svg` suffix and point the `light` source at it. The fallback `<img>` is mandatory: it is what GitHub and screen readers use when `<source>` is ignored.

### CSS source — theme-aware borders for images

```css
.ow-figure {
  margin: 24px 0;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--grad-inset);
}

.ow-figure img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--radius-sm);
}

.ow-figure figcaption {
  margin-top: 10px;
  color: var(--faint);
  font-size: 0.8rem;
  text-align: center;
}

@media (prefers-color-scheme: light) {
  .ow-figure { border-color: rgba(15, 23, 42, 0.14); }
}
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| `<picture>` with `<source media>` and the fallback `<img>`; GitHub's own theme (`prefers-color-scheme`) drives which source is chosen | `style` attributes, custom `figcaption` styling, and CSS filters; keep the illustration readable in both schemes by baking the background into the SVG |

---

## 11. Keyboard shortcuts

**What it is:** the HTML `<kbd>` element for keys the reader should press. GitHub styles `<kbd>` natively as a small raised keycap, which makes instructions like "press <kbd>Win</kbd>+<kbd>R</kbd>" scannable.

### Live example

- Open the Run dialog with <kbd>Win</kbd>+<kbd>R</kbd>, type `winver`, and press <kbd>Enter</kbd>.
- Hold <kbd>Shift</kbd> during the cold-boot splash to reach the boot menu.
- In OpenWsa Settings, search with <kbd>Ctrl</kbd>+<kbd>F</kbd> and close the window with <kbd>Alt</kbd>+<kbd>F4</kbd>.
- Terminal panels: <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> pastes; <kbd>Ctrl</kbd>+<kbd>C</kbd> cancels a running command.

### HTML source

```html
- Open the Run dialog with <kbd>Win</kbd>+<kbd>R</kbd>, type `winver`, and press <kbd>Enter</kbd>.
- Hold <kbd>Shift</kbd> during the cold-boot splash to reach the boot menu.
- In OpenWsa Settings, search with <kbd>Ctrl</kbd>+<kbd>F</kbd> and close the window with <kbd>Alt</kbd>+<kbd>F4</kbd>.
```

Use one `<kbd>` per key and a plain `+` between them (not inside the `<kbd>`), so the keycaps stay visually separate and screen readers read "Ctrl plus F".

### CSS source — keycap styling

```css
.ow-kbd,
kbd {
  display: inline-block;
  min-width: 1.6em;
  padding: 2px 7px;
  border: 1px solid var(--border-strong);
  border-bottom-width: 3px;
  border-radius: 7px;
  background: rgba(125, 211, 252, 0.08);
  color: var(--text-strong);
  font-family: var(--font-mono);
  font-size: 0.78em;
  line-height: 1.4;
  text-align: center;
  white-space: nowrap;
}

.ow-shortcut {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--muted);
}
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| `<kbd>` with GitHub's native keycap style; the `+` and the surrounding Markdown list, inline code, and bold text | The extra bottom border, custom colors, and `.ow-kbd` rules from the optional stylesheet |

---

## 12. Anchor navigation

**What it is:** predictable in-page links. GitHub automatically creates an anchor for every heading by lowercasing it, removing punctuation, and replacing spaces with hyphens. You can also declare a manual anchor with `<a id="…"></a>` or `<a name="…"></a>` — the README uses `<a id="readme-top"></a>` at the top and a "back to top" link after every major section.

### Live example

<p align="right">(<a href="#documentation-components-html-and-css-inside-markdown">back to top</a>)</p>

### HTML source

```html
<!-- once, near the top of the file -->
<a id="readme-top"></a>

<!-- after each major section -->
<p align="right">(<a href="#readme-top">back to top</a>)</p>
```

### Heading-to-anchor rules

| Heading in Markdown | Generated anchor | Notes |
| :--- | :--- | :--- |
| `## Step 1 — Check requirements` | `#step-1--check-requirements` | The em dash is dropped; the two spaces around it each become a hyphen |
| `## Why resizing never restarts the app` | `#why-resizing-never-restarts-the-app` | Spaces become hyphens; case is folded |
| `## `fastbootd`` | `#fastbootd` | Backticks and punctuation are stripped |
| `## Does it work on Windows 10, ARM64 Windows, or 32-bit Windows?` | `#does-it-work-on-windows-10-arm64-windows-or-32-bit-windows` | Commas, `?`, and the hyphen in `32-bit` keep only the hyphen |
| `### ¿Qué es Open WSA Next?` | `#qué-es-open-wsa-next` | Accented letters are kept; `¿` and `?` are dropped |

> [!TIP]
> Renaming a heading **breaks every link to its anchor**, including links from other guides and README translations. When you must rename a heading that is linked elsewhere, add a manual `<a id="old-anchor"></a>` above it or update every inbound link in the same pull request.

### CSS source — visible focus and scroll offset

```css
.ow-anchor {
  scroll-margin-top: 84px; /* clears a sticky top bar in your own renderer */
}

.ow-top-link {
  display: flex;
  justify-content: flex-end;
  margin: 8px 0 0;
  font-size: 0.78rem;
}

.ow-top-link a {
  color: var(--faint);
  text-decoration: none;
  transition: color var(--t-fast);
}

.ow-top-link a:hover,
.ow-top-link a:focus-visible {
  color: var(--accent-bright);
  text-decoration: underline;
}
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| Heading anchors (the chain-link icon next to each heading), `<a id="…">` / `<a name="…">` targets, and `#anchor` links; right-aligned "back to top" links via `align="right"` | `scroll-margin-top` and hover transitions. GitHub already offsets anchors below its sticky header |

---

## 13. Mermaid diagrams

**What it is:** a text-defined diagram rendered natively by GitHub when the fence language is `mermaid`. **When to use it:** every architecture diagram, flowchart, sequence diagram, and state diagram in the documentation. Mermaid keeps the diagram in the `.md` file, searchable and diffable; SVG files are reserved for the brand mark and product illustration parts. Always pair a Mermaid block with a text alternative.

### Live example

```mermaid
flowchart LR
    A["OpenWsaSettings.exe<br/>settings UI"] -->|LPC / IPC| B["OpenWsaDeviceHost.exe<br/>virtual displays"]
    B -->|virtio-gpu + gfxstream| C["Android 15 guest<br/>SurfaceFlinger"]
    C -->|hwcomposer.windows.so| D["WsaClient.exe<br/>DisplayHost · D3D11 · DComp"]
    D -->|SetClip at 144 Hz| E["Win32 app window"]
    F["OpenWsaService.exe"] -->|HCS lifecycle| C
    F -->|HCN + WFP| C
```

### Mermaid source

````markdown
```mermaid
flowchart LR
    A["OpenWsaSettings.exe<br/>settings UI"] -->|LPC / IPC| B["OpenWsaDeviceHost.exe<br/>virtual displays"]
    B -->|virtio-gpu + gfxstream| C["Android 15 guest<br/>SurfaceFlinger"]
    C -->|hwcomposer.windows.so| D["WsaClient.exe<br/>DisplayHost · D3D11 · DComp"]
    D -->|SetClip at 144 Hz| E["Win32 app window"]
    F["OpenWsaService.exe"] -->|HCS lifecycle| C
    F -->|HCN + WFP| C
```
````

> [!IMPORTANT]
> **Always add a text alternative next to a Mermaid diagram.** Screen readers, plain-text viewers, and the GitHub Pages docs site do not render Mermaid - the Pages site shows the fenced source. Put a one-sentence summary (and a compact table or ordered list where the diagram carries facts) directly below every Mermaid block. Never replace an architecture or flow diagram with an SVG copy; the diagram stays in Markdown.

### CSS source — Mermaid container in a renderer that does load Mermaid

```css
.ow-mermaid {
  margin: 22px 0;
  padding: 18px;
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--grad-inset);
  text-align: center;
}

.ow-mermaid svg {
  max-width: 100%;
  height: auto;
}
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| A `mermaid` fence becomes an interactive diagram with a theme that follows GitHub light/dark mode | Mermaid is **not** rendered in plain text editors, on the GitHub Pages docs site (which runs no Mermaid script), or in viewers that do not bundle it — the raw Mermaid text stays readable there, but the text alternative is still required |

---

## 14. Table of contents pattern

**What it is:** a collapsible table of contents built from `<details>` and a nested Markdown list. The README uses exactly this pattern so the table of contents never pushes the hero off the screen.

### Live example

<details>
<summary><strong>Table of contents</strong></summary>

- [The 60-second rules](#the-60-second-rules)
- [Hero header](#1-hero-header)
- [Callout cards](#4-callout-cards)
  - [GitHub alerts](#live-example-a-github-alerts)
  - [HTML table card](#live-example-b-html-table-card)

</details>

### HTML source

```html
<details>
<summary><strong>Table of contents</strong></summary>

- [The 60-second rules](#the-60-second-rules)
- [Hero header](#1-hero-header)
- [Callout cards](#4-callout-cards)
  - [GitHub alerts](#live-example-a-github-alerts)
  - [HTML table card](#live-example-b-html-table-card)

</details>
```

Again: **blank line after `</summary>` and before `</details>`**. Anchor targets must match the generated heading anchors exactly (see [Anchor navigation](#12-anchor-navigation)).

### CSS source — sticky sidebar TOC for a custom renderer

```css
.ow-toc {
  position: sticky;
  top: 86px;
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--grad-card-soft);
}

.ow-toc strong {
  display: block;
  margin-bottom: 10px;
  color: var(--text-strong);
  font-size: 0.8rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.ow-toc ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 2px;
}

.ow-toc a {
  display: block;
  padding: 6px 10px;
  border-radius: 8px;
  color: var(--muted);
  font-size: 0.84rem;
  text-decoration: none;
}

.ow-toc a:hover { background: var(--hover-bg); color: var(--text-strong); }
.ow-toc a[aria-current="true"] { background: var(--active-bg); color: var(--accent-bright); }
```

### GitHub renders vs strips

| Renders on GitHub | Stripped or ignored on GitHub |
| :--- | :--- |
| The collapsible TOC with clickable anchor links | Sticky positioning, active-section highlighting, and the hover background |

---

## Design tokens and CSS classes

The optional CSS examples on this page share **one palette and one `ow-*` naming kit**, with no frameworks and no external fonts. GitHub does not load this CSS, and the Markdown-only docs website uses only its standard Jekyll theme. The tokens below are shown so you can reuse the same palette in your own renderer or local preview.

### Core tokens used in the examples

```css
:root {
  --font-sans: ui-sans-serif, system-ui, -apple-system, "Segoe UI Variable Display", "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif;
  --font-mono: ui-monospace, "Cascadia Code", "Cascadia Mono", Consolas, "SFMono-Regular", Menlo, Monaco, "Liberation Mono", monospace;

  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 18px;
  --radius-xl: 24px;
  --radius-pill: 999px;

  --ease: cubic-bezier(.22, .8, .28, 1);
  --ease-spring: cubic-bezier(.2, .9, .3, 1.15);
  --t-fast: .18s var(--ease);
  --t-base: .28s var(--ease);

  --grad-brand: linear-gradient(115deg, #34d399 0%, #2dd4bf 32%, #22d3ee 64%, #60a5fa 100%);
  --grad-btn: linear-gradient(118deg, #34d399 0%, #2dd4bf 45%, #22d3ee 100%);
  --grad-btn-ink: #03201d;
  --grad-warm: linear-gradient(118deg, #fbbf24, #fb923c);
  --grad-violet: linear-gradient(118deg, #a78bfa, #818cf8);

  color-scheme: dark;
}

:root,
[data-theme="dark"] {
  --bg: #060b16;
  --bg-deep: #040812;
  --bg-soft: #0a1425;

  --text: #eaf3ff;
  --text-strong: #f8fbff;
  --muted: #a5bbd6;
  --faint: #7d95b2;

  --accent: #2dd4bf;
  --accent-bright: #5eead4;
  --accent-2: #22d3ee;
  --accent-3: #60a5fa;
  --accent-4: #34d399;
  --accent-5: #a78bfa;
  --accent-ink: #03201d;

  --grad-text: linear-gradient(100deg, #6ee7b7 0%, #34d399 22%, #22d3ee 52%, #60a5fa 84%, #93c5fd 100%);
  --grad-card: linear-gradient(160deg, #101e35 0%, #0b1628 58%, #0a1322 100%);
  --grad-card-soft: linear-gradient(160deg, rgba(16, 32, 56, .92) 0%, rgba(9, 20, 37, .92) 100%);
  --grad-inset: linear-gradient(160deg, rgba(9, 21, 39, .82) 0%, rgba(7, 16, 31, .82) 100%);

  --border: rgba(148, 197, 255, .13);
  --border-strong: rgba(125, 211, 252, .24);
  --divider: rgba(148, 197, 255, .1);
  --hover-bg: rgba(125, 211, 252, .07);
  --row-hover: rgba(125, 211, 252, .045);
  --chip-bg: rgba(125, 211, 252, .075);
  --chip-bg-hover: rgba(125, 211, 252, .13);

  --active-bg: linear-gradient(120deg, rgba(52, 211, 153, .17) 0%, rgba(34, 211, 238, .1) 48%, rgba(96, 165, 250, .14) 100%);
  --active-border: rgba(45, 212, 191, .4);
  --callout-bg: linear-gradient(135deg, rgba(56, 189, 248, .1), rgba(52, 211, 153, .04));

  --warn: #fbbf24;
  --warn-bg: linear-gradient(135deg, rgba(251, 191, 36, .11), rgba(251, 146, 60, .04));
  --warn-border: rgba(251, 191, 36, .32);
  --good: #34d399;
  --good-bg: linear-gradient(135deg, rgba(52, 211, 153, .12), rgba(34, 211, 238, .04));
  --good-border: rgba(52, 211, 153, .32);
  --info: #38bdf8;
  --info-border: rgba(56, 189, 248, .3);
}
```

### How the tokens map to components

| Token | Value | Used by |
| :--- | :--- | :--- |
| `--grad-brand` | Emerald → teal → cyan → blue | Brand marks, progress bars, hero accents |
| `--grad-text` | Light emerald → cyan → blue | Gradient headings and stat numbers |
| `--grad-card` / `--grad-card-soft` | Deep navy gradients | Feature cards, callouts, sidebars |
| `--accent` / `--accent-bright` | `#2dd4bf` / `#5eead4` | Links, active states, icons |
| `--info` / `--good` / `--warn` | `#38bdf8` / `#34d399` / `#fbbf24` | Note, tip, and warning callouts |
| `--border` / `--border-strong` | Translucent sky blue | Card outlines, table borders, hover states |
| `--radius-sm…xl`, `--radius-pill` | 10–24 px, 999 px | Cards, code blocks, badges |
| `--ease`, `--t-fast`, `--t-base` | Cubic-bezier + durations | Hover and disclosure transitions |

### Component classes used in the examples

These classes are defined by the optional CSS snippets on this page. They have no effect on GitHub or on the docs website unless you copy the rules into your own renderer.

| Class | What it styles | Where it is shown |
| :--- | :--- | :--- |
| `.ow-hero` | Centered hero header | §1 |
| `.ow-badges`, `.ow-badge`, `.ow-badge--green/cyan/violet` | Badge row and pills | §2 |
| `.ow-banner` | Brand mark and hero banner layout | §3 |
| `.ow-callout`, `.ow-callout__icon`, `.ow-callout__title`, `.ow-callout--good`, `.ow-callout--warn` | Callout cards | §4 |
| `.ow-grid`, `.ow-card` | Feature card grid | §5 |
| `.ow-table-wrap`, `.ow-table` | Scrollable comparison tables | §6 |
| `.ow-details`, `.ow-details__body` | Collapsible disclosure styling | §7 |
| `.ow-steps` | Numbered workflow list | §8 |
| `.ow-stats`, `.ow-stat` | Headline stat strip | §9 |
| `.ow-figure` | Figure and caption container | §10 |
| `.ow-kbd`, `.ow-shortcut` | Keyboard shortcut styling | §11 |
| `.ow-anchor`, `.ow-top-link` | Anchor and back-to-top links | §12 |
| `.ow-mermaid` | Mermaid container for renderers that load Mermaid | §13 |
| `.ow-toc` | Table-of-contents list | §14 |

### Example: building a callout entirely in CSS

```css
/* Markdown-safe structure:
   <div class="ow-callout ow-callout--good"><span class="ow-callout__icon" aria-hidden="true">✓</span>
     <div><p class="ow-callout__title">Tip</p><p>Text…</p></div></div> */

.ow-callout {
  border: 1px solid var(--info-border);
  border-radius: var(--radius-md);
  background: var(--callout-bg);
}

.ow-callout--good {
  border-color: var(--good-border);
  background: var(--good-bg);
}

.ow-callout--warn {
  border-color: var(--warn-border);
  background: var(--warn-bg);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### How a page loads its stylesheet

GitHub strips `<link>` and `<style>` from Markdown, and this repository intentionally ships no hand-written site HTML, CSS, or JavaScript: GitHub Pages renders `docs/*.md` with Jekyll and `jekyll-theme-slate`. The `ow-*` rules in this guide are optional copyable CSS for your own renderer. A minimal host page that links a stylesheet you control looks like this (example only — this file is not part of the repository):

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Open WSA Next · Documentation</title>
  <link rel="stylesheet" href="your-stylesheet.css" />
</head>
<body>
  <main>
    <!-- rendered Markdown HTML goes here -->
  </main>
</body>
</html>
```

For a local preview with the optional stylesheet, render the Markdown to HTML, wrap it in a skeleton like the one above, and link the CSS you compiled from the snippets on this page.

---

## HTML in Markdown best practices

1. **Prefer Markdown; reach for HTML only when Markdown cannot do the job.** Tables are Markdown unless you need merged cells. Bold is `**bold**`, not `<b>`. Links are `[text](url)`.
2. **Blank lines around HTML blocks.** Leave one empty line before an opening tag and after its closing tag. Inside `<details>`, leave a blank line after `</summary>` and before `</details>` so Markdown is parsed.
3. **No Markdown inside a raw HTML block.** A `**bold**` inside `<td>` may render literally. Write `<strong>bold</strong>` inside HTML tables, or close the HTML block and reopen it.
4. **Never rely on `style="…"` or `<style>` for content on GitHub.** They are stripped. Use `align="center"`, `width`, `height`, `valign`, `<br>`, `<sub>`, `<sup>` instead. Put real design in CSS only where you control the renderer; the docs website itself uses the standard Jekyll theme.
5. **Close every tag.** GitHub's parser is forgiving, but unclosed `<td>` or `<div>` tags swallow following sections and break the layout in unpredictable ways.
6. **Escape code inside HTML.** Inside `<code>` or `<pre>`, write `&lt;`, `&gt;`, and `&amp;` for `<`, `>`, and `&`. Easier: put the code in a fenced Markdown block instead of HTML.
7. **Escape pipes in Markdown tables.** A literal `|` inside a cell must be written `\|`, or use `<code>\|</code>`; otherwise it starts a new column.
8. **Keep HTML shallow.** Two levels of table nesting is the practical maximum; GitHub's mobile layout collapses cells and deep nesting becomes unreadable.
9. **Use output-aware links.** Markdown links between pages inside `docs/` use relative `.md` paths such as `ARCHITECTURE.md` (Jekyll converts them to `.html` on the docs website). Links to repository files outside `docs/` use full `https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/...` URLs so they resolve both on GitHub and on GitHub Pages. Raw HTML `<a href>` links on published docs pages are not rewritten by Jekyll, so use the final `.html` URL or an absolute URL.
10. **One `<h1>` per page.** Guides start with `# Title`; sections use `##`, subsections `###`. Do not use headings to make text bigger — use `<strong>` or `<sub>` in HTML cards.
11. **Do not invent HTML wrappers with `class` names that no stylesheet defines** unless you also document them here first. A class that styles nothing is just noise for the next editor.
12. **Test in both worlds.** Preview the file on GitHub (or with a GitHub-flavored Markdown preview) and, for pages under `docs/`, on the published GitHub Pages site. If a component only looks right with CSS, make sure the GitHub fallback still reads cleanly.

---

## Accessibility on GitHub

GitHub's own renderer gives you a head start — semantic headings, table markup, and `<kbd>` are exposed to assistive technology — but embedded HTML can undo that if it is written carelessly.

- **Write real alt text.** Every `<img>` needs `alt="…"` that says what the reader would learn from the image, not "image" or the file name. Decorative images get `alt=""`. Badges need alt text because their label lives in the image URL.
- **Use descriptive link text.** Write "Read the safety checklist", not "click here". Avoid pasting a raw URL as the only text.
- **Keep heading order.** `h1` → `h2` → `h3`, never jump from `h1` to `h4` for visual size. HTML card headings like `<h3>` inside a page that is already at `h3` break the outline; prefer `<strong>` inside cards on deep pages.
- **Give tables a header.** Markdown tables create `<th>` automatically. In raw HTML tables add `<th scope="col">` for column headers and `<th scope="row">` for row headers.
- **Summaries must stand alone.** A `<details>` summary is the only thing a screen-reader user hears before deciding to expand it. "Show the excerpt" is fine; "Click here" is not.
- **Do not encode meaning in color or emoji alone.** "✅ Available" is fine because the word carries the meaning; a bare green dot is not.
- **Respect reduced motion.** Animated SVGs and CSS transitions should be decorative. In any optional CSS you ship, include a `prefers-reduced-motion: reduce` block (see the example above) and never rely on animation to convey state.
- **Keep contrast high.** The example tokens in this guide pair `--text-strong` and `--muted` with dark navy backgrounds for at least 4.5:1 contrast on body text. Do not put `--faint` on large blocks of body copy.
- **Give Mermaid diagrams a text alternative.** A short paragraph, table, or ordered list directly below the diagram, as described in [Mermaid diagrams](#13-mermaid-diagrams).
- **Label `<kbd>` sequences in words once.** "Press <kbd>Ctrl</kbd>+<kbd>F</kbd> to search" reads correctly; a bare row of keycaps does not.
- **Do not use `<br>` to create paragraphs.** Screen readers may skip the break; use separate `<p>` elements or blank lines in Markdown.

---

## Contributor checklist

Before you open a documentation pull request:

- [ ] Markdown preview on GitHub shows every component as intended, with no raw HTML leaking into the text.
- [ ] `<style>`, `<script>`, and `style="…"` do not appear anywhere in the `.md` file — except inside fenced `html`/`css` examples.
- [ ] Every `<img>` has meaningful `alt` text; every `<details>` has a self-contained `<summary>`.
- [ ] Blank lines surround HTML blocks and follow every `</summary>`.
- [ ] Markdown links inside `docs/` use relative `.md` paths, links to repository-root files use full GitHub URLs, raw HTML links use final `.html` or absolute URLs, and every `#anchor` matches a heading or an `<a id="…">`.
- [ ] Renamed headings have their inbound anchors updated in the same pull request.
- [ ] Code fences carry a language tag (`html`, `css`, `powershell`, `cpp`, `c`, `json`, `xml`, `bash`, `text`, `mermaid`).
- [ ] Facts match the source: ports, paths, package names, sizes, and version numbers are checked against the repository.
- [ ] The [naming policy](i18n/README.md) is respected: product name **Open WSA Next**, no upstream individual developer names outside the required line in `NOTICE`.
- [ ] New optional design tokens or `ow-*` classes are added to this page before they are used in an example.
- [ ] The page follows [PTPDA](PTPDA.md) and its links render on both GitHub and the GitHub Pages docs site.
- [ ] English is updated first; README translations (`.hi`, `.zh-CN`, `.es`) are refreshed where practical.
- [ ] The page still reads well in a plain-text editor or RSS reader.

---

## Related guides

- [Documentation home](README.md) — the Markdown-only docs website rendered by GitHub Pages
- [PTPDA](PTPDA.md) — the documentation architecture this page supports
- [Documentation hub](README.md) — every guide, organized by audience
- [Translation policy](i18n/README.md) — how README translations are maintained
- [Contributing](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) — repository conventions and pull request workflow
- [Start here](START_HERE.md) — the plain-language introduction to Open WSA Next
- [Architecture](ARCHITECTURE.md) — the developer deep dive
