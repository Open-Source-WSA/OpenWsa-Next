---
description: "PTPDA, the Premium Technical Product Documentation Architecture used by every Open WSA Next Markdown file: layers, templates, diagram rules, and status labels."
---

# PTPDA: Premium Technical Product Documentation Architecture

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

**PTPDA** is the documentation architecture used by every Open WSA Next Markdown file. It keeps product pages, engineering guides, runbooks, release notes, policy documents, and contribution templates consistent: each file opens with orientation, explains the system before the details, shows the architecture, breaks features down by status, and gives developers exact code and file references.

This page is both the standard and a working example of the standard. It is the reference for authors, reviewers, and translators. Pair it with [Documentation components](DOCS_COMPONENTS.md), which defines the GitHub-safe HTML, fenced CSS, and fenced code patterns used to implement each PTPDA layer, and [Design system](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/DESIGN.md), which defines the tokens, typography, and illustration rules those pages share.

> [!TIP]
> **In this guide:** (1) the six PTPDA layers, (2) which sections each document family needs, (3) the diagram and status rules, (4) the developer-documentation contract, and (5) the review checklist every Markdown change must pass.

---

## Architecture at a glance

The documentation system has three inputs and two outputs: `.md` files under `docs/`, root repository documents, and `.github` templates feed **GitHub's Markdown renderer** (repository browsing) and **GitHub Pages** (the public docs website, built by Jekyll from `docs/`). Both outputs render the same Markdown source. There is no hand-written HTML, CSS, or JavaScript site.

```mermaid
flowchart TD
    SRC["Markdown sources<br/>docs/*.md · root *.md · .github templates"]
    ASSETS["Brand and hero SVGs<br/>logo-animated.svg · brand/ · hero/ · PNG logo"]
    GH["GitHub repository view<br/>GitHub-flavored Markdown + safe HTML"]
    PAGES["GitHub Pages website<br/>Jekyll + standard theme · docs/ only"]
    READER["Reader<br/>user · power user · developer · contributor"]

    SRC --> GH
    SRC --> PAGES
    ASSETS --> GH
    ASSETS --> PAGES
    GH --> READER
    PAGES --> READER
```

| Layer | Question it answers | Primary artifacts | Where it appears |
| :--- | :--- | :--- | :--- |
| **L0 — Hero and orientation** | What is this page, who is it for, and where do I start? | Animated logo or hero banner, H1, one-sentence pitch, status line, "In this guide" | Every product, guide, policy, and release document |
| **L1 — Product context** | What is Open WSA Next, what baseline is documented, and what is out of scope? | Product overview, current baseline table, audience paths | [README](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md), [docs home](README.md), [START_HERE](START_HERE.md), [Documentation hub](README.md) |
| **L2 — Architecture and systems** | How do the host, the VM, and the Android guest fit together? | Markdown-native Mermaid diagrams with text alternatives, ASCII maps, component and channel tables | [ARCHITECTURE](ARCHITECTURE.md), [GPU_AND_DISPLAY](GPU_AND_DISPLAY.md), [NETWORKING_AND_BRIDGES](NETWORKING_AND_BRIDGES.md) |
| **L3 — Feature breakdown** | What is actually shipped, what is planned or research, and what are the limits? | Status tables using the four canonical labels, capability comparisons | Root READMEs, [docs home](README.md), [GPU_COMPATIBILITY_PLAN](GPU_COMPATIBILITY_PLAN.md), [BLUETOOTH_AND_WIFI_BRIDGE_PLAN](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md), [RELEASE_NOTES_v2.3.0](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md) |
| **L4 — Developer documentation** | Where is the contract in source, how do I build it, and how do I extend it? | Source path references, real code excerpts, ports, schemas, build and test commands | [ARCHITECTURE](ARCHITECTURE.md), [BUILDING](BUILDING.md), [CUSTOM_ROM_GUIDE](CUSTOM_ROM_GUIDE.md), [CONTRIBUTING](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) |
| **L5 — Operations and trust** | How do I install, verify, recover, troubleshoot, and report securely? | Step-by-step procedures, verification commands, rollback, diagnostics, security model | [INSTALLATION](INSTALLATION.md), [FLASHING_AND_RECOVERY](FLASHING_AND_RECOVERY.md), [FAQ](FAQ.md), [SECURITY](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md) |
| **L6 — Reference and governance** | What do the terms mean, what changed, who owns decisions, and how do I contribute? | Glossary, changelog, roadmap, policies, templates, legal notices, related links | [GLOSSARY](GLOSSARY.md), [CHANGELOG](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CHANGELOG.md), [CONTRIBUTING](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md), [THIRD_PARTY_LICENSES](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/THIRD_PARTY_LICENSES.md) |

---

## Required structure by document family

PTPDA is a shared architecture, not a single rigid template. Every Markdown file belongs to one of the families below. A document must contain its family's required sections in a clear order. Optional sections from the layers above are added when they help the reader.

### 1. Product and landing documents

Examples: root `README.md` and translations, [docs home](README.md), [START_HERE](START_HERE.md), [Documentation hub](README.md).

| Order | Section | What it must contain |
| :---: | :--- | :--- |
| 1 | Hero | Animated SVG logo or the composed hero banner (which includes the animated logo), product name, one-sentence pitch, stack/status line |
| 2 | What and why | Plain-language description, who it is for, constraints and legal posture |
| 3 | Feature breakdown | Status-labeled capabilities, each with an outcome and a link to implementation detail |
| 4 | Architecture and visuals | At least one architecture or boot diagram with descriptive alt text or a text alternative |
| 5 | Getting started | Requirements, package choice, verification, install path, first boot |
| 6 | Usage and developer orientation | Everyday tasks, ports and endpoints, source map, one real code excerpt |
| 7 | Compatibility and limits | Supported host matrix, VM limits, release status |
| 8 | Roadmap, community, legal | Honest status labels, contribution and security links, license and credits |

### 2. Architecture and engineering guides

Examples: [ARCHITECTURE](ARCHITECTURE.md), [GPU_AND_DISPLAY](GPU_AND_DISPLAY.md), [NETWORKING_AND_BRIDGES](NETWORKING_AND_BRIDGES.md), [GPU_COMPATIBILITY_PLAN](GPU_COMPATIBILITY_PLAN.md), [BLUETOOTH_AND_WIFI_BRIDGE_PLAN](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md).

| Order | Section | What it must contain |
| :---: | :--- | :--- |
| 1 | Hero and orientation | Logo, H1, purpose, audience, "In this guide" |
| 2 | System context | The big-picture diagram or paragraph, scope boundaries, and related components |
| 3 | Components and contracts | Processes, folders, interfaces, ports, channels, data schemas, ownership |
| 4 | Flows and lifecycle | Boot, rendering, network, flashing, or state flow shown as an ordered sequence |
| 5 | Feature/capability breakdown | What is available now versus planned or research, with implementation pointers |
| 6 | Developer detail | Real source excerpts with repository paths, configuration keys, commands, extension points |
| 7 | Failures and security | Known failure modes, diagnostics, security properties, validation checklist |
| 8 | Reference | Troubleshooting table, change history, related guides |

### 3. Task and reference guides

Examples: [INSTALLATION](INSTALLATION.md), [FAQ](FAQ.md), [GLOSSARY](GLOSSARY.md), [FLASHING_AND_RECOVERY](FLASHING_AND_RECOVERY.md), [CUSTOM_ROM_GUIDE](CUSTOM_ROM_GUIDE.md), [BUILDING](BUILDING.md), [Translated docs policy](i18n/README.md).

| Order | Section | What it must contain |
| :---: | :--- | :--- |
| 1 | Hero and scope | Logo, H1, who the guide is for, what it covers and does not cover |
| 2 | Prerequisites or at-a-glance | Required host, tools, files, permissions, or baseline version |
| 3 | Procedure or reference body | Numbered steps or alphabetized reference entries with exact commands and file paths |
| 4 | Verification | How the reader confirms success; expected output, exit codes, or UI state |
| 5 | Troubleshooting | Symptom → cause → fix table with links to deeper architecture where needed |
| 6 | Safety and developer notes | Data-loss warnings, security notes, extension points, related source files |
| 7 | Related guides | Links to the next logical document and back to the hub |

### 4. Policy, legal, release, and template documents

Examples: [SECURITY](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md), [CONTRIBUTING](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md), [CODE_OF_CONDUCT](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CODE_OF_CONDUCT.md), [CHANGELOG](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CHANGELOG.md), [RELEASE_NOTES_v2.3.0](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md), [SOURCE_INVENTORY](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SOURCE_INVENTORY.md), [THIRD_PARTY_LICENSES](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/THIRD_PARTY_LICENSES.md), `.github/ISSUE_TEMPLATE/*.md`, `.github/PULL_REQUEST_TEMPLATE.md`.

| Order | Section | What it must contain |
| :---: | :--- | :--- |
| 1 | Hero and purpose | Logo, H1, why the document exists, who it binds or informs |
| 2 | Scope | What is covered, what is excluded, and the baseline version |
| 3 | Rules, facts, or changes | Numbered obligations, package matrix, change list, or compliance inventory |
| 4 | Architecture or feature context | A compact diagram, capability/status table, or trust-boundary table where relevant |
| 5 | Procedures and verification | How to comply, verify, report, or release; exact commands and evidence |
| 6 | Roles and enforcement or attribution | Responsibilities, review requirements, legal notices, credits |
| 7 | Related documents | Links to supporting guides, policies, and source references |

Template files keep their short form structure and required fields; they inherit PTPDA through the animated logo header, clear section order, honest status/limits prompts, and links to the relevant guides.

### 5. Component-library and standards documents

Examples: [DOCS_COMPONENTS](DOCS_COMPONENTS.md), [Design system](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/DESIGN.md), this page.

Each component or rule is documented in four parts: what it is and when to use it, a live GitHub-safe example, the source in a fenced code block, and a table of what GitHub renders versus strips. CSS-only examples stay in fenced `css` blocks and never claim to be loaded by the website. Design tokens and illustration parts are documented as complete tables in [Design system](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/DESIGN.md).

---

## Feature breakdown and status language

Every capability named in a project Markdown file must use one of four canonical labels. Do not use vague words such as "coming soon", "supported" on an unshipped item, or dates that are not committed.

| Label | Meaning | Required evidence |
| :--- | :--- | :--- |
| **Available in v2.3.0** | Shipped in the current documented baseline | Source path, release note entry, or user-visible behavior in this repository |
| **Planned / in progress** | Designed or actively being worked on, with no release date | Design section or roadmap entry; explicitly state that it is not shipped |
| **Research / evaluation** | Being investigated; may never ship | State the open question and the current limitation |
| **Not supported** | Deliberately unsupported or blocked | State the reason or workaround, for example Windows 10, 32-bit, or ARM64 hosts |

A feature breakdown table normally has these columns: **Status**, **Capability**, **What it does**, and **Where to read more**. [docs home](README.md#what-is-shipped-what-is-planned-and-what-is-research) and [README](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md#roadmap) follow this pattern.

---

## Diagram and visual rules

1. **The animated SVG logo is the primary brand mark.** `docs/assets/logo-animated.svg` is the hero logo in every product and policy document and the organization profile. The docs website home and the root READMEs lead with the composed hero banner `docs/assets/docs-hero.svg`, which embeds the same animated logo beside the typed title. Keep `docs/assets/openwsa-logo.png` as the static fallback, favicon, and social-preview image; do not overwrite or optimize it destructively.
2. **Architecture and flow diagrams are Markdown-native.** Write them as fenced `mermaid` blocks inside the `.md` file, or as an ASCII map or table when Mermaid would crowd the page. Never create or embed an SVG for an architecture, flowchart, sequence, or state diagram. GitHub renders Mermaid directly; the Pages site and plain-text viewers show the source, so every Mermaid block is followed by a one-sentence text alternative and, where useful, a compact table or numbered list of the same facts.
3. **SVG files are brand and illustration parts only.** The animated logo, the static brand parts (`docs/assets/brand/`), the three hero parts (`docs/assets/hero/`), and the composed `docs/assets/docs-hero.svg` follow the tokens and rules in [Design system](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/DESIGN.md). Each carries `<title>` and `<desc>` and uses no scripts or external references; animated assets also ship a `prefers-reduced-motion` state.
4. **Every diagram answers one question.** The title and the caption or first paragraph next to the diagram state what it explains. Do not use decorative diagrams or artwork without a caption.
5. **No external requests for site assets.** Fonts, CSS, JavaScript, and images used by the documentation website come from the repository or the standard GitHub Pages theme. External links are allowed; third-party badge images are limited to README headers and component examples that document badges.
6. **Respect reduced motion.** The animated logo and the hero banner both include a `prefers-reduced-motion` fallback that shows the complete static state (the full logo and the complete typed title with its cursor). Documented CSS examples that animate must include a reduced-motion block.
7. **Follow the design system.** Colors, type, radii, and illustration rules come from [Design system](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/DESIGN.md). Add a token there before using it in an asset or page.

| Asset | Role | Where used |
| :--- | :--- | :--- |
| [logo-animated.svg](assets/logo-animated.svg) | Animated primary logo (12-second eat-sleep-release loop) | Every Markdown hero, docs home, organization profile |
| [brand/logo-mark.svg](assets/brand/logo-mark.svg) · [brand/logo-wordmark.svg](assets/brand/logo-wordmark.svg) · [brand/logo-lockup.svg](assets/brand/logo-lockup.svg) | Static mark, wordmark card, and horizontal lockup | Listings, organization profile, slides, static contexts |
| [hero/hero-backdrop.svg](assets/hero/hero-backdrop.svg) · [hero/hero-logo.svg](assets/hero/hero-logo.svg) · [hero/hero-message.svg](assets/hero/hero-message.svg) | The three separate hero parts: dark card backdrop, current animated logo, and typing message | Reuse in banners, slides, and composite illustrations |
| [docs-hero.svg](assets/docs-hero.svg) | Composed 1200 x 480 product banner built from the three hero parts, with the animated logo and a typing title | Product READMEs and docs home |
| [openwsa-logo.png](assets/openwsa-logo.png) | Static raster fallback | Favicon, social preview, static contexts |

---

## Developer documentation contract

Developer-focused sections are not optional in engineering guides. PTPDA requires that a developer can move from a claim to the exact implementation without guessing.

- **Name the file.** Every component, interface, port, schema, or command references a real repository path such as `src/Client/DisplayHost.cpp`, `src/Common/DeviceHostIpcProtocol.h`, `guest/hals/`, or `scripts/build_release_matrix.py`.
- **Quote real source.** Code excerpts in fenced blocks are copied from the repository at the documented revision. Never invent identifiers, flags, or ports. Label the language on every fence.
- **State the contract.** Document interfaces, message formats, ports, package identities, and version constraints explicitly. Examples: ADB `58526`, fastbootd `5554`, SystemUI bridge `58532`, MSIX `OpenWsa.AndroidSubsystem` version `2.2.0.0`, minimum Windows `10.0.22000.120`.
- **Show build and verification.** Include the command to build or test, the expected result, and the failure mode. Link to [BUILDING](BUILDING.md) for full prerequisites instead of duplicating them.
- **Separate fact from plan.** Use the canonical status labels from this page. Planned or research work never appears inside a procedure as if it already works.
- **Keep links durable.** Links between published `docs/` pages use relative Markdown links such as `ARCHITECTURE.md` (Jekyll converts them to `.html` on the site). Links to repository-root files use full `https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/...` URLs so they work both on GitHub and on GitHub Pages. Raw HTML links on a docs page use their final `.html` URL.
- **Name the product correctly.** Product display name: **Open WSA Next**. Preserve executable and package names such as `OpenWsaSettings.exe`, `OpenWsaService.exe`, `OpenWsa.AndroidSubsystem`, and `openwsa-rom-v1`. The upstream notice in [NOTICE](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/NOTICE) is the only place the upstream project name appears.

---

## Writing, language, and naming rules

- **English is the default and source of truth.** Translated READMEs (`README.hi.md`, `README.zh-CN.md`, `README.es.md`) mirror the English structure; English wins when they differ. See [Documentation translations](i18n/README.md).
- **Lead with the reader's outcome.** Headings describe what the reader can do or learn. Use active voice and present tense.
- **Be honest about limitations.** State Windows 11 x64 as the only supported host, note that release archives are still being prepared for the new repository's Releases page, and list VM limitations (Play Integrity, Widevine L1, anti-cheat) where relevant.
- **Use GitHub-safe HTML only in live content.** Safe tags: headings, paragraphs, lists, tables, links, images, `<details>`, `<summary>`, `<kbd>`, `<sub>`, `<sup>`, `<picture>`, `<source>`, and tables with `align`, `width`, `height`, `valign`, `colspan`, and `rowspan`. Never put `<style>`, `<script>`, inline `style="…"`, or `on*` handlers in live content; show CSS and scripts only inside fenced code blocks.
- **Keep the repository self-contained.** No CDN fonts, no external stylesheets, no JavaScript required to read any page.

---

## Author workflow

1. **Classify the document.** Choose its family from the tables above and copy the section order.
2. **Start with orientation.** Add the hero, the animated logo, a one-sentence purpose, and the "In this guide" list.
3. **Explain the system.** Add or update the relevant architecture diagram and component table before deep details.
4. **Break down features.** Label every capability with one of the four canonical statuses and link to its implementation.
5. **Write for developers.** Add real file paths, source excerpts, commands, and verification steps.
6. **Close with operations and navigation.** Add troubleshooting, security notes, and related-guide links.
7. **Test both outputs.** Preview on GitHub and on the published GitHub Pages site; check relative links, anchors, images, and mobile table wrapping.

---

## Reviewer checklist

Before merging a Markdown change, confirm:

- [ ] The file belongs to a PTPDA family and contains that family's required sections in order.
- [ ] The hero has the animated SVG logo (or the hero banner that contains it), a clear H1, and a one-sentence purpose.
- [ ] The "In this guide" or equivalent orientation block matches the actual headings and anchors.
- [ ] Architecture claims are backed by a Markdown-native diagram or table with a text alternative; no architecture or flow diagram is an SVG.
- [ ] Every feature uses one of the four canonical status labels and no uncommitted date is promised.
- [ ] Developer sections cite real repository paths, real identifiers, and real commands.
- [ ] Links between `docs/` pages are relative `.md` Markdown links; links to repository-root files are absolute GitHub URLs; raw HTML links on published pages use final `.html` URLs.
- [ ] No live `<style>`, `<script>`, inline `style="…"`, or `on*` attributes were added.
- [ ] Images have meaningful alt text; SVGs carry `<title>` and `<desc>`; every Mermaid diagram has a text alternative.
- [ ] Visual choices match [Design system](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/DESIGN.md).
- [ ] Facts match the source: version `v2.3.0`, Android 15 QPR2 (API 35), Linux 6.6 LTS, Windows 11 x64 build 22000+, ports, package names, and sizes.
- [ ] The naming policy is respected: **Open WSA Next** in prose; code and package identifiers unchanged; upstream name only in [NOTICE](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/NOTICE).
- [ ] English is updated first; translated READMEs are refreshed in the same pull request when structure or facts change.
- [ ] Relative links resolve on GitHub and on the GitHub Pages site, and every `#anchor` matches a heading.

---

## Related guides

- [Documentation hub](README.md) — all guides, reading paths, and the complete index
- [Documentation components](DOCS_COMPONENTS.md) — live HTML, fenced CSS, GitHub render/strip rules, accessibility
- [Design system](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/DESIGN.md) — color, type, diagram, and SVG illustration rules
- [Documentation translations](i18n/README.md) — translation policy and README status
- [Architecture](ARCHITECTURE.md) — the product system this documentation describes
- [Contributing](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) — repository workflow and review expectations
