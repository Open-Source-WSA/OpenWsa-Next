<div align="center">

<img src="docs/assets/openwsa-logo.png" width="112" height="112" alt="OpenWsa Next logo" />

# OpenWsa Next

**Android apps, native Windows windows.**

An independent, open-source **Android 15 QPR2 (API 35)** subsystem for **Windows 11 x64** — run Android apps in resizable desktop windows, side by side with your Windows apps.

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Android](https://img.shields.io/badge/Android-15%20QPR2%20(API%2035)-3DDC84.svg)](#)
[![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)](#)
[![Platform](https://img.shields.io/badge/Windows-11%20x64%20(WinUI%203)-0078D4.svg)](#)
[![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Follow%20Windows-8A2BE2.svg)](#)
[![Baseline](https://img.shields.io/badge/Baseline-v2.3.0-22c55e.svg)](RELEASE_NOTES_v2.3.0.md)

**Languages:** **English** · [हिन्दी](README.hi.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md)

<img src="docs/assets/docs-hero.svg" alt="OpenWsa Next — Android apps running in native, resizable Windows desktop windows, built on Android 15 QPR2, Linux 6.6 LTS and a C++20 / WinUI 3 host" width="100%" />

</div>

> [!TIP]
> **New here? Start with the [plain-language guide](docs/START_HERE.md).** It explains what OpenWsa Next is, which download to pick, how to install it, everyday tasks, safety, and every term you might not know — no developer background required.

---

## What is OpenWsa Next?

**OpenWsa Next lets you run Android apps on a Windows 11 PC in normal, resizable desktop windows.**

Each Android app gets its own Windows window with a title bar, a taskbar button, and Alt+Tab support. You can drag it to any size, move it between monitors, copy and paste with your Windows keyboard, and keep working on your Windows desktop at the same time.

Under the hood, a lightweight **Hyper-V virtual machine** runs **Android 15 QPR2** on a **Linux 6.6 LTS** kernel. A from-scratch **C++20 / WinUI 3** host stack owns the windows, graphics, audio, devices, networking policy, and the VM itself, then stitches Android into Windows so it feels like part of your desktop rather than a phone screen inside a window.

> [!NOTE]
> OpenWsa Next is an independent community project. It is **not affiliated with, endorsed by, or sponsored by Microsoft Corporation, Google LLC, or Intel Corporation**. See [License and disclaimer](#license-and-disclaimer).

## Why OpenWsa Next?

| What makes it different | What that means for you |
| :--- | :--- |
| **Real Windows windows, live resizing** | Per-app displays are created at your monitor's maximum size and clipped to the window with DirectComposition. Dragging a window edge makes Android reflow the app in place — no display hot-plug, no activity restart, no black frame. |
| **An open host stack** | The Windows-side binaries, the Android integration code, the bootloader, the recovery environment, and the release tooling are all developed in public under Apache-2.0. No proprietary Microsoft host is required. |
| **Your GPU, your choice** | Pick high performance (discrete), power saving (integrated), or a specific adapter. Rendering takes a zero-copy path over WDDM 2.0+ NT handles between Direct3D 11, ANGLE, and Vulkan, with an OpenGL ES fallback if a driver misbehaves. |
| **Windows-native integration** | Shared folder, clipboard, notifications, system media controls, taskbar volume, Windows Hello biometrics, a native TSF input method, and Material You theming that follows Windows. |
| **Private by default** | Strict Windows Filtering Platform isolation blocks Android from reaching your host or local network unless you explicitly turn on Local network access. Google services and root are opt-in packages. |
| **Recovery and ROM flashing built in** | A virtual bootloader, AOSP recovery, and `fastbootd` are part of the product — flash a boot image, install a recovery add-on, or write a complete custom ROM with automatic rollback snapshots. |
| **Your device, your rules** | Built-in OTA and ROM tooling (`openwsa-rom-v1`), dynamic VHDX conversion, boot-image inspection, and a documented virtual-hardware contract for porting other Android systems. |

## Feature highlights

### A desktop that feels like Windows
- **Every app in its own window** with freeform resizing, snapping, Alt+Tab, and per-window taskbar entries.
- **Zero-rebuild live resize** — the display stays put while the window changes size; Android Freeform reflows continuously.
- **Desktop Widget, App Box, and a floating edge launcher** with drag-and-drop APK installation.
- **Built-in APK installer** — double-click an APK, drag it onto a window, or install from OpenWsa Settings.
- **VirtioFS shared folder** — Android sees your Windows user folder at `/sdcard/Windows`; no disk image is duplicated.
- **Native Windows TSF text input**, IME composition, and hardware keyboard handling.

### Graphics that use your hardware
- **Multi-GPU selection**: High performance, Power saving, or a specific adapter.
- **Direct3D 11 + ANGLE + Vulkan** rendering with **gfxstream** over `virtio-gpu`.
- **Monitor-ceiling swap chain** presented with DirectComposition and `IDCompositionVisual::SetClip` — the core of smooth live resizing.
- **OpenGL ES fallback** through ANGLE when Vulkan is set to **None**.
- **Multi-monitor support**, including mixed-DPI setups (hardware-dependent — reports welcome).

### Windows integration
- **Windows Hello biometric bridge** for fingerprint, face, and PIN prompts.
- **Notifications and System Media Transport Controls (SMTC)**, taskbar volume sync, airplane-mode sync, and Material You accent and theme sync.
- **Live privacy indicators**, clipboard sharing, camera and audio bridging, and host Bluetooth and Wi-Fi bridges on vsock (`22510` and `22511`).
- **Strict WFP network isolation by default** with an opt-in **Local network access** switch.

### Lifecycle and control
- **Three VM lifecycle modes**: *As needed* (shuts down when idle), *Partially running* (HCS pause with instant resume), and *Continuous*.
- **Eight UI languages plus Follow Windows**: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español — with Android locale sync on first boot.
- **OpenWsa Settings** with tabs for Apps, Widgets, System, Advanced, and About, plus global search.

### Recovery, ROMs, and power tools
- **Virtual bootloader** with a Pixel-style boot menu and locked/unlocked state.
- **AOSP recovery** for local updates, ADB sideload, rollback, and restore-stock.
- **`fastbootd`** over TCP on port `5554` for partition flashing.
- **Automatic rollback snapshots** before any partition is written.
- **`openwsa-rom-v1`** custom ROM packages, dynamic VHDX conversion, boot-image inspection and creation, and clean Bootloader Control Block images.
- **Seven-package release matrix**: Stock, GMS, Magisk, GMS + Magisk, Boot-Tools, and two Recovery add-ons.

## Who is it for?

| You are… | OpenWsa Next gives you… |
| :--- | :--- |
| **Someone who just wants Android apps on a PC** | A guided Windows installer, a package chooser, and apps that behave like normal Windows programs. Start with [Start here](docs/START_HERE.md). |
| **A power user or tinkerer** | GPU selection, network isolation controls, VM lifecycle modes, ADB at `127.0.0.1:58526`, the shared folder, and built-in recovery. |
| **A ROM builder** | A documented virtual-hardware contract, `openwsa-rom-v1` packages, boot-image and VHDX tooling, and rollback-safe flashing. See the [Custom ROM guide](docs/CUSTOM_ROM_GUIDE.md). |
| **A developer or contributor** | A clear host/guest architecture, a plain MSBuild and NDK workflow, and a friendly place to send your first pull request. Start with [Architecture](docs/ARCHITECTURE.md) and [Contributing](CONTRIBUTING.md). |

## Quick start

1. **Check the requirements.** You need Windows 11 x64 (build 22000 or later) with virtualization enabled. See [System requirements](#system-requirements).
2. **Download a package** from [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) and verify it against `SHA256SUMS.txt`.
3. **Extract to a permanent folder** such as `D:\OpenWSA`, then run **`Run-Install.cmd`** and accept the administrator prompt.
4. **Wait for the first boot** (one to three minutes). Android Settings opens, apps and icons sync, and you are ready to install APKs.

> [!IMPORTANT]
> **Magisk builds:** never re-lock the bootloader while a Magisk-patched boot image is installed. Zygisk is disabled by default; enable it in Magisk → Settings → Zygisk and restart OpenWsa Next if you need it.

For checksum verification commands, first-run tips, updates, and a clean uninstall, read the [Installation guide](docs/INSTALLATION.md).

## Choose your package

The current baseline is **v2.3.0**. Every package is published on the [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) page with `SHA256SUMS.txt`.

| Package | Google services | Root (Magisk v31.1) | Best for |
| :--- | :---: | :---: | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | — | — | A clean AOSP-style setup with no Google services and no root |
| `OpenWSA-v2.3.0-GMS-x64.zip` | Minimal | — | **Most people** — Play Store and Play Services without root |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | — | Yes | Advanced users who want root without Google services |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | Minimal | Yes | Advanced users who want Google services and root |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | — | Both images | `stock_boot.img`, `magisk_v31.1_patched_boot.img`, VHDX files, and the Linux 6.6 kernel for manual repair |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | Adds GMS | — | Add Google services to a Stock install through Recovery |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | Removes GMS | — | Return a GMS install to a no-GMS setup through Recovery |

- **GMS** = Google Mobile Services: Google Play Store, Google Play Services, and the Google Services Framework. It is a minimal set, not a full Google experience.
- **Magisk** is an optional root solution for advanced users. If you do not specifically need root, choose a build without Magisk.
- **Not sure?** Read [Which download should I choose?](docs/START_HERE.md#which-download-should-i-choose) or the [FAQ](docs/FAQ.md#which-package-should-i-install).

## System requirements

| Component | Minimum | Recommended |
| :--- | :--- | :--- |
| **OS** | Windows 11 x64, build 22000 (22H2) or later | Windows 11 23H2, 24H2, or 26H2 x64 |
| **CPU** | 64-bit x86_64 with Intel VT-x or AMD-V | 4+ cores / 8+ threads with hardware virtualization |
| **Virtualization** | Virtual Machine Platform or Hyper-V enabled | Virtual Machine Platform and Hyper-V enabled in firmware and Windows |
| **RAM** | 8 GB (allocate 2–4 GB to OpenWsa Next) | 16 GB or more (4–6 GB allocation) |
| **GPU** | Direct3D 11 / WDDM 2.0+ GPU with current drivers | Dedicated NVIDIA/AMD GPU or modern Intel integrated GPU |
| **Storage** | 6 GB free (SSD strongly recommended) | 15 GB or more on an NVMe or SATA SSD |

> [!WARNING]
> **Windows 11 x64 only.** Windows 10, 32-bit Windows, and ARM64 Windows hosts are not supported by the current host stack. ARM64 host support is a roadmap item; ARM Android apps run through binary translation inside the x86_64 guest.

Check whether virtualization is ready in PowerShell:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

## Documentation hub

| I am… | Start here | Then read |
| :--- | :--- | :--- |
| **A new user** | [Start here](docs/START_HERE.md) | [Installation](docs/INSTALLATION.md) · [FAQ](docs/FAQ.md) · [Glossary](docs/GLOSSARY.md) |
| **A power user or ROM builder** | [Flashing and recovery](docs/FLASHING_AND_RECOVERY.md) | [Custom ROM guide](docs/CUSTOM_ROM_GUIDE.md) · [GPU and display](docs/GPU_AND_DISPLAY.md) · [Networking and bridges](docs/NETWORKING_AND_BRIDGES.md) |
| **A developer** | [Architecture](docs/ARCHITECTURE.md) | [Building from source](docs/BUILDING.md) · [Source inventory](SOURCE_INVENTORY.md) · [Contributing](CONTRIBUTING.md) |
| **A contributor or translator** | [Contributing](CONTRIBUTING.md) | [Translation policy](docs/i18n/README.md) · [Code of conduct](CODE_OF_CONDUCT.md) |

- **Full documentation map:** [docs/README.md](docs/README.md)
- **Visual overviews:** [system architecture](docs/assets/architecture.svg) · [boot sequence](docs/assets/boot-flow.svg) · [display pipeline](docs/assets/display-pipeline.svg) · [flashing and recovery](docs/assets/recovery-flow.svg)
- **Interactive documentation portal:** [docs/index.html](docs/index.html) (served by GitHub Pages from this folder)
- **Release notes and history:** [RELEASE_NOTES_v2.3.0.md](RELEASE_NOTES_v2.3.0.md) · [CHANGELOG.md](CHANGELOG.md)

## Compatibility notes

- **x64 guest with ARM translation** — Android runs as `x86_64`; `arm64-v8a` and `armeabi-v7a` apps run through binary translation in release bundles. Apps with strict anti-emulator, anti-cheat, or ARM-kernel checks may refuse to run.
- **GPU coverage** — multi-GPU zero-copy rendering is verified on Intel UHD + NVIDIA GeForce hardware. AMD Radeon, Intel Arc, and older WDDM drivers are less tested. If Vulkan causes glitches, set **Advanced → Bridging & sharing → Vulkan driver → None** to use OpenGL ES through ANGLE, then report the issue with logs.
- **RAM and WSL2** — on 8–12 GB machines, avoid heavy WSL2 workloads while Android is running; both share Hyper-V memory.
- **Play Integrity and DRM** — Minimal GMS provides Play Store and Play Services, but hardware-backed Play Integrity and Widevine L1 cannot be guaranteed inside a virtual machine.
- **Code signing** — official host binaries are Authenticode-signed and timestamped. Windows SmartScreen may warn on first download; the installer trusts the bundled certificate. See [SECURITY.md](SECURITY.md).
- **Fixed install path** — moving the extracted folder after installation can break package registration and shortcuts. Re-run `Run-Install.cmd` from the new location if you move it.

## Roadmap

- Port **LineageOS** (Android 17 and 18) to the OpenWsa virtual-hardware contract and publish builds through GitHub Actions.
- Improve AMD Radeon and Intel Arc compatibility, and test multi-monitor mixed-DPI setups.
- Expand Bluetooth, camera, gamepad, and key-mapping support, and complete guest-side Bluetooth and Wi-Fi bridge integration.
- Add automated CI and reproducible release builds.
- Evaluate **ARM64 Windows** host support in a future major release.

## Community, security, and contributing

- **Contributions are welcome** — code, documentation, translations, testing reports, and hardware results. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, and follow the [Code of Conduct](CODE_OF_CONDUCT.md).
- **Found a bug?** Open an [issue](https://github.com/Open-Source-WSA/OpenWsa-Next/issues) with your Windows build, GPU, package variant, steps to reproduce, and logs.
- **Security issue?** Report it privately through [GitHub Security Advisories](https://github.com/Open-Source-WSA/OpenWsa-Next/security/advisories/new). Never open a public issue for a vulnerability. See [SECURITY.md](SECURITY.md).
- **Translations** — documentation is written in English first; README translations live in the repository root. See the [translation policy](docs/i18n/README.md).

## Maintainer

**ITS Engineer** ([@itsengineer](https://github.com/itsengineer))  
Organization: [Open-Source-WSA](https://github.com/Open-Source-WSA)

## License and disclaimer

OpenWsa Next is an independent open-source project and is **not affiliated with, endorsed by, or sponsored by Microsoft Corporation, Google LLC, or Intel Corporation**. Windows, Android, Google Play, Linux, Intel, Magisk, and other marks belong to their respective owners.

Original source code in this repository is licensed under the **Apache License 2.0** (see [LICENSE](LICENSE) and [NOTICE](NOTICE)). Third-party components — including the Linux 6.6 LTS kernel (GPL-2.0-only), Magisk (GPL-3.0-only, in Magisk release bundles), and optional proprietary binaries in release archives — remain governed by their own licenses. See [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
