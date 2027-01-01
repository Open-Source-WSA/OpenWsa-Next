# Open WSA Next documentation

**Welcome to the official documentation for Open WSA Next** — an independent, open-source **Android 15 QPR2 (API 35)** subsystem for **Windows 11 x64** that runs Android apps in normal, resizable desktop windows.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

<img src="assets/docs-hero.svg" alt="Open WSA Next — Android apps, native Windows windows" width="100%" />

This page is the map. Pick the path that matches who you are, and you will never have to guess which guide to read next. Every project Markdown file follows the **Premium Technical Product Documentation Architecture (PTPDA)** — see [PTPDA](PTPDA.md) for the standard and the reviewer checklist.

> [!TIP]
> **In this guide:** you will find (1) a reading path for your role, (2) a complete index of every guide in the repository, (3) the visual assets and what each diagram shows, (4) the conventions every page follows, and (5) how the Markdown-only documentation website is built and published.

**How the guides fit together:**

```mermaid
flowchart TD
    START["START_HERE<br/>plain-language overview"] --> INSTALL["INSTALLATION<br/>requirements · verify · install"]
    INSTALL --> FAQ["FAQ<br/>troubleshooting"]
    INSTALL --> GLOSSARY["GLOSSARY<br/>every term explained"]
    START --> ARCH["ARCHITECTURE<br/>host, guest, channels, boot"]
    ARCH --> BUILD["BUILDING<br/>host + guest + kernel"]
    ARCH --> FLASH["FLASHING_AND_RECOVERY<br/>boot menu · fastbootd · rollback"]
    FLASH --> ROM["CUSTOM_ROM_GUIDE<br/>openwsa-rom-v1 packages"]
    ARCH --> GPU["GPU_AND_DISPLAY<br/>pipeline · live resize"]
    GPU --> GPUP["GPU_COMPATIBILITY_PLAN<br/>vendor status · validation"]
    ARCH --> NET["NETWORKING_AND_BRIDGES<br/>WFP · ports · VirtioFS"]
    NET --> BT["BLUETOOTH_AND_WIFI_BRIDGE_PLAN<br/>host bridges · Stage 1F"]
    FAQ --> COMP["DOCS_COMPONENTS<br/>HTML + CSS in Markdown"]
```

*Solid arrows show the recommended reading order. Every guide is linked in the index below.*

---

## Pick your path

### I'm a user — I just want Android apps on my PC

| Step | Read | Why |
| :---: | :--- | :--- |
| 1 | [Start here](START_HERE.md) | What Open WSA Next is, whether your PC supports it, and which download to choose — in plain language. |
| 2 | [Installation](INSTALLATION.md) | Requirements, checksum verification, the one-click installer, first-run tips, updates, and clean uninstall. |
| 3 | [FAQ and troubleshooting](FAQ.md) | Fixes for startup, graphics, Play Store, Magisk, networking, and performance problems. |
| 4 | [Glossary](GLOSSARY.md) | Every technical term in one table, whenever you meet one you don't know. |

### I'm a power user or ROM builder

| Read | What you will learn |
| :--- | :--- |
| [Flashing and recovery](FLASHING_AND_RECOVERY.md) | The boot menu, bootloader lock state, `fastbootd`, ADB sideload, rollback snapshots, and how to flash boot images and add-ons safely. |
| [Custom ROM guide](CUSTOM_ROM_GUIDE.md) | The `openwsa-rom-v1` package format, required boot and kernel properties, packaging tools, and a porting checklist. |
| [GPU and display](GPU_AND_DISPLAY.md) | The rendering pipeline, zero-rebuild live resize, multi-GPU selection, the Vulkan-to-ANGLE fallback, and how to diagnose graphics problems. |
| [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md) | Shipped Vulkan/D3D11 fixes, open AMD/Intel/remote-desktop issues, and the validation checklist used for GPU changes. |
| [Networking and bridges](NETWORKING_AND_BRIDGES.md) | WFP network isolation, the local-network switch, the shared folder, host ports, and the Bluetooth and Wi-Fi bridges. |
| [Bluetooth and Wi-Fi bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) | What is already implemented on the host, the two Bluetooth modes, host Wi-Fi mirroring, and the staged guest-side plan. |

### I'm a developer

| Read | What you will learn |
| :--- | :--- |
| [Architecture](ARCHITECTURE.md) | The full host/guest contract: every component, the channels between them, data flows, storage, boot, and security. Start here. |
| [Building from source](BUILDING.md) | Prerequisites, building the Windows host with MSBuild, building guest components with the Android NDK, kernel configuration, signing, and release packaging. |
| [Source inventory](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SOURCE_INVENTORY.md) | Modules, file counts, lines of code, build targets, and which source directory produces which binary. |
| [Documentation components](DOCS_COMPONENTS.md) | The copy-paste library of HTML and CSS that works inside GitHub Markdown — and what GitHub strips. |
| [Contributing](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) | Repository tour, coding rules, how to add a UI language, pull request expectations, and licensing. |
| [Security policy](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md) | Code-signing details, how to verify downloads, how to report a vulnerability privately, and the security model. |

### I want to contribute or translate

| Read | What you will learn |
| :--- | :--- |
| [Contributing](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) | Ways to help — including non-code contributions — and the pull request workflow. |
| [Code of conduct](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CODE_OF_CONDUCT.md) | The community standards every contributor agrees to. |
| [Translation policy](i18n/README.md) | How documentation translations work, which languages exist, and how to add or update one. |
| [Documentation components](DOCS_COMPONENTS.md) | How to write pages that look designed: live HTML, CSS tokens, accessibility, and a contributor checklist. |
| [Changelog](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CHANGELOG.md) · [Release notes v2.3.0](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md) | What changed in the current baseline. |

---

## Complete documentation index

Every Markdown guide in the repository, in one table. The **Language** column tells you whether a page is English-only (`EN`) or has README translations at the repository root.

| Guide | Audience | Language | What it covers |
| :--- | :--- | :---: | :--- |
| [docs/README.md](README.md) | Everyone | EN | This hub: reading paths, index, visual assets, conventions. |
| [docs/START_HERE.md](START_HERE.md) | New users | EN | The plain-language guide: what it is, what you need, which package, day-one tasks, safety, words you might hear. |
| [docs/INSTALLATION.md](INSTALLATION.md) | New users | EN | Step-by-step installation, checksum and signature verification, first boot, updates, clean uninstall, troubleshooting. |
| [docs/FAQ.md](FAQ.md) | Everyone | EN | Direct answers to real questions: startup errors, GPU fixes, Play Store, Magisk, networking, performance, reporting. |
| [docs/GLOSSARY.md](GLOSSARY.md) | Everyone | EN | Every technical term used across the docs, with links to the guide where it appears. |
| [docs/FLASHING_AND_RECOVERY.md](FLASHING_AND_RECOVERY.md) | Power users, ROM builders | EN | Boot menu, lock state, boot images, Recovery add-ons, partitions, rollback, safety checklist. |
| [docs/CUSTOM_ROM_GUIDE.md](CUSTOM_ROM_GUIDE.md) | ROM builders | EN | `openwsa-rom-v1` manifest format, packaging with `New-OpenWsaRomZip.ps1`, OTA CLI, porting checklist. |
| [docs/GPU_AND_DISPLAY.md](GPU_AND_DISPLAY.md) | Power users, developers | EN | Display pipeline, live resize, multi-GPU selection, ANGLE fallback, known issues, diagnostics. |
| [docs/GPU_COMPATIBILITY_PLAN.md](GPU_COMPATIBILITY_PLAN.md) | Developers, testers | EN | Shipped graphics fixes, open vendor issues, validation checklist, reporting template. |
| [docs/NETWORKING_AND_BRIDGES.md](NETWORKING_AND_BRIDGES.md) | Power users, developers | EN | WFP isolation, local-network switch, host ports, VirtioFS shared folder, Bluetooth and Wi-Fi bridges. |
| [docs/BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) | Developers | EN | Host bridge design, Bluetooth modes, Wi-Fi mirroring, staged guest-side plan. |
| [docs/ARCHITECTURE.md](ARCHITECTURE.md) | Developers | EN | Processes, source folders, channels, ports, boot sequence, storage, security, a ten-minute code tour. |
| [docs/BUILDING.md](BUILDING.md) | Developers, contributors | EN | Host build, guest build, kernel, localization self-test, signing, release verification. |
| [docs/PTPDA.md](PTPDA.md) | Writers, contributors | EN | Premium Technical Product Documentation Architecture: layers, document-family templates, diagrams, features, developer contract, review checklist. |
| [docs/DOCS_COMPONENTS.md](DOCS_COMPONENTS.md) | Writers, contributors | EN | HTML and CSS inside Markdown: live examples, source, optional CSS tokens, accessibility, checklist. |
| [docs/i18n/README.md](i18n/README.md) | Translators | EN | Translation policy, README language status, how to add or refresh a translation. |
| [README.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md) | Everyone | EN · HI · ZH-CN · ES | Product overview, package chooser, quick start, code showcase, roadmap. |
| [CONTRIBUTING.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) | Contributors | EN | Ways to help, repository layout, build commands, coding conventions, PR workflow. |
| [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md) | Everyone | EN | Signing certificate, verification commands, network isolation defaults, private reporting. |
| [CODE_OF_CONDUCT.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CODE_OF_CONDUCT.md) | Everyone | EN | Community standards, scope, enforcement guidelines. |
| [CHANGELOG.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CHANGELOG.md) | Everyone | EN | User-visible changes, newest first. |
| [RELEASE_NOTES_v2.3.0.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md) | Everyone | EN | The v2.3.0 announcement, package sizes, hotfix patch, quick install. |
| [SOURCE_INVENTORY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SOURCE_INVENTORY.md) | Developers | EN | Module breakdown, language statistics, build targets, content policy. |
| [THIRD_PARTY_LICENSES.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/THIRD_PARTY_LICENSES.md) | Everyone | EN | What Apache-2.0 covers, third-party licenses, optional proprietary binaries, template credits. |
| [NOTICE](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/NOTICE) | Everyone | EN | Required copyright and attribution notices. |

---

## Visual guides

The repository ships deliberately small, self-contained SVG diagrams. They carry their own dark canvas, so they stay readable on GitHub in both light and dark themes and need no external files.

| Asset | What it shows | Best for |
| :--- | :--- | :--- |
| [logo-animated.svg](assets/logo-animated.svg) | **The current animated Open WSA Next logo**: three glossy Android-style panels, two antennae, and seven floating app icons. In a 12-second loop the cyan face opens its mouth and eats the icons one by one, closes its eyes and sleeps briefly, then wakes and releases the icons from its open mouth like bubbles back to their places. It is the primary brand mark used in every README hero and at the top of this page. | README hero, docs headers, presentations, release announcements |
| [openwsa-logo.png](assets/openwsa-logo.png) | The **static raster fallback** (1024×1024, transparent) in the same three-panel style — use it where an animated SVG cannot be displayed. | App icon, social preview, slides, static fallbacks |
| [docs-hero.svg](assets/docs-hero.svg) | The product banner: an Android app in a resizable Windows desktop window, with the Android 15 QPR2, Linux 6.6 LTS, and C++20 / WinUI 3 stack line. | Landing pages and README headers |
| [architecture.svg](assets/architecture.svg) | Every host binary, the Android guest components, the VM boundary, and the live channel for each flow: display, input, audio, shared folder, networking, ADB, fastbootd, SystemUI bridge, Bluetooth, Wi-Fi, and boot. | Everyone; essential for developers |
| [boot-flow.svg](assets/boot-flow.svg) | The eight stages from launching Open WSA Next to the first app window, with the files involved at each stage. | Developers, tinkerers, support |
| [display-pipeline.svg](assets/display-pipeline.svg) | How a frame travels from an Android app to a Windows window, why resizing never restarts the app, and the ANGLE and multi-GPU fallbacks. | Anyone troubleshooting graphics |
| [recovery-flow.svg](assets/recovery-flow.svg) | Package choice, SHA-256 verification, the rollback snapshot, image preparation, partition writes, boot verification, and the rollback loop. | ROM builders, power users |
| [doc-host-processes.svg](assets/doc-host-processes.svg) | The five Windows host processes, the ports and channels they own, and the guest parts they talk to. | Developers, support, porting |
| [doc-repo-map.svg](assets/doc-repo-map.svg) | Where each source, build, release, and documentation folder goes. | New contributors |

**At a glance — the host side of the architecture:**

<img src="assets/doc-host-processes.svg" alt="Open WSA Next host processes, ports, and channels: OpenWsaSettings, WsaClient, OpenWsaDeviceHost, WsaClient Audio/Display, OpenWsaService, OpenWsaRecovery, and the guest endpoints they talk to" width="100%" />

**At a glance — the repository map:**

<img src="assets/doc-repo-map.svg" alt="Open WSA Next repository map: src, OpenWsaSystemUI, guest, android, sepolicy, kernel, tools, scripts, packaging, and docs" width="100%" />

*Both diagrams are explained in [Architecture](ARCHITECTURE.md).*

---

## Documentation conventions

Every guide follows the same conventions so that a page you learn to read once is easy to read everywhere.

- **Commands** are shown for **Windows PowerShell** unless stated otherwise. Linux-side and WSL2 commands are labelled `bash`.
- **`.\`** in a command means "from the extracted Open WSA Next release folder" (the folder that contains `OpenWsaSettings.exe`, `WsaClient.exe`, `OpenWsaRecovery.exe`, and the VHDX disks).
- **`OpenWsa*` names** refer to files in that release folder. Adjust the path if you extracted somewhere else.
- **Paths such as `src/Service/HcsVmHost.cpp`** are relative to the repository root; paths inside a Markdown link are relative to the current file.
- **The product is called "Open WSA Next"** (with spaces). Executable, package, and command names keep their `OpenWsa*` spelling: `OpenWsaSettings.exe`, `WsaClient.exe`, `OpenWsaService.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaRecovery.exe`, `OpenWsaMediaProxy.exe`, `WsaService.exe`, `OpenWsa.AndroidSubsystem`, `openwsa-rom-v1`.
- **Callouts** mean:

  | Marker | Meaning |
  | :--- | :--- |
  | `> [!NOTE]` | Background or context worth knowing. |
  | `> [!TIP]` | A faster or easier way to do something. |
  | `> [!IMPORTANT]` | Something that affects whether things work. |
  | `> [!WARNING]` | Something that can lose data or break an installation. |

- **Three visual states** are used consistently for features: **Available in v2.3.0**, **Planned / research**, and **Not supported**. Anything not marked as available is not shipped.

---

## Current baseline

| | |
| :--- | :--- |
| **Product version** | v2.3.0 (published 2026-11-29) |
| **Android** | 15 QPR2 (API 35), `x86_64` guest with ARM binary translation in release bundles |
| **Kernel** | Linux 6.6 LTS with [`kernel/openwsa_x86_64.fragment`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/kernel/openwsa_x86_64.fragment) |
| **Host** | C++20 / WinUI 3, Windows 11 x64 only (build 22000 or later) |
| **Release matrix** | 7 packages: Stock, GMS, Magisk, GMS-Magisk, Boot-Tools, Addon-MinimalGMS, Addon-RemoveGMS |
| **UI languages** | 8 plus Follow Windows: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español |
| **License** | Apache-2.0 for original source; see [THIRD_PARTY_LICENSES.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/THIRD_PARTY_LICENSES.md) |

---

## Language policy

- **English is the default and source-of-truth language** for all documentation.
- Translated copies of the main README live at the repository root:
  - [English](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md) · [हिन्दी](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.hi.md) · [简体中文](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.zh-CN.md) · [Español](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.es.md)
- Translations are maintained on a best-effort basis. If a translated page conflicts with the English page, the English page is authoritative.
- The guides under `docs/` are English-only; a proposed translation can live under `docs/i18n/<lang-code>/` once complete and reviewed.
- See the [translation policy](i18n/README.md) for how to add or update a translation.

---

## How these pages are built: HTML and CSS inside Markdown

These guides are plain `.md` files. On GitHub they rely on GitHub's support for **safe HTML inside Markdown** and on fenced **```html** and **```css** blocks that show the component source next to its live result. The same files are published as the documentation website by GitHub Pages using Jekyll and a standard theme — there is no hand-written HTML, CSS, or JavaScript site in this repository. The complete copy-paste library is in [Documentation components](DOCS_COMPONENTS.md); here is a taste of how the hub itself uses it.

**Live HTML — a hub card rendered by GitHub right now:**

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>New here?</h3>
      <p>Start with the plain-language guide, then install.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/START_HERE.html">Start here →</a></p>
    </td>
    <td width="33%" valign="top">
      <h3>Building something?</h3>
      <p>Read the architecture and build the host in minutes.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/ARCHITECTURE.html">Architecture →</a></p>
    </td>
    <td width="33%" valign="top">
      <h3>Writing docs?</h3>
      <p>Copy a component instead of inventing a layout.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/DOCS_COMPONENTS.html">Components →</a></p>
    </td>
  </tr>
</table>

**The HTML source of that card:**

```html
<table>
  <tr>
    <td width="33%" valign="top">
      <h3>New here?</h3>
      <p>Start with the plain-language guide, then install.</p>
      <p><a href="START_HERE.md">Start here →</a></p>
    </td>
    <td width="33%" valign="top">
      <h3>Building something?</h3>
      <p>Read the architecture and build the host in minutes.</p>
      <p><a href="ARCHITECTURE.md">Architecture →</a></p>
    </td>
    <td width="33%" valign="top">
      <h3>Writing docs?</h3>
      <p>Copy a component instead of inventing a layout.</p>
      <p><a href="DOCS_COMPONENTS.md">Components →</a></p>
    </td>
  </tr>
</table>
```

**Optional CSS for the same cards in your own renderer** — GitHub strips `<style>` blocks and the docs website uses only its Jekyll theme, so this is shown as a copyable example. The live GitHub-safe version above was already rendered with no CSS at all:

```css
.ow-hub-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin: 22px 0;
}

.ow-hub-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--grad-card);
  transition: transform var(--t-base), border-color var(--t-base);
}

.ow-hub-card:hover {
  transform: translateY(-3px);
  border-color: var(--border-strong);
}

.ow-hub-card h3 {
  margin: 0;
  color: var(--text-strong);
  font-size: 1rem;
}

.ow-hub-card p {
  margin: 0;
  color: var(--muted);
  font-size: 0.88rem;
  line-height: 1.6;
}

.ow-hub-card a {
  margin-top: auto;
  color: var(--accent-bright);
  font-weight: 600;
  text-decoration: none;
}
```

> [!NOTE]
> **What survives on GitHub:** `<table>`, `<tr>`, `<td>`, `width`, `valign`, headings, paragraphs, and links — the card renders with no CSS at all. **What is stripped:** `<style>`, `<script>`, and every `style="…"` attribute. The full table of what renders where is in [DOCS_COMPONENTS.md § The 60-second rules](DOCS_COMPONENTS.md#the-60-second-rules).

---

## Markdown-only documentation website

The [`docs/`](index.md) folder is published as a Markdown-only website by GitHub Pages:

- **[Open the documentation home](index.md)** — hero, feature breakdown, architecture at a glance, roadmap status, compatibility limits, and links to every guide.
- **One source, two outputs:** GitHub renders the `.md` files in the repository; GitHub Pages renders the same files with Jekyll and the standard `jekyll-theme-cayman` theme. There are no hand-written website `.html`, `.css`, or `.js` files — only Markdown, SVG/PNG assets, and [`_config.yml`](_config.yml).
- Jekyll renders every Markdown page, converts relative `.md` links to `.html`, extracts titles from the first heading, and generates the sitemap. Links to repository-root files use full GitHub URLs so they resolve on both outputs.
- All site asset paths are relative, so the site works from the project subpath `/Open-WSA-Next/`. The theme and assets make no third-party font, CSS, or JavaScript requests.
- Publishing settings: **Settings → Pages → Source: Deploy from a branch → `main` → `/docs`**.
- Online at [open-source-wsa.github.io/Open-WSA-Next](https://open-source-wsa.github.io/Open-WSA-Next/).

For the documentation architecture itself — required sections, diagram rules, feature status labels, and the developer documentation contract — start with [PTPDA](PTPDA.md).

---

## Keeping the docs honest

Documentation changes are reviewed like code. A page is expected to be **accurate** (facts verified against the source), **honest** (planned features are labelled as planned), and **checkable** (every relative link and anchor resolves). Every project Markdown file follows [PTPDA](PTPDA.md). When you change behaviour, update the page in the same pull request. The [PTPDA reviewer checklist](PTPDA.md#reviewer-checklist) and the [component contributor checklist](DOCS_COMPONENTS.md#contributor-checklist) list the checks every documentation change should pass.

For example, the seven-package release matrix described throughout these guides is defined at the top of the release builder, [`scripts/build_release_matrix.py`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/scripts/build_release_matrix.py):

```python
"""
OpenWsa v2.3.0 Final Release Matrix Builder (Signed + Multi-Language + GitHub)
Repository: https://github.com/Open-Source-WSA/Open-WSA-Next (Apache-2.0)

Builds:
  1. OpenWSA-v2.3.0-Stock-x64.zip            (No-GMS + Stock Boot)
  2. OpenWSA-v2.3.0-GMS-x64.zip              (Minimal GMS + Stock Boot)
  3. OpenWSA-v2.3.0-Magisk-x64.zip           (No-GMS + Magisk v31.1 Boot)
  4. OpenWSA-v2.3.0-GMS-Magisk-x64.zip       (Minimal GMS + Magisk v31.1 Boot)
  5. OpenWSA-v2.3.0-Boot-Tools-x64.zip       (Standalone stock_boot.img + magisk_patched_boot.img + VHDX + kernel)
  6. OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip (Recovery-flashable Minimal GMS addon)
  7. OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip  (Recovery-flashable No-GMS restore addon)
  + SHA256SUMS.txt + RELEASE_MANIFEST.md
"""
```

*The builder's banner keeps the historical `OpenWsa v2.3.0` spelling from the script; the product name in this documentation is **Open WSA Next**.*

- Found something wrong? [Open an issue](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) or send a pull request.
- Found a security problem? Report it privately, per [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md).
- Want to translate? Read the [translation policy](i18n/README.md).
