# Documentation translations

OpenWsa Next documentation is written in **English** first. Translations are community-maintained on a best-effort basis.

## Policy

1. **English is authoritative.** If a translation conflicts with the English source, the English page wins.
2. **Translate the meaning, not word-for-word.** Keep commands, file paths, flags, and product names unchanged.
3. **Do not translate code blocks, paths, or commands.**
4. **Keep links working.** Links to other docs should point to the translated page when it exists, otherwise to the English page.
5. **Update translations when English changes.** Outdated translations should either be refreshed or marked as partially outdated.

## Available README translations

| Language | Code | File |
| :--- | :--- | :--- |
| English (default) | `en` | [README.md](../../README.md) |
| हिन्दी (Hindi) | `hi` | [README.hi.md](../../README.hi.md) |
| 简体中文 (Simplified Chinese) | `zh-CN` | [README.zh-CN.md](../../README.zh-CN.md) |
| Español (Spanish) | `es` | [README.es.md](../../README.es.md) |

## Adding a translation

1. Copy the English `README.md` to `README.<lang-code>.md` in the repository root, using a standard BCP-47 language code (for example `ja`, `ko`, `pt-BR`).
2. Translate the prose. Keep headings structure and anchors predictable.
3. Add the language to the selector at the top of every README translation.
4. Add a row to the table above.
5. Open a pull request titled `docs: add <language> README translation`.

## Maintaining documentation

- Documentation changes should update the English source and any affected translations in the same pull request when practical.
- Core guides under `docs/` are currently English-only. Translations of those guides can be placed in `docs/i18n/<lang-code>/` and linked from the English page once complete.
- Use clear, concise sentences and GitHub-flavored Markdown. Prefer tables for reference material and fenced code blocks with a language tag for commands.
