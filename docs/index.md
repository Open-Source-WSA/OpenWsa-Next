# Open WSA Next documentation

<p align="center">
  <img src="assets/logo-animated.svg" width="132" height="132" alt="Animated Open WSA Next logo" />
</p>

<img src="assets/docs-hero.svg" alt="Open WSA Next — Android apps in native, resizable Windows desktop windows" width="100%" />

**Open WSA Next** is an independent, open-source **Android 15 QPR2 (API 35)** subsystem for **Windows 11 x64** (build 22000 or later). It runs Android apps in normal, resizable Windows desktop windows, with its own virtual bootloader, recovery, fastbootd, and rollback snapshots. It is maintained by **ITS Engineer** and licensed under **Apache-2.0**.

<p align="center">
  <sub>Android 15 QPR2 (API 35) · Linux 6.6 LTS · Windows 11 x64 · C++20 / WinUI 3 · Apache-2.0</sub>
</p>

**This website is generated directly from Markdown.** Every page is a `.md` file in [`docs/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/docs), rendered by GitHub Pages with a standard Jekyll theme. All project Markdown follows the [Premium Technical Product Documentation Architecture (PTPDA)](PTPDA.md): a hero and orientation block, clear sections, architecture diagrams, feature breakdowns, and developer-focused references.

> [!IMPORTANT]
> **Release status:** v2.3.0 packages are described in the [v2.3.0 release notes](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md) and [Changelog](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CHANGELOG.md), but the archives have not yet been uploaded to the new repository's [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page.

---

## Start here

| If you are… | Start with | Then read |
| :--- | :--- | :--- |
| **A new user** | [Start here](START_HERE.md) — what the product is and what you need | [Installation](INSTALLATION.md) → [FAQ](FAQ.md) |
| **Troubleshooting** | [FAQ and troubleshooting](FAQ.md) | [GPU and display](GPU_AND_DISPLAY.md) → [Logs to collect](INSTALLATION.md#logs-to-collect-before-reporting) |
| **A power user or ROM builder** | [Flashing and recovery](FLASHING_AND_RECOVERY.md) | [Custom ROM guide](CUSTOM_ROM_GUIDE.md) → [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md) |
| **A developer** | [Architecture](ARCHITECTURE.md) — the host/guest contract | [Building from source](BUILDING.md) → [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **A documentation writer** | [PTPDA](PTPDA.md) — the documentation architecture | [Documentation components](DOCS_COMPONENTS.md) → [Translations](i18n/README.md) |
| **A translator** | [Documentation translations](i18n/README.md) | [Contributing](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) |

The complete guide map, reading paths for every audience, and the full index of repository documents live in the [Documentation hub](README.md).

---

## Current baseline

| | |
| :--- | :--- |
| **Product version** | v2.3.0 (published 2026-11-29) |
| **Android** | 15 QPR2 (API 35), `x86_64` guest with ARM binary translation in release bundles |
| **Kernel** | Linux 6.6 LTS |
| **Host** | C++20 / WinUI 3 on Windows 11 x64 only (build 22000 or later) |
| **Release matrix** | 7 packages: Stock, GMS, Magisk, GMS-Magisk, Boot-Tools, Addon-MinimalGMS, Addon-RemoveGMS |
| **UI languages** | 8 plus Follow Windows: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español |
| **License** | Apache-2.0 for original source; see [Third-party licenses](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/THIRD_PARTY_LICENSES.md) |

---

## Feature breakdown

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Native Windows windows</h3>
      <p>Each Android app runs in a resizable Windows window with a title bar, taskbar entry, and normal Alt+Tab behavior.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/ARCHITECTURE.html">How the host and guest fit together →</a></p>
    </td>
    <td width="50%" valign="top">
      <h3>Zero-rebuild live resize</h3>
      <p>The virtual display is created once at the monitor's maximum size. Resizing clips and reflows the app in place.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/GPU_AND_DISPLAY.html">Display pipeline →</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Graphics with fallbacks</h3>
      <p>Guest Vulkan and ANGLE feed a Direct3D 11 presenter that shares textures through WDDM NT handles, with multi-GPU selection and an ANGLE fallback.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/GPU_COMPATIBILITY_PLAN.html">GPU compatibility →</a></p>
    </td>
    <td width="50%" valign="top">
      <h3>Recovery built in</h3>
      <p>A virtual bootloader, AOSP Recovery, fastbootd, a boot menu, and rollback snapshots ship with the product.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/FLASHING_AND_RECOVERY.html">Flashing and recovery →</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Private by default</h3>
      <p>Windows Filtering Platform (WFP) isolation blocks host and LAN access by default. Local network access is an explicit switch.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/NETWORKING_AND_BRIDGES.html">Networking and bridges →</a></p>
    </td>
    <td width="50%" valign="top">
      <h3>Custom ROM packages</h3>
      <p>The openwsa-rom-v1 format packages boot images, kernel modules, and properties for a repeatable install and rollback path.</p>
      <p><a href="https://open-source-wsa.github.io/Open-WSA-Next/CUSTOM_ROM_GUIDE.html">Custom ROM guide →</a></p>
    </td>
  </tr>
</table>

---

## Architecture at a glance

<img src="assets/architecture.svg" alt="Open WSA Next architecture: host binaries, the Windows VM boundary, live channels, and the Android 15 guest" width="100%" />

The host side has five cooperating processes: `OpenWsaSettings.exe` and the desktop widget, `WsaClient.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaService.exe`, and `OpenWsaRecovery.exe`. They talk to the Android guest over HCS sockets, shared memory, vsock, and loopback ports. Read the full contract, boot sequence, storage layout, and security model in [Architecture](ARCHITECTURE.md).

| Diagram | What it explains |
| :--- | :--- |
| [Host processes and channels](assets/doc-host-processes.svg) | Every host binary, the ports it owns, and the guest endpoints it reaches |
| [Boot sequence](assets/boot-flow.svg) | The eight stages from launching the app to the first Android window |
| [Display pipeline](assets/display-pipeline.svg) | How a frame travels from an Android app to a Windows window |
| [Recovery and rollback](assets/recovery-flow.svg) | Verification, image preparation, partition writes, and rollback |
| [Repository map](assets/doc-repo-map.svg) | Where each source, build, release, and documentation folder lives |

---

## What is shipped, what is planned, and what is research

| Status | Item | Details |
| :--- | :--- | :--- |
| **Available in v2.3.0** | Zero-rebuild live resize | The display is sized once at the monitor maximum; resizing never restarts the app. |
| **Available in v2.3.0** | Multi-GPU selection | Choose the adapter used for rendering in Settings; see [GPU and display](GPU_AND_DISPLAY.md). |
| **Available in v2.3.0** | 8-language UI and Follow Windows | English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español. |
| **Available in v2.3.0** | 7-package release matrix | Stock, GMS, Magisk, GMS-Magisk, Boot-Tools, and two Recovery add-ons, signed with `CN=OpenWsa`. |
| **Available in v2.3.0** | Built-in recovery stack | Virtual bootloader, AOSP Recovery, fastbootd, boot menu, and rollback snapshots. |
| **Planned / in progress** | LineageOS Android 17 and 18 port | Planned against the OpenWsa virtual-hardware contract with GitHub Actions builds; no release date. |
| **Planned / in progress** | AMD Radeon and Intel Arc improvements | Mixed-DPI and multi-monitor polish tracked in [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md). |
| **Planned / in progress** | Bluetooth and Wi-Fi guest bridge, Stage 1F | Host-side bridges exist; guest-side integration is [still planned](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md). |
| **Planned / in progress** | Camera, gamepad, and key mapping | No release date. |
| **Planned / in progress** | Automated CI and reproducible builds | No release date. |
| **Research only** | Windows on ARM64 host | Evaluated only; there is no ARM64 host build or release. |
| **Research only** | Attestation inside the VM | Play Integrity and hardware-backed attestation are limited by virtualization; not promised. |

The full roadmap, package table, and compatibility notes are in the [project README](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md#roadmap).

---

## Compatibility and honest limits

- **Host:** Windows 11 x64 (build 22000 or later) with virtualization enabled. Windows 10, 32-bit Windows, and ARM64 Windows hosts are **not supported**.
- **VM limits:** Play Integrity or hardware-backed attestation, Widevine L1, and some anti-cheat systems may reject or degrade inside a virtual machine.
- **Release availability:** v2.3.0 archives are still being prepared for this repository's Releases page; package names and sizes are documented in the [release notes](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md).
- **What is not supported:** Any feature not marked **Available in v2.3.0** is not shipped. Items marked planned, in progress, or research are not commitments or dates.

---

## Repository and community

- **Repository:** [Open-Source-WSA/Open-WSA-Next](https://github.com/Open-Source-WSA/Open-WSA-Next)
- **Project README:** [English](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md) · [हिन्दी](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.hi.md) · [简体中文](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.zh-CN.md) · [Español](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.es.md)
- **Contributing:** [CONTRIBUTING.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) · [Code of conduct](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CODE_OF_CONDUCT.md)
- **Security:** [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md) — report vulnerabilities privately through GitHub Security Advisories
- **Issues and ideas:** [Open an issue](https://github.com/Open-Source-WSA/Open-WSA-Next/issues)
- **Maintainer:** ITS Engineer
- **Legal:** [Apache-2.0](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/LICENSE) · [NOTICE](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/NOTICE) · [Third-party licenses](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/THIRD_PARTY_LICENSES.md)
