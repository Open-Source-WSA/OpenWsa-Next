---
title: Open WSA Next
description: "Open WSA Next is an open-source Android 15 QPR2 subsystem that runs Android apps in native Windows 11 x64 desktop windows. Install, FAQ, architecture."
permalink: /
---

# Open WSA Next documentation

<img src="assets/docs-hero.svg" alt="Open WSA Next hero banner: the current animated logo on the left, and the title Open WSA Next typed out beside the tagline Android apps, native Windows windows." width="100%" />

**Welcome to the official documentation for Open WSA Next** — an independent, open-source **Android 15 QPR2 (API 35)** subsystem for **Windows 11 x64** (build 22000 or later) that runs Android apps in normal, resizable desktop windows. It is a community-built alternative to Microsoft's discontinued Windows Subsystem for Android (WSA), maintained by **ITS Engineer** and licensed under **Apache-2.0**.

<p align="center">
  <sub>Android 15 QPR2 (API 35) · Linux 6.6 LTS · Windows 11 x64 · C++20 / WinUI 3 · Apache-2.0</sub>
</p>

This page is the documentation home **and** the map. Pick the path that matches who you are, and you will never have to guess which guide to read next. Every project Markdown file follows the **Premium Technical Product Documentation Architecture (PTPDA)** — see [PTPDA](PTPDA.md) for the standard and the reviewer checklist.

**This website is generated directly from Markdown.** GitHub Pages renders these `.md` files with Jekyll and a standard theme; there is no hand-written site HTML, CSS, or JavaScript. The same files render in the GitHub repository.

> [!IMPORTANT]
> **Release status:** the v2.3.0 packages are described in the [v2.3.0 release notes](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md) and [Changelog](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CHANGELOG.md), but the archives have not yet been uploaded to the new repository's [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page.

> [!TIP]
> **In this guide:** (1) quick answers, (2) a quick start table, (3) the feature breakdown, (4) the architecture at a glance, (5) reading paths for your role, (6) the complete index of every guide, (7) the honest status roadmap, (8) compatibility limits, (9) visual guides and brand assets, (10) conventions and baseline, and (11) how the Markdown-only website is built.

## Quick answers

### What is Open WSA Next?

Open WSA Next is an open-source **Windows Subsystem for Android (WSA) alternative**: it runs Android apps on a Windows 11 x64 PC (build 22000 or later) in native, resizable Windows desktop windows. A lightweight **Hyper-V virtual machine** runs **Android 15 QPR2 (API 35)** on a **Linux 6.6 LTS** kernel, while an open **C++20 / WinUI 3** host stack owns the windows, graphics, audio, devices, networking policy, bootloader, recovery, and VM lifecycle. It is maintained by **ITS Engineer** in the **Open-Source-WSA** organization and licensed under **Apache-2.0**.

### Is Open WSA Next a replacement for Microsoft's Windows Subsystem for Android (WSA)?

Open WSA Next is an independent, open-source replacement for Microsoft's discontinued Windows Subsystem for Android (WSA). Microsoft ended support for its official WSA in March 2025, and its host was closed source. Open WSA Next does not ship Microsoft's host, targets Android 15 QPR2 instead of Android 13, and adds a built-in bootloader, AOSP Recovery, `fastbootd`, and custom ROM support. It is not a fork of Microsoft's WSA and is not affiliated with Microsoft.

### Does Open WSA Next work on Windows 10, ARM64, or 32-bit Windows?

No. Open WSA Next supports **Windows 11 x64 (build 22000 or later)** with virtualization enabled only. Windows 10, 32-bit Windows, and ARM64 Windows hosts are not supported. ARM64 Windows host support is a research item with no release date; ARM Android apps do run on an x64 host through binary translation in release bundles.

### How do I install and run Android apps on Windows 11 with Open WSA Next?

Open WSA Next installs from a signed package: extract it, run `Run-Install.cmd`, and wait one to three minutes for the first boot. The v2.3.0 archives are not yet uploaded to this repository's [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page; the package list and sizes are in the [v2.3.0 release notes](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md). After first boot, Android apps open in their own Windows windows, and APKs install by double-click, by dragging onto an OpenWsa window, or from OpenWsa Settings. The GMS and GMS-Magisk packages include the Play Store; Stock and Magisk packages do not. See the [Installation guide](INSTALLATION.md).

### Is Open WSA Next free and open source?

Yes. Open WSA Next is free and open source: original source code is licensed under **Apache-2.0**, and third-party components keep their own licenses. The Windows host, Android integration code, bootloader, recovery environment, and release tooling are developed in public in the [Open-Source-WSA/Open-WSA-Next](https://github.com/Open-Source-WSA/Open-WSA-Next) repository.

### What are the known limitations?

- **Host:** Windows 11 x64 (build 22000 or later) only; no Windows 10, 32-bit Windows, or ARM64 Windows host support.
- **Virtual machine limits:** hardware-backed Play Integrity attestation, Widevine L1, and some anti-cheat systems may be rejected or degraded inside a VM.
- **GPU coverage:** multi-GPU zero-copy rendering is verified on Intel UHD + NVIDIA GeForce hardware; AMD Radeon, Intel Arc, and older WDDM drivers are less tested, and an OpenGL ES (ANGLE) fallback is available.
- **Memory:** on 8–12 GB machines, heavy WSL2 workloads compete with Android for Hyper-V memory.
- **Release status:** v2.3.0 archives are not yet uploaded to this repository's Releases page; planned and research items have no release dates.

### How does Open WSA Next compare with other ways to run Android apps on Windows?

| Option | What it is | How Open WSA Next differs |
| :--- | :--- | :--- |
| **Microsoft Windows Subsystem for Android (WSA)** | Microsoft's official Android subsystem for Windows 11 with the Amazon Appstore; support ended in March 2025. Closed-source host, Android 13 baseline. | Independent and open source (Apache-2.0), Android 15 QPR2 baseline, open C++20 / WinUI 3 host, built-in bootloader, recovery, `fastbootd`, and custom ROM support. |
| **Community WSA repacks (WSABuilds, MagiskOnWSA, and similar)** | Repackaged Microsoft WSA images with Google services and/or root added. | Does not ship Microsoft's closed-source host; newer Android baseline; built-in OTA/ROM tooling and multi-GPU rendering. |
| **Consumer Android emulators (BlueStacks, LDPlayer, Google Play Games on PC, and similar)** | Usually closed-source products focused on games and app compatibility. | Open source and focused on making Android apps feel like Windows apps. Emulators are still the better choice for some games and anti-cheat titles. |
| **Linux Android runtimes (Waydroid, Anbox, and similar)** | Run Android under Linux and usually need a Linux desktop environment. | Windows-native: Hyper-V, WinUI 3, Windows graphics drivers, and Windows desktop integration without a Linux desktop. |

Open WSA Next is an independent project and is not affiliated with, endorsed by, or sponsored by Microsoft Corporation, Google LLC, Intel Corporation, or Amazon.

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

---

## Feature breakdown

<p><strong>Status:</strong> everything below is <strong>Available in v2.3.0</strong>. For planned and research work, see <a href="#what-is-shipped-what-is-planned-and-what-is-research">What is shipped, what is planned, and what is research</a>.</p>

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

```mermaid
flowchart LR
    subgraph HOST["Windows 11 x64 host"]
        SET["OpenWsaSettings.exe<br/>settings · widget · installer"]
        CLIENT["WsaClient.exe<br/>windows · input · audio"]
        DEVICE["OpenWsaDeviceHost.exe<br/>virtual displays · gfxstream"]
        SERVICE["OpenWsaService.exe<br/>HCS VM · VHDX · WFP/HCN"]
        RECOVERY["OpenWsaRecovery.exe<br/>bootloader · recovery · fastbootd"]
    end
    subgraph GUEST["Hyper-V VM · Android 15 QPR2 (API 35) · Linux 6.6 LTS"]
        FRAMEWORK["system_server · Zygote · OpenWsaSystemUI"]
        DISPLAY["SurfaceFlinger · hwcomposer.windows.so"]
        SHARED["VirtioFS · vsock · 9p"]
    end
    SET -->|"named pipe"| DEVICE
    CLIENT -->|"named pipe"| DEVICE
    CLIENT -->|"HvSocket proxy"| SERVICE
    SERVICE -->|"boots and stops"| GUEST
    DEVICE -->|"virtio-gpu + gfxstream"| DISPLAY
    CLIENT -->|"TCP 58532 · vsock 22510 / 22511"| FRAMEWORK
    SERVICE -->|"VirtioFS · HvSocket"| SHARED
```

*Text alternative: the five Windows host processes drive a Hyper-V VM - `OpenWsaService.exe` boots and isolates the Android 15 guest, `OpenWsaDeviceHost.exe` streams frames through `virtio-gpu` and gfxstream, `WsaClient.exe` owns the desktop windows and the SystemUI, Bluetooth, and Wi-Fi bridges, `OpenWsaSettings.exe` configures and installs, and `OpenWsaRecovery.exe` handles the boot menu, flashing, and rollback.*

The host side has five cooperating processes: `OpenWsaSettings.exe` and the desktop widget, `WsaClient.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaService.exe`, and `OpenWsaRecovery.exe`. They talk to the Android guest over HCS sockets, shared memory, vsock, and loopback ports. Read the full contract, boot sequence, storage layout, and security model in [Architecture](ARCHITECTURE.md).

| Topic | What the Markdown diagram explains | Read it in |
| :--- | :--- | :--- |
| Host processes and channels | Every host binary, the ports it owns, and the guest endpoints it reaches | [Architecture: processes, folders, and roles](ARCHITECTURE.md#processes-folders-and-roles) |
| Boot sequence | The eight stages from launching the app to the first Android window | [Architecture: boot sequence](ARCHITECTURE.md#boot-sequence) |
| Display pipeline | How a frame travels from an Android app to a Windows window | [GPU and display](GPU_AND_DISPLAY.md) |
| Recovery and rollback | Verification, image preparation, partition writes, and rollback | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| Repository map | Where each source, build, release, and documentation folder lives | [Architecture: repository map](ARCHITECTURE.md#repository-map) |
| ROM packages | Manifest validation, packaging, flashing, and rollback for `openwsa-rom-v1` | [Custom ROM guide](CUSTOM_ROM_GUIDE.md) |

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
    COMP --> PTPDA["PTPDA<br/>documentation architecture"]
```

*Solid arrows show the recommended reading order. Every guide is linked in the index below.*

---

## Current baseline

| | |
| :--- | :--- |
| **Product version** | v2.3.0 (published 2026-11-29) |
| **Maintainer** | [ITS Engineer](https://github.com/itsengineer) in the [Open-Source-WSA](https://github.com/Open-Source-WSA) organization |
| **Android** | 15 QPR2 (API 35), `x86_64` guest with ARM binary translation in release bundles |
| **Kernel** | Linux 6.6 LTS with [`kernel/openwsa_x86_64.fragment`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/kernel/openwsa_x86_64.fragment) |
| **Host** | C++20 / WinUI 3, Windows 11 x64 only (build 22000 or later) |
| **Release matrix** | 7 packages: Stock, GMS, Magisk, GMS-Magisk, Boot-Tools, Addon-MinimalGMS, Addon-RemoveGMS |
| **UI languages** | 8 plus Follow Windows: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español |
| **License** | Apache-2.0 for original source; see [THIRD_PARTY_LICENSES.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/THIRD_PARTY_LICENSES.md) |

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
| [PTPDA](PTPDA.md) | The documentation architecture: layers, document templates, diagram rules, feature status labels, and the developer documentation contract. |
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
| [docs/README.md](./) | Everyone | EN | This hub and documentation home: reading paths, index, visuals, baseline, conventions. |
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
| [docs/PTPDA.md](PTPDA.md) | Writers, contributors | EN | Premium Technical Product Documentation Architecture: layers, document-family templates, Markdown diagram rules, feature status language, developer contract, review checklist. |
| [docs/DOCS_COMPONENTS.md](DOCS_COMPONENTS.md) | Writers, contributors | EN | HTML and CSS inside Markdown: live examples, source, optional CSS tokens, accessibility, checklist. |
| [DESIGN.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/DESIGN.md) | Designers, writers, coding agents | EN | Design system: color and type tokens, Markdown diagram rules, SVG illustration parts, asset inventory. |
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

## Visual guides and brand assets

Architecture and flow diagrams on this site are **Markdown-native**: fenced Mermaid blocks written directly in each guide, paired with a text alternative or table. The SVG files in the repository are reserved for the brand mark and the product hero. They are split into reusable parts so every page can share the same artwork without redrawing it, and all of them follow the [design system](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/DESIGN.md).

**Brand mark and typography**

| Asset | What it shows | Best for |
| :--- | :--- | :--- |
| [logo-animated.svg](assets/logo-animated.svg) | **The primary animated Open WSA Next logo**: three glossy panels (emerald, cyan with a smiling face, violet with a chevron), two antennae, and seven floating app icons. In a 12-second loop the cyan face eats the icons one by one, closes its eyes and sleeps briefly, then wakes and releases them back to their places, with ambient float, antenna sway, sheen sweeps, and sparkles. Reduced motion shows a complete static frame. | Docs page headers, organization profile, presentations |
| [brand/logo-mark.svg](assets/brand/logo-mark.svg) | The static logo mark from the branding kit: three rounded panels with six app tiles - no motion. | Icons, slides, static embeds |
| [brand/logo-wordmark.svg](assets/brand/logo-wordmark.svg) | The wordmark card: eyebrow, white-to-cyan title, tagline, baseline line. | Listings, slides, release banners |
| [brand/logo-lockup.svg](assets/brand/logo-lockup.svg) | The horizontal lockup: logo mark and wordmark on one dark card. | Organization profile, social previews |
| [openwsa-logo.png](assets/openwsa-logo.png) | The **static raster fallback** (1024 x 1024) - use it where an SVG cannot be displayed. | App icon, favicon, social preview |

**Hero banner and its parts**

The composed hero is a 1200 x 480 banner assembled from three standalone parts:

| Part | Size | What it contributes |
| :--- | :---: | :--- |
| [hero/hero-backdrop.svg](assets/hero/hero-backdrop.svg) | 1200 x 480 | Dark rounded card: near-black canvas, faint technical grid, cyan, green, teal, and violet glows, hairline frame, vertical divider |
| [hero/hero-logo.svg](assets/hero/hero-logo.svg) | 460 x 460 | The current animated logo (the same 12-second eat-sleep-release loop as `logo-animated.svg`) on the left of the banner |
| [hero/hero-message.svg](assets/hero/hero-message.svg) | 700 x 400 | Cyan bar and eyebrow, the title `Open WSA Next` typed out letter by letter with a tracking cursor that then blinks, tagline, footer line |

<img src="assets/docs-hero.svg" alt="Open WSA Next hero banner on a dark rounded card: the animated logo on the left, and the title Open WSA Next typed out beside the tagline Android apps, native Windows windows." width="100%" />

*The composed [docs-hero.svg](assets/docs-hero.svg), used in the READMEs and at the top of this page - three parts, one banner. The title types itself out in a 12-second loop; with reduced motion the full title and cursor are shown statically.*

*Every other diagram in the documentation is Markdown: see the Mermaid blocks in [Architecture](ARCHITECTURE.md), [GPU and display](GPU_AND_DISPLAY.md), [Flashing and recovery](FLASHING_AND_RECOVERY.md), and the [Custom ROM guide](CUSTOM_ROM_GUIDE.md).*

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
- **Visuals** follow the [design system](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/DESIGN.md): architecture and flow diagrams are Markdown-native Mermaid blocks with text alternatives, and SVG files are brand and hero parts only.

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

The `docs/` folder is published as a Markdown-only website by GitHub Pages:

- **Open the documentation home** — this page: hero, feature breakdown, architecture at a glance, roadmap status, compatibility limits, and links to every guide.
- **One source, two outputs:** GitHub renders the `.md` files in the repository; GitHub Pages renders the same files with Jekyll and the standard `jekyll-theme-slate` theme. There are no hand-written website `.html`, `.css`, or `.js` files — only Markdown, SVG/PNG assets, and `docs/_config.yml`.
- Jekyll renders every Markdown page, reads each page's title and description from Markdown front matter (falling back to the first heading), rewrites relative `.md` links, and generates the sitemap. Links to repository-root files use full GitHub URLs so they resolve on both outputs.
- The Jekyll SEO tag emits a unique title and description, a canonical URL, Open Graph and Twitter card metadata with a 1200 x 630 social preview image, and JSON-LD (`WebSite` for this home page and `WebPage` for each guide).
- **Search and AI discovery:** [llms.txt](llms.txt) gives AI assistants a short, factual overview of Open WSA Next with links to these guides; [robots.txt](robots.txt) welcomes crawlers and points to the [sitemap](https://open-source-wsa.github.io/Open-WSA-Next/sitemap.xml).
- All site asset paths are relative, so the site works from the project subpath `/Open-WSA-Next/`. The README document is published as the site index.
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
