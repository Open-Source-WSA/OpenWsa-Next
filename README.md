<div align="center">

<img src="docs/assets/openwsa-logo.png" width="128" height="128" alt="OpenWsa Next logo" />

# OpenWsa Next

**Open-source Android 15 subsystem for Windows 11**  
A community-maintained continuation of the OpenWsa project.

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Android](https://img.shields.io/badge/Android-15%20QPR2%20(API%2035)-3DDC84.svg)](#)
[![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)](#)
[![Platform](https://img.shields.io/badge/Windows-11%20x64%20(WinUI%203)-0078D4.svg)](#)
[![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Auto-8A2BE2.svg)](#)
[![Status](https://img.shields.io/badge/Status-Active-2ea44f.svg)](https://github.com/Open-Source-WSA/OpenWsa-Next/pulls)

**Languages:** **English** · [हिन्दी](README.hi.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md)

</div>

---

## Overview

**OpenWsa Next** lets you run Android apps on a Windows 11 PC in normal, resizable desktop windows, next to your Windows apps.

Under the hood, it is an independent, open-source **Android 15 QPR2 (API 35)** subsystem for **Windows 11 x64**. It runs Android in a lightweight Hyper-V-based virtual machine and presents Android applications as native Windows desktop windows.

**New here?** Read the [plain-language guide](docs/START_HERE.md) — it explains what OpenWsa Next is, which download to choose, everyday tasks, safety, and common terms without assuming you are a developer.

The project combines:

- A from-scratch **C++20 / WinUI 3** host stack
- Direct **Hyper-V HCS** VM management
- A **Linux 6.6 LTS** guest kernel
- Zero-copy, multi-GPU rendering through Direct3D 11, ANGLE, and Vulkan
- A built-in bootloader, recovery, and `fastbootd`
- Deep Windows 11 integration for input, audio, displays, storage, notifications, biometrics, and the clipboard

OpenWsa Next is developed and maintained by **[ITS Engineer](https://github.com/itsengineer)** under the **[Open-Source-WSA](https://github.com/Open-Source-WSA)** organization.

## Key features

- **Smooth live window resizing** — per-app displays are created at the monitor ceiling and clipped with DirectComposition, so resizing does not hot-plug displays or restart the Android activity. Android Freeform reflows live while resizing.
- **Multi-GPU selection** — choose High Performance (dGPU), Power Saving (iGPU), or a specific GPU. Rendering uses a WDDM 2.0+ NT-handle zero-copy path between D3D11, ANGLE, and Vulkan.
- **Flexible VM lifecycle** — *As needed* (auto-shutdown when idle), *Partially running* (HCS pause with instant resume), and *Continuous*.
- **Multi-language UI** — eight languages (English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español) plus **Follow Windows**, with Android locale sync on first boot.
- **Built-in bootloader, AOSP recovery, and `fastbootd`** — flash `boot.img`, recover a backup, or install Recovery-flashable add-ons through the GUI, `fastboot`, or ADB sideload.
- **Windows integration**
  - Desktop Widget, App Box, and floating edge launcher with APK drag-to-install
  - VirtioFS shared folder (`/sdcard/Windows` ↔ Windows user folder)
  - Windows Hello biometric bridge (fingerprint, face, PIN)
  - System Media Transport Controls (SMTC), taskbar volume sync, airplane-mode sync, Material You accent and theme sync
  - Live privacy indicators and a native Windows TSF input method (`OpenWsaImeService`)
  - Strict Windows Filtering Platform (WFP) network isolation by default, with opt-in LAN access
- **Built-in OTA/ROM tooling** — dynamic VHDX conversion, boot image inspection/creation, and `openwsa-rom-v1` custom ROM packaging.

## Release packages

The current baseline is **v2.3.0**. Packages are published on the repository's [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) page.

| Package | Description |
| :--- | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | No GMS, stock boot image — cleanest AOSP-style setup |
| `OpenWSA-v2.3.0-GMS-x64.zip` | Minimal GMS (Play Store, Play Services, GSF) with stock boot image |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | No GMS, pre-patched Magisk v31.1 boot image; Magisk Manager is installed on first boot |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | Minimal GMS plus pre-patched Magisk v31.1 |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | Standalone `stock_boot.img`, `magisk_v31.1_patched_boot.img`, VHDX files, and Linux 6.6 kernel |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | Recovery-flashable add-on that installs Minimal GMS on a stock install |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | Recovery-flashable add-on that restores a no-GMS setup |

Verify every download against the matching `SHA256SUMS.txt`.

## System requirements

| Component | Minimum | Recommended |
| :--- | :--- | :--- |
| **OS** | Windows 11 x64, build 22000 (22H2) or later | Windows 11 23H2, 24H2, or 26H2 x64 |
| **CPU** | 64-bit x86_64 with Intel VT-x or AMD-V | 4+ cores / 8+ threads with hardware virtualization |
| **Virtualization** | Virtual Machine Platform / Hyper-V enabled | Virtual Machine Platform and Hyper-V enabled in firmware and Windows |
| **RAM** | 8 GB (allocate 2–4 GB to OpenWsa Next) | 16 GB or more (4–6 GB allocation) |
| **GPU** | Direct3D 11 / WDDM 2.0+ GPU | Dedicated NVIDIA/AMD GPU or modern Intel integrated GPU with current drivers |
| **Storage** | 6 GB free (SSD strongly recommended) | 15 GB or more on an NVMe or SATA SSD |

> **Platform support:** the host currently runs on **Windows 11 x64 only**. ARM64 Windows hosts, 32-bit Windows hosts, and Windows 10 are not supported by the current host stack.

## Quick start

1. Download the package you want from [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) and verify its SHA-256 checksum.
2. Extract the archive to a **permanent folder** (for example `D:\OpenWSA`). Do not move or rename it after installation.
3. Run **`Run-Install.cmd`** and accept the administrator prompt. The installer trusts the bundled signing certificate, enables sideloading, registers the package, seeds the writable VHDX files, and launches OpenWsa Next and Android Settings for first-run setup.
4. Follow the [Installation guide](docs/INSTALLATION.md) for first-run tips, updates, and clean uninstall.

> **Magisk builds:** do not re-lock the bootloader while a Magisk-patched boot image is installed. Zygisk is disabled by default; enable it in Magisk → Settings → Zygisk and restart the subsystem.

## Compatibility notes

- **x64 host only** — ARM apps (`arm64-v8a` and `armeabi-v7a`) run through binary translation in release bundles. Apps with strict anti-emulator, anti-cheat, or ARM-kernel checks may not work.
- **GPU coverage** — multi-GPU zero-copy rendering is verified on Intel UHD + NVIDIA GeForce hardware. AMD Radeon, Intel Arc, and older WDDM drivers are less tested; if Vulkan rendering causes glitches, set **Advanced → Bridging & sharing → Vulkan driver → None** to switch to OpenGL ES, then report the issue with logs.
- **RAM and WSL2** — on 8–12 GB machines, avoid running heavy WSL2 workloads while Android is running; both share Hyper-V memory.
- **Play Integrity and DRM** — Minimal GMS provides Play Store and Play Services, but hardware-backed Play Integrity and Widevine L1 are not guaranteed in a VM.
- **Code signing** — host binaries are signed with a project certificate and timestamped. Windows SmartScreen may warn on first download; the installer trusts the bundled certificate.
- **Fixed install path** — moving the extracted folder after installation can break package registration and shortcuts. Re-run `Run-Install.cmd` from the new location if you move it.

## Documentation

| Document | Contents |
| :--- | :--- |
| [Start here](docs/START_HERE.md) | Plain-language guide: what it is, which download to choose, daily tasks, safety, glossary |
| [Documentation index](docs/README.md) | Full guide map and language policy |
| [Installation](docs/INSTALLATION.md) | Requirements, setup, updates, and uninstall |
| [Architecture](docs/ARCHITECTURE.md) | Host and guest components, VM stack, and data flow |
| [Building from source](docs/BUILDING.md) | Host, guest, kernel, signing, and release builds |
| [Flashing and recovery](docs/FLASHING_AND_RECOVERY.md) | Bootloader, recovery, `fastbootd`, and rollback |
| [Custom ROM guide](docs/CUSTOM_ROM_GUIDE.md) | `openwsa-rom-v1` package format and tooling |
| [GPU and display](docs/GPU_AND_DISPLAY.md) | Rendering pipeline, multi-GPU, and troubleshooting |
| [Networking and bridges](docs/NETWORKING_AND_BRIDGES.md) | WFP isolation, shared folders, Bluetooth and Wi-Fi bridges |
| [FAQ and troubleshooting](docs/FAQ.md) | Common issues and fixes |

## Roadmap

- Port **LineageOS** (Android 17 and 18) to the OpenWsa virtual-hardware contract and publish builds through GitHub Actions.
- Improve AMD Radeon and Intel Arc compatibility, and test multi-monitor mixed-DPI setups.
- Expand Bluetooth, camera, gamepad, and key-mapping support.
- Add automated CI and release builds.
- Evaluate **ARM64 Windows** host support in a future major release.

## Contributing and security

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request, and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). For security issues, use the private reporting process in [SECURITY.md](SECURITY.md).

## Maintainer

**ITS Engineer** ([@itsengineer](https://github.com/itsengineer))  
Organization: [Open-Source-WSA](https://github.com/Open-Source-WSA)

## Disclaimer and license

OpenWsa Next is an independent open-source project and is **not affiliated with, endorsed by, or sponsored by Microsoft Corporation, Google LLC, or Intel Corporation**. Windows, Android, Google Play, Linux, Intel, Magisk, and other marks belong to their respective owners.

Original source code in this repository is licensed under the **Apache License 2.0** (see [LICENSE](LICENSE)). Third-party components, including the Linux 6.6 LTS kernel (GPL-2.0-only), Magisk (GPL-3.0-only, in Magisk release bundles), and optional proprietary binaries in release archives, remain governed by their own licenses. See [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) and [NOTICE](NOTICE).
