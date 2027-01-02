---
description: "Open WSA Next documentation translation policy: current README languages, how translations are reviewed, and how to add or update a translation."
permalink: /i18n/
---

# Documentation translations

**Open WSA Next documentation is written in English first.** Translations are community-maintained on a best-effort basis, and every one of them makes the project easier to adopt.

<p align="center">
  <img src="../assets/logo-animated.svg" width="104" height="104" alt="Animated Open WSA Next logo" />
</p>

> [!TIP]
> **Want to help?** You do not need to translate an entire guide to be useful. Fixing one confusing paragraph in an existing translation, or reviewing a pull request for natural wording, is a real contribution. See [Contributing](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) for the general workflow.

**In this policy**

1. [The policy](#the-policy)
2. [Available README translations](#available-readme-translations)
3. [Core guides](#core-guides)
4. [Adding a README translation](#adding-a-readme-translation)
5. [Maintaining a translation](#maintaining-a-translation)
6. [Translation review checklist](#translation-review-checklist)
7. [Style tips](#style-tips)
8. [HTML and CSS in translated pages](#html-and-css-in-translated-pages)

---

## The policy

1. **English is authoritative.** If a translation and the English source disagree, the English page wins. When in doubt, translate the English source literally enough that a bilingual reader can check it.
2. **Translate the meaning, not the words.** Natural, clear sentences matter more than word-for-word correspondence.
3. **Keep technical tokens unchanged.** Commands, file paths, flags, port numbers, package names, product names, and license names stay exactly as written in English — even inside translated sentences.
4. **Keep links working.** Links to other documentation should point to a translated page when one exists; otherwise point to the English page. Never leave a relative link pointing at a file that does not exist.
5. **Keep structure predictable.** Headings, tables, callouts, and code blocks should mirror the English source so diffs stay readable and anchors stay easy to find.
6. **Update translations when English changes.** A stale translation is worse than an honest one: refresh it in the same pull request when practical, or add a short "partially updated for vX.Y" note at the top.

**What stays in English inside a translated README — and what gets translated:**

| Item | Translate? | Example |
| :--- | :---: | :--- |
| Prose, headings, table descriptions | **Yes** | "Why Open WSA Next?" → localized heading |
| Product name | **No** | **Open WSA Next** (with spaces, same capitalization everywhere) |
| Executable and file names | **No** | `OpenWsaSettings.exe`, `WsaClient.exe`, `OpenWsa.cer` |
| Package names | **No** | `OpenWSA-v2.3.0-GMS-x64.zip` |
| Paths, commands, flags, ports | **No** | `.\build.ps1`, `127.0.0.1:58526`, `-WipeData` |
| Image paths and HTML/CSS code blocks | **No** | `docs/assets/docs-hero.svg`, `<table>…</table>` |
| Code comments inside fenced blocks | **No** | Keep byte-for-byte identical |
| Legal and trademark paragraph | **Meaning preserved** | Translate the surrounding wording; keep the legal meaning exact |
| Language switcher links | **No** | `English · हिन्दी · 简体中文 · Español` with the same link order in every file |
| Alt text on images | **Yes** (localized) | The English README uses "Open WSA Next hero banner: the current animated logo on the left, and the title Open WSA Next typed out beside the tagline Android apps, native Windows windows."; each translation localizes the alt text |

> [!IMPORTANT]
> The product's display name is **Open WSA Next** in every language and every file. Always write the name as two words with a space between them. Executable names (`OpenWsaSettings.exe`, `WsaClient.exe`, `WsaService.exe`, `OpenWsaService.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaRecovery.exe`, `OpenWsaMediaProxy.exe`), package names (`OpenWSA-v2.3.0-*`), and the package identity `OpenWsa.AndroidSubsystem` are code identifiers and keep their spelling.

**The translation lifecycle:**

```mermaid
flowchart LR
    EN["English source<br/>README.md · docs/*.md"] --> DRAFT["Copy to README.lang.md<br/>translate prose, keep code identical"]
    DRAFT --> SWITCH["Add language to every switcher<br/>and the translations table"]
    SWITCH --> REVIEW["Bilingual review<br/>links · tables · callouts · legal wording"]
    REVIEW --> MERGE["Merge pull request"]
    EN -.->|"English changes later"| REFRESH["Refresh affected translations<br/>update the status cell"]
    REFRESH --> REVIEW
```

*English is always the source of truth; the dotted path is the follow-up refresh when the English page changes.*

---

## Available README translations

| Language | Code | File | Status |
| :--- | :--- | :--- | :--- |
| English (default) | `en` | [README.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md) | Source of truth |
| हिन्दी (Hindi) | `hi` | [README.hi.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.hi.md) | Synced with the v2.3.0 README |
| 简体中文 (Simplified Chinese) | `zh-CN` | [README.zh-CN.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.zh-CN.md) | Synced with the v2.3.0 README |
| Español (Spanish) | `es` | [README.es.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.es.md) | Synced with the v2.3.0 README |

How to use the README translations:

- Each translated README starts with a language switcher linking all four versions, and keeps all commands, paths, image links, and package names identical to the English file.
- Internal cross-references in a translation point to the **English** README anchors (for example `README.md#system-requirements`) so they stay valid no matter how a heading is translated.
- The UI languages shipped inside `OpenWsaSettings.exe` and `WsaClient.exe` are a separate list (eight languages plus Follow Windows); README translations are documentation only and do not change the product UI.

**Two different language lists — do not mix them up:**

| List | Where it lives | Languages |
| :--- | :--- | :--- |
| **Product UI languages** | `src/Common/OpenWsaI18n.{h,cpp}` and `packaging/AppxManifest.OpenWsa.xml` | English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español + Follow Windows (8 + auto) |
| **Documentation translations** | Repository root `README.<lang>.md` | हिन्दी (`hi`), 简体中文 (`zh-CN`), Español (`es`) |

Adding a README translation does **not** add a UI language, and adding a UI language does not require a README translation. See [Building § Translation and UI strings](../BUILDING.md#translation-and-ui-strings) for the UI side.

**Where the product UI languages live in the source** — the language enum and picker contract from [`src/Common/OpenWsaI18n.h`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Common/OpenWsaI18n.h):

```cpp
namespace openwsa::i18n
{
    enum class Lang : int
    {
        ZhCN = 0,
        ZhTW = 1,
        EnUS = 2,
        JaJP = 3,
        KoKR = 4,
        DeDE = 5,
        FrFR = 6,
        EsES = 7,
        Count = 8
    };

    struct LanguageOption
    {
        const wchar_t* code;       // "auto", "zh-CN", "zh-TW", "en-US", "ja-JP", "ko-KR", "de-DE", "fr-FR", "es-ES"
        const wchar_t* nativeName; // Shown verbatim in picker (for "auto", passed through Tr())
        bool isAuto;
    };
```

*These eight languages plus **Follow Windows** (`auto`) are the product UI list; the documentation translations at the repository root are separate and maintained by contributors.*

---

## Core guides

The guides under `docs/` are currently **English-only**. Translations of those guides can be placed in `docs/i18n/<lang-code>/` (for example `docs/i18n/hi/START_HERE.md`) and linked from the English page once they are complete and reviewed.

Until then, translated pages should link to the English guide rather than duplicating a few translated paragraphs — partial guides confuse readers more than English-only ones.

**The full list of core guides that would need translating (in reading order):**

| Guide | Audience |
| :--- | :--- |
| [`docs/START_HERE.md`](../START_HERE.md) | Users |
| [`docs/INSTALLATION.md`](../INSTALLATION.md) | Users |
| [`docs/FAQ.md`](../FAQ.md) | Everyone |
| [`docs/GLOSSARY.md`](../GLOSSARY.md) | Everyone |
| [`docs/FLASHING_AND_RECOVERY.md`](../FLASHING_AND_RECOVERY.md) | Power users, ROM builders |
| [`docs/CUSTOM_ROM_GUIDE.md`](../CUSTOM_ROM_GUIDE.md) | ROM builders |
| [`docs/GPU_AND_DISPLAY.md`](../GPU_AND_DISPLAY.md) | Power users, developers |
| [`docs/GPU_COMPATIBILITY_PLAN.md`](../GPU_COMPATIBILITY_PLAN.md) | Developers, testers |
| [`docs/NETWORKING_AND_BRIDGES.md`](../NETWORKING_AND_BRIDGES.md) | Power users, developers |
| [`docs/BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md`](../BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) | Developers |
| [`docs/ARCHITECTURE.md`](../ARCHITECTURE.md) | Developers |
| [`docs/BUILDING.md`](../BUILDING.md) | Developers |
| [`docs/DOCS_COMPONENTS.md`](../DOCS_COMPONENTS.md) | Writers |
| [`docs/README.md`](../README.md) | Everyone |

> [!NOTE]
> **Why not translate developer docs first?** They change most often. The README and the user-facing guides are more stable and help the largest audience. If you want to translate `ARCHITECTURE.md`, that is very welcome — just expect to refresh it when the architecture evolves.

---

## Adding a README translation

1. **Copy** the English [`README.md`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md) to `README.<lang-code>.md` in the repository root, using a standard BCP-47 language code (for example `ja`, `ko`, `pt-BR`, `ru`).
2. **Translate the prose**, keeping the structure: front matter, badges, hero image, headings, tables, callouts, and code blocks.
3. **Keep unchanged:** commands, file paths, image paths, product names (`Open WSA Next`, `OpenWsaSettings.exe`, `WsaClient.exe`), package names (`OpenWSA-v2.3.0-GMS-x64.zip`), port numbers, and the legal text about licensing and trademarks in the disclaimer section. The legal paragraph must keep its meaning exactly; you may translate the surrounding prose.
4. **Update the language switcher** at the top of every README translation so the new language appears in all of them.
5. **Add a row** to the table above.
6. **Check every relative link** resolves from the repository root. A quick way is to open the file preview on GitHub and click each link.
7. **Open a pull request** titled `docs: add <language> README translation`, and mention in the description whether you are a native speaker or fluent reviewer.

**What the hero header of every README looks like:**

```html
<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/lang-English-2dd4bf.svg" alt="English" /></a>
  <a href="README.hi.md"><img src="https://img.shields.io/badge/lang-हिन्दी-60a5fa.svg" alt="हिन्दी" /></a>
  <a href="README.zh-CN.md"><img src="https://img.shields.io/badge/lang-简体中文-60a5fa.svg" alt="简体中文" /></a>
  <a href="README.es.md"><img src="https://img.shields.io/badge/lang-Español-60a5fa.svg" alt="Español" /></a>
</p>

<!-- Hero header: the composed hero banner, which includes the animated logo -->
<img src="docs/assets/docs-hero.svg" alt="Open WSA Next hero banner: the current animated logo on the left, and the title Open WSA Next typed out beside the tagline Android apps, native Windows windows." width="100%" />
```

*In a translated file, keep the same structure and order; localize the `alt` text of the banner and the surrounding prose.*

**The language switcher badge URLs encode non-ASCII characters.** If you add a new language, URL-encode the native name in the badge URL (GitHub renders the link, the badge service decodes the text). Check the rendered badge on GitHub before merging.

---

## Maintaining a translation

- When the English README changes, a follow-up pull request that updates the affected translations is very welcome. If you can only update one language, say so in the pull request; the others can be refreshed separately.
- Do not translate the file names of linked documents (`START_HERE.md`, `ARCHITECTURE.md`, and so on) — only the visible link text.
- For terminology, reuse the terms from the [Glossary](../GLOSSARY.md) and keep recognizable English technical terms in parentheses on first use when helpful, for example "虚拟硬盘（VHDX）".
- Keep anchors in translated headings consistent with the links that point to them; cross-document links from translated READMEs point to the English README anchors on purpose.
- After renaming a heading in a translation, search the file for links to that heading — the anchor changes when the heading text changes.

**When English changes materially**, update the status cell in the translations table:

| Status text | Meaning |
| :--- | :--- |
| `Source of truth` | The English README |
| `Synced with the v2.3.0 README` | Matches the current English README structure and content |
| `Partially updated for vX.Y` | Some sections still reflect an older version; note which ones in the PR |
| `Needs review` | Machine-translated or heavily edited; a fluent reviewer should check it |

---

## Translation review checklist

- [ ] The language switcher lists every available language and points to the right files.
- [ ] Code blocks, commands, paths, and package names are byte-for-byte identical to the English source.
- [ ] Tables render correctly (header row, alignment row, same number of columns).
- [ ] Callouts (`> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`) are preserved.
- [ ] Links open existing files or pages.
- [ ] Legal and trademark wording keeps its original meaning.
- [ ] No upstream individual developer names were added.
- [ ] The product name is written **Open WSA Next** in every occurrence (two words, with a space).
- [ ] The hero shows the composed hero banner (`docs/assets/docs-hero.svg`), which includes the animated logo; there is no separate standalone logo above it.
- [ ] The HTML and CSS sample blocks are identical to the English README.

---

## Style tips

- Write short sentences and address the reader directly ("you").
- Explain a term the first time it appears, then use it consistently.
- Prefer concrete examples over abstract descriptions.
- Keep the tone friendly and calm — no hype, no blame.
- Use the [Glossary](../GLOSSARY.md) as the terminology reference.

---

## HTML and CSS in translated pages

Translated READMEs contain the same HTML blocks as the English source, byte-for-byte — only the prose around them is translated. This keeps the live HTML examples identical across languages and prevents a translation from silently changing a table structure or a component.

The one HTML attribute that **is** localized in translations is image `alt` text. For example, the hero banner line at the top of each README:

<table>
  <tr>
    <th align="left">File</th>
    <th align="left">Hero banner line</th>
  </tr>
  <tr>
    <td><code>README.md</code></td>
    <td><code>&lt;img src="docs/assets/docs-hero.svg" alt="Open WSA Next hero banner: the current animated logo on the left, and the title Open WSA Next typed out beside the tagline Android apps, native Windows windows." width="100%" /&gt;</code></td>
  </tr>
  <tr>
    <td><code>README.hi.md</code></td>
    <td><code>&lt;img src="docs/assets/docs-hero.svg" alt="…हिन्दी alt text…" width="100%" /&gt;</code></td>
  </tr>
  <tr>
    <td><code>README.zh-CN.md</code></td>
    <td><code>&lt;img src="docs/assets/docs-hero.svg" alt="…简体中文 alt text…" width="100%" /&gt;</code></td>
  </tr>
  <tr>
    <td><code>README.es.md</code></td>
    <td><code>&lt;img src="docs/assets/docs-hero.svg" alt="…Español alt text…" width="100%" /&gt;</code></td>
  </tr>
</table>

**The HTML source of that table (English template):**

```html
<table>
  <tr>
    <th align="left">File</th>
    <th align="left">Hero banner line</th>
  </tr>
  <tr>
    <td><code>README.md</code></td>
    <td><code>&lt;img src="docs/assets/docs-hero.svg" alt="Open WSA Next hero banner: the current animated logo on the left, and the title Open WSA Next typed out beside the tagline Android apps, native Windows windows." width="100%" /&gt;</code></td>
  </tr>
  <tr>
    <td><code>README.hi.md</code></td>
    <td><code>&lt;img src="docs/assets/docs-hero.svg" alt="…localized alt text…" width="100%" /&gt;</code></td>
  </tr>
</table>
```

**Optional CSS that translated READMEs can inherit in your own renderer** (fenced `css`; GitHub strips `<style>` blocks and inline `style` attributes, and the docs website uses only its Jekyll theme):

```css
.ow-lang-switch {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 10px 0 18px;
}

.ow-lang-switch a {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-pill);
  background: var(--chip-bg);
  color: var(--muted);
  font-size: 0.78rem;
  font-weight: 600;
  text-decoration: none;
  transition: border-color var(--t-fast), color var(--t-fast), background var(--t-fast);
}

.ow-lang-switch a:hover,
.ow-lang-switch a[aria-current="page"] {
  border-color: var(--active-border);
  background: var(--active-bg);
  color: var(--accent-bright);
}

.ow-doc[dir="rtl"] {
  text-align: right;
}

.ow-doc[dir="rtl"] .ow-lang-switch {
  direction: ltr;
}
```

> [!NOTE]
> **GitHub renders:** the table, escaped `<img …>` source shown as inline code, and the regular links. **GitHub strips:** the `.ow-lang-switch` styling and RTL rules; the badge images themselves are hosted by shields.io and render normally. For the full HTML-in-Markdown reference, see [DOCS_COMPONENTS.md](../DOCS_COMPONENTS.md).

---

Thank you for helping more people understand Open WSA Next. See [Contributing](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) for the general contribution workflow and [PTPDA](../PTPDA.md) for the documentation architecture every project Markdown file follows.
