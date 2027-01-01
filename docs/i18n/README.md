# Documentation translations

OpenWsa Next documentation is written in **English first**. Translations are community-maintained on a best-effort basis, and every one of them makes the project easier to adopt.

## The policy

1. **English is authoritative.** If a translation and the English source disagree, the English page wins. When in doubt, translate the English source literally enough that a bilingual reader can check it.
2. **Translate the meaning, not the words.** Natural, clear sentences matter more than word-for-word correspondence.
3. **Keep technical tokens unchanged.** Commands, file paths, flags, port numbers, package names, product names, and license names stay exactly as written in English — even inside translated sentences.
4. **Keep links working.** Links to other documentation should point to a translated page when one exists; otherwise point to the English page. Never leave a relative link pointing at a file that does not exist.
5. **Keep structure predictable.** Headings, tables, callouts, and code blocks should mirror the English source so diffs stay readable and anchors stay easy to find.
6. **Update translations when English changes.** A stale translation is worse than an honest one: refresh it in the same pull request when practical, or add a short "partially updated for vX.Y" note at the top.

## Available README translations

| Language | Code | File | Status |
| :--- | :--- | :--- | :--- |
| English (default) | `en` | [README.md](../../README.md) | Source of truth |
| हिन्दी (Hindi) | `hi` | [README.hi.md](../../README.hi.md) | Synced with the v2.3.0 README |
| 简体中文 (Simplified Chinese) | `zh-CN` | [README.zh-CN.md](../../README.zh-CN.md) | Synced with the v2.3.0 README |
| Español (Spanish) | `es` | [README.es.md](../../README.es.md) | Synced with the v2.3.0 README |

How to use the README translations:

- Each translated README starts with a language switcher linking all four versions, and keeps all commands, paths, image links, and package names identical to the English file.
- Internal cross-references in a translation point to the **English** README anchors (for example `README.md#system-requirements`) so they stay valid no matter how a heading is translated.
- The UI languages shipped inside `OpenWsaSettings.exe` and `WsaClient.exe` are a separate list (eight languages plus Follow Windows); README translations are documentation only and do not change the product UI.

## Core guides

The guides under `docs/` are currently **English-only**. Translations of those guides can be placed in `docs/i18n/<lang-code>/` (for example `docs/i18n/hi/START_HERE.md`) and linked from the English page once they are complete and reviewed.

Until then, translated pages should link to the English guide rather than duplicating a few translated paragraphs — partial guides confuse readers more than English-only ones.

## Adding a README translation

1. **Copy** the English [`README.md`](../../README.md) to `README.<lang-code>.md` in the repository root, using a standard BCP-47 language code (for example `ja`, `ko`, `pt-BR`, `ru`).
2. **Translate the prose**, keeping the structure: front matter, badges, hero image, headings, tables, callouts, and code blocks.
3. **Keep unchanged:** commands, file paths, image paths, product names (`OpenWsa Next`, `OpenWsaSettings.exe`, `WsaClient.exe`), package names (`OpenWSA-v2.3.0-GMS-x64.zip`), port numbers, and the legal text about licensing and trademarks in the disclaimer section. The legal paragraph must keep its meaning exactly; you may translate the surrounding prose.
4. **Update the language switcher** at the top of every README translation so the new language appears in all of them.
5. **Add a row** to the table above.
6. **Check every relative link** resolves from the repository root. A quick way is to open the file preview on GitHub and click each link.
7. **Open a pull request** titled `docs: add <language> README translation`, and mention in the description whether you are a native speaker or fluent reviewer.

## Maintaining a translation

- When the English README changes, a follow-up pull request that updates the affected translations is very welcome. If you can only update one language, say so in the pull request; the others can be refreshed separately.
- Do not translate the file names of linked documents (`START_HERE.md`, `ARCHITECTURE.md`, and so on) — only the visible link text.
- For terminology, reuse the terms from the [Glossary](../GLOSSARY.md) and keep recognizable English technical terms in parentheses on first use when helpful, for example "虚拟硬盘（VHDX）".

## Translation review checklist

- [ ] The language switcher lists every available language and points to the right files.
- [ ] Code blocks, commands, paths, and package names are byte-for-byte identical to the English source.
- [ ] Tables render correctly (header row, alignment row, same number of columns).
- [ ] Callouts (`> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`) are preserved.
- [ ] Links open existing files or pages.
- [ ] Legal and trademark wording keeps its original meaning.
- [ ] No upstream individual developer names were added.

## Style tips

- Write short sentences and address the reader directly ("you").
- Explain a term the first time it appears, then use it consistently.
- Prefer concrete examples over abstract descriptions.
- Keep the tone friendly and calm — no hype, no blame.

Thank you for helping more people understand OpenWsa Next. See [Contributing](../../CONTRIBUTING.md) for the general contribution workflow.
