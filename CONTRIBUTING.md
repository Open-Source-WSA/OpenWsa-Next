# Contributing to Open WSA Next

**Thank you for wanting to make Open WSA Next better.** Bug fixes, new UI languages, graphics and windowing improvements, documentation updates, translations, and testing reports are all welcome — and you do not need to write C++ to make a real difference.

<p align="center">
  <img src="docs/assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

> [!TIP]
> **New contributor?** Pick something small first: fix a confusing sentence in the docs, add a hardware report to an existing issue, or run the [self-test and resize checklist](docs/GPU_COMPATIBILITY_PLAN.md#validation-checklist) on your GPU. Then read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and dive into the code.

**In this guide**

1. [Ways to contribute](#ways-to-contribute)
2. [Repository layout](#repository-layout)
3. [Building host binaries](#building-host-binaries-windows-11-x64)
4. [Coding conventions](#coding-conventions)
5. [Adding a new UI language](#adding-a-new-ui-language)
6. [Documentation contributions](#documentation-contributions)
7. [Pull request guidelines](#pull-request-guidelines)
8. [Commit and branch naming](#commit-and-branch-naming)
9. [Review process](#review-process)
10. [License and community](#license-and-community)

---

## Ways to contribute

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>No code required</h3>
      <p><strong>Report a bug</strong> with the bug report template — version, Windows build, GPU, steps, logs.</p>
      <p><strong>Test hardware</strong> — run the resize stress test on AMD Radeon, Intel Arc, or mixed-DPI multi-monitor setups and share the numbers in the relevant issue.</p>
      <p><strong>Improve documentation</strong> — fix a confusing sentence, add a missing anchor, or copy an HTML component from <a href="docs/DOCS_COMPONENTS.md">DOCS_COMPONENTS.md</a>.</p>
      <p><strong>Translate</strong> — add or refresh a README translation, or review one. See the <a href="docs/i18n/README.md">translation policy</a>.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Code and design</h3>
      <p><strong>Fix a bug</strong> — start from an issue with a clear reproduction.</p>
      <p><strong>Add a UI language</strong> — 243 strings through <code>OpenWsaI18n</code>; see <a href="#adding-a-new-ui-language">the steps below</a>.</p>
      <p><strong>Improve graphics or windowing</strong> — read <a href="docs/GPU_AND_DISPLAY.md">GPU and display</a> and run the <a href="docs/GPU_COMPATIBILITY_PLAN.md#validation-checklist">validation checklist</a>.</p>
      <p><strong>Work on bridges or networking</strong> — see <a href="docs/NETWORKING_AND_BRIDGES.md">Networking and bridges</a> and the <a href="docs/BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md">bridge plan</a>.</p>
    </td>
  </tr>
</table>

**Quick links for contributors:**

| I can… | Start here |
| :--- | :--- |
| **Report a bug** | Open an [issue](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) with the bug report template (version, Windows build, GPU, steps, logs) |
| **Suggest a feature** | Open an [issue](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) with the feature request template |
| **Test hardware** | Run Open WSA Next on your GPU/CPU and report results in the relevant issue, especially AMD Radeon, Intel Arc, and mixed-DPI multi-monitor |
| **Improve documentation** | Edit Markdown under `docs/` or the READMEs; English is the source of truth — see [docs/i18n/README.md](docs/i18n/README.md) and [docs/DOCS_COMPONENTS.md](docs/DOCS_COMPONENTS.md) |
| **Translate** | Add or refresh a README translation, or help review one |
| **Write code** | Follow the build guide in [docs/BUILDING.md](docs/BUILDING.md) and the rules below |
| **Report a vulnerability** | Privately, per [SECURITY.md](SECURITY.md) — never in a public issue |

**Good first contributions:**

- Add a missing line to the [Glossary](docs/GLOSSARY.md) for a term you had to look up.
- Run `WsaClient.exe --self-test` and `WsaClient.exe --test-bridges` on your hardware and post the result in an existing hardware thread.
- Fix a relative link or a heading anchor in a guide (check with GitHub's preview).
- Translate one section of `README.md` into a new language as a draft pull request.
- Add a troubleshooting row to [docs/FAQ.md](docs/FAQ.md) after solving a problem that was not documented.

---

## Repository layout

| Directory | Language / stack | Responsibility |
| :--- | :--- | :--- |
| `src/App`, `src/UI`, `src/Backend` | C++20 / WinUI 3 (Windows App SDK 2.7) | `OpenWsaSettings.exe` — Settings UI, Desktop Widget, Control Center, APK Installer |
| `src/Client` | C++20 / D3D11 / DirectComposition | `WsaClient.exe` — DisplayHost live resize, boot splash and boot menu, TSF IME, SystemUI bridge, Bluetooth/Wi-Fi bridges |
| `src/DeviceHost` | C++20 / VirtioGPU / VirtioFS | `OpenWsaDeviceHost.exe` — virtual display manager, gfxstream host, IPC server |
| `src/Service` | C++20 / Hyper-V HCS / WFP | `WsaService.exe` — VM lifecycle, VirtualBootloader, HCN networking and WFP isolation |
| `src/Recovery` | C++20 / D2D1 / fastbootd TCP | `OpenWsaRecovery.exe` — bootloader, AOSP recovery, GUI/CLI flasher, rollback |
| `src/MediaProxy`, `src/Proxy` | C++20 / COM | `OpenWsaMediaProxy.exe`, `WsaProxy.dll` |
| `src/Common` | C++20 / Win32 | Shared `OpenWsaI18n` (8 languages), brand icons, IPC protocol, ROM flasher, bootloader state |
| `src/GuestInit`, `src/T8Shim` | C / C++20 | Host helper initialization and compatibility shims |
| `OpenWsaSystemUI/` | Java (Android 15 API 35) | `SystemUIApp.apk` — Freeform shell WM and host bridge (`:58532`) |
| `guest/framework/` | Java (Android 15 API 35) | `openwsa-system_server.jar`, notification classes — desktop windowing launch params |
| `guest/hals/`, `guest/tools/`, `guest/init/`, `guest/overlays/` | C / C++ / Android NDK / shell | Hardware abstraction layers, init helpers, `openwsa_mount_shared` (VirtioFS mounter), resource overlays |
| `android/` | Java | Android-side bridge classes |
| `sepolicy/` | SELinux CIL | Android 15 custom SELinux policy rules |
| `tools/`, `scripts/`, `packaging/`, `kernel/` | PowerShell, Python, XML, config | ROM/OTA tooling, installer and release matrix, MSIX manifest, kernel fragment |
| `docs/` | Markdown, SVG parts, Jekyll config | Guides, Markdown-native diagrams, brand and hero SVGs, and the Markdown-only GitHub Pages docs site |

For detailed per-module file and line counts, see [SOURCE_INVENTORY.md](SOURCE_INVENTORY.md). For how the pieces fit together at runtime, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Building host binaries (Windows 11 x64)

**Prerequisites:**

- Visual Studio 2022 (or Build Tools 2022) with **Desktop development with C++** (`v143` toolset)
- Windows 11 SDK `10.0.26100.0`
- NuGet packages restored automatically via MSBuild (`Microsoft.WindowsAppSDK.WinUI`, `Microsoft.Windows.CppWinRT`)
- PowerShell 7 or Windows PowerShell 5.1

```powershell
# Build all host projects (Release|x64)
.\build.ps1

# Or build individual projects
MSBuild.exe src\App\OpenWsaSettings.vcxproj        /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Client\OpenWsaClient.vcxproj       /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Service\OpenWsaService.vcxproj     /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\DeviceHost\OpenWsaDeviceHost.vcxproj /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Recovery\OpenWsaRecovery.vcxproj   /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\MediaProxy\OpenWsaMediaProxy.vcxproj /restore /p:Configuration=Release /p:Platform=x64

# COM proxy/stub DLL (WsaProxy.dll)
.\src\Proxy\build_proxy.ps1
```

See [docs/BUILDING.md](docs/BUILDING.md) for guest components, kernel configuration, SELinux policy, localization, signing, and release packaging.

**Before opening a pull request, run the client self-test:**

```powershell
.\src\Client\bin\x64\Release\OpenWsaClient.exe --self-test
```

If your change touches graphics or display code, also run the validation checklist in [docs/GPU_COMPATIBILITY_PLAN.md](docs/GPU_COMPATIBILITY_PLAN.md#validation-checklist).

---

## Coding conventions

- **C++20**, `/W4` clean, zero warnings. `OpenWsaClient` builds with `/WX` — treat warnings as errors everywhere.
- Follow the style of the file you are editing: naming, error handling (`HRESULT` checks), logging via the existing loggers, and comment density.
- UI strings go through `OpenWsaI18n` — never hard-code user-facing English.
- New behavior that affects boot, flashing, or partitions must keep the rollback path working.
- Do not add third-party code without checking its license and updating [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) if needed.
- Keep the host/guest channel contract explicit: new cross-boundary traffic needs a documented port or channel in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/NETWORKING_AND_BRIDGES.md](docs/NETWORKING_AND_BRIDGES.md).
- Never commit secrets, private keys (`.pfx`, `.key`), or large binary images (`.vhdx`, `.img`, `.apk`, `.pdb`).

**Language-specific rules at a glance:**

| Area | Rule |
| :--- | :--- |
| **Host C++** | `/W4` (and `/WX` in `OpenWsaClient`); RAII for handles; check every `HRESULT`; log through existing loggers |
| **Guest C (HALs, init, tools)** | Static, self-contained binaries where possible; log with `klog`; do not assume optional mounts succeed |
| **Java (`OpenWsaSystemUI`, framework JARs)** | Java 11 bytecode compatibility; API 35; no new dependencies without discussion |
| **SELinux CIL** | Add types in `sepolicy/modules/10_openwsa_types.cil`; keep rules minimal and documented; use `@VER@` where the policy is version-parameterized |
| **PowerShell** | `$ErrorActionPreference = 'Stop'`; use `-LiteralPath` for file operations on user paths |
| **Python** | Standard library only unless already required by the script; keep CLI help text accurate |

**Keep the product name consistent:** in prose, docs, comments you add, and UI, write **Open WSA Next**. Executable names, the package identity `OpenWsa.AndroidSubsystem`, and existing code identifiers keep their `OpenWsa` spelling.

---

## Adding a new UI language

All Windows host UI localization lives in two files:

- `src/Common/OpenWsaI18n.h`
- `src/Common/OpenWsaI18n.cpp`

Steps to add a language (for example `pt-BR`, `ru-RU`, `vi-VN`):

1. Add the enum value to `openwsa::i18n::Lang` in `OpenWsaI18n.h`.
2. Add the BCP-47 parser rule in `TryParseLangCode()`, `LangToCode()`, `DetectSystemLang()`, and the picker entry in `GetLanguageOptions()` in `OpenWsaI18n.cpp`.
3. Add translations for all entries in `kEntries[]` and save `OpenWsaI18n.cpp` as **UTF-8 with BOM**.
4. Add `<Resource Language="xx-xx" />` to `packaging/AppxManifest.OpenWsa.xml`.
5. Run the built-in self-test and verify zero missing translations:

   ```powershell
   OpenWsaSettings.exe --i18n-selftest --lang=xx-XX
   ```

The v2.3.0 baseline is 243 UI strings × 8 languages = 1,944 verified translations.

> [!NOTE]
> The 8 baseline languages are English (`en-US`), 简体中文 (`zh-CN`), 繁體中文 (`zh-TW`), 日本語 (`ja-JP`), 한국어 (`ko-KR`), Deutsch (`de-DE`), Français (`fr-FR`), and Español (`es-ES`), plus **Follow Windows** (`auto`). Adding a UI language does **not** automatically add a README translation; they are separate lists. See [docs/i18n/README.md](docs/i18n/README.md).

**What the self-test checks:** every entry in `kEntries[]` resolves to a non-empty string for the requested language (with the `en-US` → `zh-CN` fallback chain applied only when a translation is genuinely missing — the self-test reports the missing count so it does not hide gaps). A pull request that adds a language must show the self-test output with **0 missing**.

---

## Documentation contributions

- **Every project Markdown file follows PTPDA** — the Premium Technical Product Documentation Architecture. See [docs/PTPDA.md](docs/PTPDA.md) for the six layers, document-family templates, diagram rules, feature status labels, developer documentation contract, and reviewer checklist.
- **English is the source of truth** for all documentation. See [docs/README.md](docs/README.md) and [docs/i18n/README.md](docs/i18n/README.md).
- Update the English source **first**, then update affected translations in the same pull request when practical.
- Keep commands, paths, file names, and flags unchanged in translations.
- Verify every relative link resolves, and that facts match the source (ports, file names, package names, limits).
- Do not add upstream individual developer names to docs. See the attribution rules in [NOTICE](NOTICE).
- The documentation website is **Markdown-only**: GitHub Pages renders the `.md` files in `docs/` with Jekyll and a standard theme. Do not add hand-written site HTML, CSS, or JavaScript files; put safe HTML and fenced CSS examples inside Markdown instead. The component library is in [docs/DOCS_COMPONENTS.md](docs/DOCS_COMPONENTS.md).
- **Architecture and flow diagrams are Markdown-native**: write them as fenced `mermaid` blocks (or ASCII maps and tables) with a one-sentence text alternative. Do not add or embed an SVG for a diagram.
- **SVG files are brand and hero parts only**: `docs/assets/logo-animated.svg`, `docs/assets/brand/*`, `docs/assets/hero/*`, and the composed `docs/assets/docs-hero.svg`, following [DESIGN.md](DESIGN.md). The primary brand logo in every Markdown file is `docs/assets/logo-animated.svg` (from files in `docs/`, `assets/logo-animated.svg`). Do not add a second stacked logo in the hero.
- Visual choices - color, type, diagrams, illustration parts - follow [DESIGN.md](DESIGN.md).

**Documentation pull request checklist:**

- [ ] The file follows its PTPDA document family and includes the required sections (see [docs/PTPDA.md](docs/PTPDA.md)).
- [ ] Markdown preview on GitHub shows every component as intended; architecture and flow diagrams are Markdown-native with a text alternative, and SVG files are brand or hero parts.
- [ ] All relative links resolve on GitHub and on the published GitHub Pages site; all `#anchor` links match a heading or `<a id="…">`.
- [ ] Code fences carry a language tag (`powershell`, `cpp`, `c`, `java`, `json`, `xml`, `bash`, `text`, `mermaid`, `html`, `css`).
- [ ] Facts match the source; every capability uses a canonical status label (`Available in v2.3.0`, `Planned / in progress`, `Research / evaluation`, `Not supported`).
- [ ] The product name is **Open WSA Next**; `OpenWsa*` appears only as code identifiers.
- [ ] English was updated first; translations were refreshed where practical.

---

## Pull request guidelines

- **Keep pull requests focused** and well tested. One topic per pull request is easier to review and revert.
- **Build cleanly** on Windows 11 x64 (`Release|x64`) with zero errors or warnings.
- **Test live** on Open WSA Next when the change touches UI, rendering, input, audio, networking, or VM lifecycle — attach a screenshot or log snippet.
- **UI text changes** must update `src/Common/OpenWsaI18n.cpp` across all supported languages and pass `--i18n-selftest`.
- **Never commit** private signing keys (`.pfx`, `.key`), large binary images (`.vhdx`, `.img`, `.apk`, `.pdb`), or build outputs (`bin/`, `obj/`, `local_nuget/`).
- **Include diagnostics** (`%TEMP%\OpenWsaClient.log`, `%TEMP%\OpenWsaDeviceHost.log`, `C:\ProgramData\OpenWsaService\OpenWsaService.log`) when fixing startup, rendering, or VM lifecycle issues.

**What a reviewer will look for:**

| Area | What helps a review move fast |
| :--- | :--- |
| **Reproduction** | A linked issue or a short "before / after" description |
| **Scope** | One logical change; unrelated formatting kept in a separate PR |
| **Evidence** | Build output, `--self-test` result, screenshot or log excerpt |
| **Graphics changes** | The validation checklist results (crash/ANR/kmMiss numbers) |
| **i18n changes** | The new string count and `--i18n-selftest --lang=…` output |
| **Flashing/boot changes** | A note confirming rollback was tested |
| **Docs changes** | English updated first, links checked in preview |

By contributing, you agree that your contributions are licensed under the **Apache License 2.0** ([LICENSE](LICENSE)), and you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

> [!WARNING]
> **Found a security vulnerability?** Do not open a public pull request or issue. Follow [SECURITY.md](SECURITY.md) instead.

---

## Commit and branch naming

There is no mandatory format, but descriptive names make review and changelog work easier:

| Prefix | Use for | Example |
| :--- | :--- | :--- |
| `fix:` | Bug fixes | `fix: quote comma-containing SELinux contexts when mounting /sdcard/Windows` |
| `feat:` | New features or integration | `feat: add Bluetooth status to WsaClient self-test` |
| `docs:` | Documentation and translations | `docs: add Spanish README translation` |
| `i18n:` | UI strings and languages | `i18n: add Portuguese (pt-BR) translations` |
| `gpu:` | Graphics and display | `gpu: retire fence objects before device teardown` |
| `build:` | Build, packaging, release tooling | `build: include SHA256SUMS.txt in release matrix` |

Branches such as `fix/virtiofs-context-quoting`, `docs/docs-components`, or `i18n/pt-BR` keep the pull request list tidy.

---

## Review process

1. **Open the pull request** using the template: summary, type of change, how it was tested, and the checklist.
2. **A maintainer reviews** for correctness, scope, tests, and style.
3. **CI or a maintainer builds** the affected projects on Windows 11 x64. Graphics, boot, and flashing changes also need live testing.
4. **Feedback** is addressed in follow-up commits on the same branch.
5. **Merge** once the checklist is satisfied and the change has been reviewed.

If a pull request goes quiet for a long time, a polite comment on the PR is fine — notifications can get lost.

---

## License and community

- **License:** original source, scripts, and documentation are **Apache-2.0** — see [LICENSE](LICENSE) and [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
- **Community standards:** [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) applies to all project spaces.
- **Security:** report vulnerabilities privately per [SECURITY.md](SECURITY.md).
- **Attribution:** see [NOTICE](NOTICE) for required copyright and third-party notices.
- **Questions?** Open a [GitHub issue](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) or start a discussion in the repository.

Thank you for contributing to **Open WSA Next**.
