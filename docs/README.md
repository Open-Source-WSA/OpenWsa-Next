# OpenWsa Next documentation

Welcome to the official documentation for **OpenWsa Next** — an independent, open-source **Android 15 QPR2 (API 35)** subsystem for **Windows 11 x64** that runs Android apps in normal, resizable desktop windows.

<img src="assets/docs-hero.svg" alt="OpenWsa Next — Android apps, native Windows windows" width="100%" />

This page is the map. Pick the path that matches who you are, and you will never have to guess which guide to read next.

## Pick your path

### I'm a user — I just want Android apps on my PC

| Step | Read | Why |
| :---: | :--- | :--- |
| 1 | [Start here](START_HERE.md) | What OpenWsa Next is, whether your PC supports it, and which download to choose — in plain language. |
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
| [Source inventory](../SOURCE_INVENTORY.md) | Modules, file counts, lines of code, build targets, and which source directory produces which binary. |
| [Contributing](../CONTRIBUTING.md) | Repository tour, coding rules, how to add a UI language, pull request expectations, and licensing. |
| [Security policy](../SECURITY.md) | Code-signing details, how to verify downloads, how to report a vulnerability privately, and the security model. |

### I want to contribute or translate

| Read | What you will learn |
| :--- | :--- |
| [Contributing](../CONTRIBUTING.md) | Ways to help — including non-code contributions — and the pull request workflow. |
| [Code of conduct](../CODE_OF_CONDUCT.md) | The community standards every contributor agrees to. |
| [Translation policy](i18n/README.md) | How documentation translations work, which languages exist, and how to add or update one. |
| [Changelog](../CHANGELOG.md) · [Release notes v2.3.0](../RELEASE_NOTES_v2.3.0.md) | What changed in the current baseline. |

## Visual guides

Five animated diagrams explain the project faster than prose can. They work in light and dark themes and do not need any external files.

| Diagram | What it shows | Best for |
| :--- | :--- | :--- |
| [System architecture](assets/architecture.svg) | Every host binary, the Android guest components, the VM boundary, and the live channel for each flow: display, input, audio, shared folder, networking, ADB, fastbootd, SystemUI bridge, Bluetooth, Wi-Fi, and boot. | Everyone; essential for developers |
| [Boot sequence](assets/boot-flow.svg) | The eight stages from launching OpenWsa Next to the first app window, with the files involved at each stage. | Developers, tinkerers, support |
| [Display pipeline and live resize](assets/display-pipeline.svg) | How a frame travels from an Android app to a Windows window, why resizing never restarts the app, and the ANGLE and multi-GPU fallbacks. | Anyone troubleshooting graphics |
| [Flashing and recovery flow](assets/recovery-flow.svg) | Package choice, SHA-256 verification, the rollback snapshot, image preparation, partition writes, boot verification, and the rollback loop. | ROM builders, power users |
| [Hero banner](assets/docs-hero.svg) | Product overview at a glance. | Landing pages |

## Interactive documentation portal

The [`docs/`](index.html) folder is also a standalone static site you can open locally or publish with GitHub Pages:

- **[Open the portal](index.html)** — hero, feature cards, animated architecture preview, package chooser, quick start, positioning comparison, and a filterable guide index.
- It uses no frameworks, no build step, and no external network requests. All asset paths are relative, so it works from a project subpath such as `/OpenWsa-Next/`.
- To publish: **Settings → Pages → Source: Deploy from a branch → `main` → `/docs`**.

## Language policy

- **English is the default and source-of-truth language** for all documentation.
- Translated copies of the main README live at the repository root:
  - [English](../README.md) · [हिन्दी](../README.hi.md) · [简体中文](../README.zh-CN.md) · [Español](../README.es.md)
- Translations are maintained on a best-effort basis. If a translated page conflicts with the English page, the English page is authoritative.
- See the [translation policy](i18n/README.md) for how to add or update a translation.

## Documentation conventions

- **Commands** are shown for **Windows PowerShell** unless stated otherwise.
- **`.\`** in a command means "from the extracted OpenWsa Next release folder" (the folder that contains `OpenWsaSettings.exe`, `WsaClient.exe`, `OpenWsaRecovery.exe`, and the VHDX disks).
- **`OpenWsa*`** names refer to files in that release folder. Adjust the path if you extracted somewhere else.
- **Paths such as `src/Service/HcsVmHost.cpp`** are relative to the repository root.
- **Callouts** mean:
  - `[!NOTE]` — background or context worth knowing.
  - `[!TIP]` — a faster or easier way to do something.
  - `[!IMPORTANT]` — something that affects whether things work.
  - `[!WARNING]` — something that can lose data or break an installation.

## Current baseline

- **Product version:** v2.3.0
- **Android:** 15 QPR2 (API 35), `x86_64` guest with ARM binary translation in release bundles
- **Kernel:** Linux 6.6 LTS with [`kernel/openwsa_x86_64.fragment`](../kernel/openwsa_x86_64.fragment)
- **Host:** C++20 / WinUI 3, Windows 11 x64 only
- **License:** Apache-2.0 for original source; see [THIRD_PARTY_LICENSES.md](../THIRD_PARTY_LICENSES.md)
