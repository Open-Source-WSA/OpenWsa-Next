<a id="readme-top"></a>

<div align="center">

<img src="docs/assets/docs-hero.svg" alt="Open WSA Next hero banner: the current animated logo on the left, and the title Open WSA Next typed out beside the tagline Android apps, native Windows windows." width="100%" />

# Open WSA Next

**Android apps, native Windows windows.**

An independent, open-source **Android 15 QPR2 (API 35)** subsystem for **Windows 11 x64** and a community-built alternative to Microsoft's discontinued Windows Subsystem for Android (WSA) — every Android app runs in a real, resizable desktop window, side by side with your Windows apps.

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
![Android](https://img.shields.io/badge/Android-15%20QPR2%20%28API%2035%29-3DDC84.svg)
![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)
![Platform](https://img.shields.io/badge/Windows-11%20x64%20%28WinUI%203%29-0078D4.svg)
![Host](https://img.shields.io/badge/Host-C%2B%2B20%20%C2%B7%20WinUI%203%20%C2%B7%20DirectComposition-7C3AED.svg)
[![Baseline](https://img.shields.io/badge/Baseline-v2.3.0-22c55e.svg)](RELEASE_NOTES_v2.3.0.md)
[![Docs site](https://img.shields.io/badge/Docs-open--source--wsa.github.io-2dd4bf.svg)](https://open-source-wsa.github.io/Open-WSA-Next/)
![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Follow%20Windows-8A2BE2.svg)
![README languages](https://img.shields.io/badge/README-4%20languages-F59E0B.svg)

**Languages:** **English** · [हिन्दी](README.hi.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md)

**Explore the docs »** [Start here](docs/START_HERE.md) · [Installation](docs/INSTALLATION.md) · [Architecture](docs/ARCHITECTURE.md) · [Building](docs/BUILDING.md)
**Found a bug?** [Report a bug](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) · **Have an idea?** [Request a feature](https://github.com/Open-Source-WSA/Open-WSA-Next/issues)

</div>

> [!TIP]
> **New here? Start with the [plain-language guide](docs/START_HERE.md).** It explains what Open WSA Next is, which download to pick, how to install it, everyday tasks, safety, and every term you might not know — no developer background required. For the full map of every guide, see the [documentation hub](docs/README.md).

---

<details>
<summary><strong>Table of Contents</strong></summary>

- [About The Project](#about-the-project)
  - [What is Open WSA Next?](#what-is-open-wsa-next)
  - [Why Open WSA Next?](#why-open-wsa-next)
  - [Who is it for?](#who-is-it-for)
  - [Feature highlights](#feature-highlights)
  - [Visual tour](#visual-tour)
  - [Built With](#built-with)
- [Getting Started](#getting-started)
  - [Requirements](#requirements)
  - [Choose your package](#choose-your-package)
  - [Download and verify](#download-and-verify)
  - [Install in four steps](#install-in-four-steps)
  - [First boot](#first-boot)
  - [Verify the signature](#verify-the-signature)
- [Usage](#usage)
  - [Everyday tasks](#everyday-tasks)
  - [Developer quick orientation](#developer-quick-orientation)
  - [Ports and endpoints](#ports-and-endpoints)
  - [Code showcase](#code-showcase)
- [Documentation hub](#documentation-hub)
  - [HTML and CSS inside Markdown](#html-and-css-inside-markdown)
- [Compatibility notes](#compatibility-notes)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)
- [Contact](#contact)
- [Acknowledgments](#acknowledgments)

</details>

---

## About The Project

### What is Open WSA Next?

**Open WSA Next is an open-source alternative to Microsoft's Windows Subsystem for Android (WSA): it lets you run Android apps on a Windows 11 PC in normal, resizable desktop windows.**

Each Android app gets its own Windows window with a title bar, a taskbar button, and Alt+Tab support. Drag it to any size, move it between monitors, copy and paste with your Windows keyboard, and keep working on your Windows desktop at the same time.

Under the hood, a lightweight **Hyper-V virtual machine** runs **Android 15 QPR2** on a **Linux 6.6 LTS** kernel. A from-scratch **C++20 / WinUI 3** host stack owns the windows, graphics, audio, devices, networking policy, and the VM itself — then stitches Android into Windows so it feels like part of your desktop rather than a phone screen inside a window.

| Layer | What it is | Where it lives |
| :--- | :--- | :--- |
| **Windows host** | Five cooperating processes plus shared libraries: settings, desktop windows, device virtualization, VM lifecycle, and recovery | `src/` |
| **VM boundary** | A small, fixed set of channels: `virtio-gpu` + gfxstream, HvSocket, VirtioFS / 9p, HCN + WFP, loopback TCP for ADB and fastbootd | [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md#the-vm-boundary-channels) |
| **Android guest** | Android 15 QPR2 (API 35), `x86_64`, with custom HALs, a Freeform shell window manager, init tools and SELinux policy | `OpenWsaSystemUI/`, `guest/`, `android/`, `sepolicy/`, `kernel/` |

> [!NOTE]
> Open WSA Next is an independent community project. It is **not affiliated with, endorsed by, or sponsored by Microsoft Corporation, Google LLC, or Intel Corporation**. See [License](#license).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Why Open WSA Next?

Microsoft ended support for its Windows Subsystem for Android (WSA) in March 2025. Open WSA Next is an independent, open-source WSA alternative for Windows 11 x64: it does not ship Microsoft's closed-source host, and it targets Android 15 QPR2 instead of Android 13. Community WSA repacks (such as WSABuilds and MagiskOnWSA) add Google services or root to Microsoft's WSA images, consumer Android emulators (such as BlueStacks, LDPlayer, and Google Play Games on PC) are usually closed source and game-focused, and Linux Android runtimes (such as Waydroid and Anbox) need a Linux desktop. The table below compares scope honestly.

| | Official WSA (Microsoft) | Community WSA repacks | Android emulators | Linux Android runtimes | **Open WSA Next** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Host stack** | Closed-source Microsoft host (support ended March 2025) | Microsoft's closed-source host underneath | Proprietary emulator engine | Linux container / Wayland host | **Open, from-scratch C++20 host under Apache-2.0** |
| **Android baseline** | Android 13 | Varies by repack | Varies by vendor | Varies by image | **Android 15 QPR2 (API 35) on Linux 6.6 LTS** |
| **Window model** | Per-app windows | Per-app windows | One big emulator window (multi-instance) | Separate Wayland windows | **Per-app windows with zero-rebuild live resize** |
| **Your GPU** | Limited choice | Limited choice | Virtualized GPU | Host GPU passthrough | **High performance, power saving, or a specific adapter; ANGLE fallback** |
| **Privacy defaults** | Microsoft telemetry and services | Depends on repack | Often bundled stores and ads | Host network | **WFP isolation from host and LAN by default; LAN is opt-in** |
| **Root and Google services** | Not user-selectable | Pre-baked into the repack | Bundled or sideloaded | Root available | **Separate Stock, GMS, Magisk and GMS+Magisk packages** |
| **Recovery and ROMs** | None | Usually none | Vendor tools only | Image flashing on Linux | **Built-in bootloader, AOSP Recovery, `fastbootd`, rollback snapshots, `openwsa-rom-v1`** |
| **Best fit** | Users who stayed on Windows 11 | Users who want Microsoft's host | Games with anti-cheat | Linux desktop users | **People who want open, Windows-native Android windows** |

**What makes it different, and what that means for you:**

| What makes it different | What that means for you |
| :--- | :--- |
| **Real Windows windows, live resizing** | Per-app displays are created at your monitor's maximum size and clipped to the window with DirectComposition. Dragging a window edge makes Android reflow the app in place — no display hot-plug, no activity restart, no black frame. |
| **An open host stack** | The Windows-side binaries, the Android integration code, the bootloader, the recovery environment, and the release tooling are all developed in public under Apache-2.0. No proprietary Microsoft host is required. |
| **Your GPU, your choice** | Pick high performance (discrete), power saving (integrated), or a specific adapter. Rendering takes a zero-copy path over WDDM 2.0+ NT handles between Direct3D 11, ANGLE, and Vulkan, with an OpenGL ES fallback if a driver misbehaves. |
| **Windows-native integration** | Shared folder, clipboard, notifications, system media controls, taskbar volume, Windows Hello biometrics, a native TSF input method, and Material You theming that follows Windows. |
| **Private by default** | Strict Windows Filtering Platform isolation blocks Android from reaching your host or local network unless you explicitly turn on Local network access. Google services and root are opt-in packages. |
| **Recovery and ROM flashing built in** | A virtual bootloader, AOSP recovery, and `fastbootd` are part of the product — flash a boot image, install a recovery add-on, or write a complete custom ROM with automatic rollback snapshots. |
| **Your device, your rules** | Built-in OTA and ROM tooling (`openwsa-rom-v1`), dynamic VHDX conversion, boot-image inspection, and a documented virtual-hardware contract for porting other Android systems. |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Who is it for?

| You are… | Open WSA Next gives you… |
| :--- | :--- |
| **Someone who just wants Android apps on a PC** | A guided Windows installer, a package chooser, and apps that behave like normal Windows programs. Start with [Start here](docs/START_HERE.md). |
| **A power user or tinkerer** | GPU selection, network isolation controls, VM lifecycle modes, ADB at `127.0.0.1:58526`, the shared folder, and built-in recovery. |
| **A ROM builder** | A documented virtual-hardware contract, `openwsa-rom-v1` packages, boot-image and VHDX tooling, and rollback-safe flashing. See the [Custom ROM guide](docs/CUSTOM_ROM_GUIDE.md). |
| **A developer or contributor** | A clear host/guest architecture, a plain MSBuild and NDK workflow, and a friendly place to send your first pull request. Start with [Architecture](docs/ARCHITECTURE.md) and [Contributing](CONTRIBUTING.md). |
| **A translator or writer** | English-first documentation, a written [translation policy](docs/i18n/README.md), a reusable [documentation component library](docs/DOCS_COMPONENTS.md), and four maintained README languages. |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Feature highlights

| | Feature | What it does |
| :---: | :--- | :--- |
| 🪟 | **Per-app desktop windows** | Every app opens in its own window with freeform resizing, snapping, Alt+Tab, and a taskbar entry. |
| ↔️ | **Zero-rebuild live resize** | The virtual display is created once at the monitor ceiling; resizing only moves the DirectComposition clip, and Android Freeform reflows in place at about 40 Hz. |
| 🎮 | **Multi-GPU selection** | High performance, power saving, or a specific adapter, with a zero-copy WDDM NT-handle path across Vulkan, ANGLE, and Direct3D 11. |
| 🧩 | **Built-in APK installer** | Double-click an APK, drag it onto an OpenWsa window, or install from OpenWsa Settings; apps and icons sync back to Windows. |
| 📁 | **VirtioFS shared folder** | Android sees your Windows user folder at `/sdcard/Windows`; no disk image is duplicated. |
| ⌨️ | **Native TSF text input** | Windows typing, IME composition, and hardware keyboard handling flow into Android text fields. |
| 🔔 | **Windows integration** | Notifications, System Media Transport Controls, taskbar volume, airplane-mode sync, Material You accent and theme sync, Windows Hello prompts, and live privacy indicators. |
| 🛡️ | **Private by default** | Strict WFP isolation blocks host and LAN traffic except DNS and the internal SystemUI bridge; **Local network access** is an explicit switch. |
| 🔵 | **Bluetooth and Wi-Fi bridges** | Host-side JSON-RPC bridges over HvSocket on vsock `22510` (Bluetooth) and `22511` (Wi-Fi, strictly read-only). |
| 🔄 | **Three VM lifecycle modes** | *As needed* (starts on demand, stops when idle), *Partially running* (HCS pause with instant resume), and *Continuous*. |
| 🧰 | **Recovery, ROMs, and power tools** | Pixel-style boot menu, AOSP Recovery, `fastbootd` on TCP `5554`, automatic rollback snapshots, `openwsa-rom-v1` packages, and dynamic VHDX conversion. |
| 🌍 | **Eight UI languages + Follow Windows** | English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español — 243 UI strings each, with first-boot Android locale sync. |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Visual tour

Diagrams are **Markdown-native** (Mermaid), so they render directly in this repository, stay searchable, and never depend on an image. The brand mark and hero artwork are separate SVGs under [`docs/assets/`](docs/assets/), split into reusable parts and styled with the [design system](DESIGN.md).

```mermaid
flowchart LR
    subgraph HOST["Windows 11 x64 host"]
        UI["OpenWsaSettings.exe<br/>settings · widget · installer"]
        CLIENT["WsaClient.exe<br/>windows · input · audio"]
        DEVICE["OpenWsaDeviceHost.exe<br/>virtual displays · gfxstream"]
        SERVICE["OpenWsaService.exe<br/>HCS VM · VHDX · WFP/HCN"]
        RECOVERY["OpenWsaRecovery.exe<br/>bootloader · recovery · fastbootd"]
    end
    subgraph GUEST["Hyper-V VM · Android 15 QPR2 (API 35) · Linux 6.6 LTS"]
        FW["system_server · Zygote · OpenWsaSystemUI"]
        GFX["SurfaceFlinger · hwcomposer.windows.so"]
        STORE["VirtioFS · vsock · 9p"]
    end
    UI -->|"named pipe"| DEVICE
    CLIENT -->|"named pipe"| DEVICE
    CLIENT -->|"HvSocket proxy"| SERVICE
    SERVICE -->|"boots and stops"| GUEST
    DEVICE -->|"virtio-gpu + gfxstream"| GFX
    CLIENT -->|"TCP 58532 · vsock 22510 / 22511"| FW
    SERVICE -->|"VirtioFS · HvSocket"| STORE
```

*Text alternative: `OpenWsaService.exe` boots the Android 15 guest, `OpenWsaDeviceHost.exe` streams frames through `virtio-gpu` and gfxstream, `WsaClient.exe` owns the desktop windows and the system bridges, `OpenWsaSettings.exe` configures and installs, and `OpenWsaRecovery.exe` handles the boot menu, flashing, and rollback.*

| Diagram | What it explains | Where to read it |
| :--- | :--- | :--- |
| **System architecture** | Every host binary, the Android guest components, the VM boundary, and the live channel for each flow. | [Architecture](docs/ARCHITECTURE.md) |
| **Boot sequence** | Eight stages from launching Open WSA Next to the first app window, with the files involved at each stage. | [Architecture: boot sequence](docs/ARCHITECTURE.md#boot-sequence) |
| **Display pipeline and live resize** | How a frame reaches your monitor, why resizing never restarts the app, and the ANGLE and multi-GPU fallbacks. | [GPU and display](docs/GPU_AND_DISPLAY.md) |
| **Flashing and recovery flow** | Package choice, SHA-256 verification, the rollback snapshot, partition writes, boot verification, and the rollback loop. | [Flashing and recovery](docs/FLASHING_AND_RECOVERY.md) |
| **Host processes, ports, and channels** | The five Windows processes, the ports and channels they own, and the guest parts they talk to. | [Architecture: processes and roles](docs/ARCHITECTURE.md#processes-folders-and-roles) |
| **Repository map** | Where each source, build, release, and documentation folder goes. | [Architecture: repository map](docs/ARCHITECTURE.md#repository-map) |
| **Brand and hero artwork** | The animated logo, the static brand parts, and the three hero parts (backdrop, animated logo, and typing message) that compose `docs-hero.svg`. | [Design system](DESIGN.md) and [`docs/assets/`](docs/assets/) |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

| Technology | Role in Open WSA Next | Where you see it |
| :--- | :--- | :--- |
| **C++20** | Language of every Windows host process and shared library | `src/` |
| **WinUI 3 / Windows App SDK 2.7 / C++/WinRT** | Native settings app, Desktop Widget, Control Center | `src/App`, `src/UI` |
| **Win32, Direct3D 11, DirectComposition** | Window ownership, swap-chain presentation, hardware clipping for live resize | `src/Client/DisplayHost.cpp` |
| **Hyper-V HCS, HCN, WFP (`fwpmu`)** | VM lifecycle, virtual networking, kernel-level guest isolation | `src/Service/` |
| **VirtioFS, 9p, virtio-gpu, virtio-vsock** | Shared folder, shared memory, graphics streaming, host↔guest channels | `src/Service/VirtioFsEngine.cpp`, `src/DeviceHost/` |
| **gfxstream + ANGLE + Vulkan** | Guest rendering path with an OpenGL ES on Direct3D 11 fallback | `gfxstream_backend.dll`, `virtio-gpu` |
| **Android 15 QPR2 (API 35), AOSP** | The Android guest system | `guest/`, `OpenWsaSystemUI/`, `sepolicy/` |
| **Linux 6.6 LTS** | Guest kernel, configured by an OpenWsa fragment | `kernel/openwsa_x86_64.fragment` |
| **Java 17 toolchain, Android NDK (Clang)** | SystemUI APK, system-server JARs, native HALs and init tools | `OpenWsaSystemUI/`, `guest/hals/`, `guest/init/` |
| **PowerShell, Python 3, batch** | Installer, release matrix, ROM packaging, OTA and diagnostic tooling | `scripts/`, `tools/`, `build.ps1` |
| **MSIX loose-file registration + Authenticode** | Package identity `OpenWsa.AndroidSubsystem` and signed host binaries | `packaging/AppxManifest.OpenWsa.xml` |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Getting Started

### Requirements

| Component | Minimum | Recommended |
| :--- | :--- | :--- |
| **OS** | Windows 11 x64, build 22000 (22H2) or later | Windows 11 23H2, 24H2, or 26H2 x64 |
| **CPU** | 64-bit x86_64 with Intel VT-x or AMD-V | 4+ cores / 8+ threads with hardware virtualization |
| **Virtualization** | Virtual Machine Platform or Hyper-V enabled | Virtual Machine Platform and Hyper-V enabled in firmware and Windows |
| **RAM** | 8 GB (allocate 2–4 GB to Open WSA Next) | 16 GB or more (4–6 GB allocation) |
| **GPU** | Direct3D 11 / WDDM 2.0+ GPU with current drivers | Dedicated NVIDIA/AMD GPU or modern Intel integrated GPU |
| **Storage** | 6 GB free (SSD strongly recommended) | 15 GB or more on an NVMe or SATA SSD |

> [!WARNING]
> **Windows 11 x64 only.** Windows 10, 32-bit Windows, and ARM64 Windows hosts are not supported by the current host stack. ARM64 host support is a roadmap item; ARM Android apps run through binary translation inside the x86_64 guest.

Check whether virtualization is ready in PowerShell:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

A healthy result shows **"Virtualization Enabled In Firmware: Yes"** or **"A hypervisor has been detected"**. If not, enable Intel VT-x / AMD-V in firmware, turn on **Virtual Machine Platform** and **Hyper-V** in Windows Features, and restart.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Choose your package

The current baseline is **v2.3.0** (published 2026-11-29). The table below is the official seven-package release matrix, with the archive sizes recorded in the [v2.3.0 release notes](RELEASE_NOTES_v2.3.0.md).

| Package | Google services | Root (Magisk v31.1) | Approx. size | Best for |
| :--- | :---: | :---: | ---: | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | — | — | 1304.6 MB | A clean AOSP-style setup with no Google services and no root |
| `OpenWSA-v2.3.0-GMS-x64.zip` | Minimal | — | 1304.7 MB | **Most people** — Play Store and Play Services without root |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | — | Yes | 1304.8 MB | Advanced users who want root without Google services |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | Minimal | Yes | 1304.9 MB | Advanced users who want Google services and root |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | — | Both images | 100.9 MB | `stock_boot.img`, `magisk_v31.1_patched_boot.img`, VHDX files, and the Linux 6.6 kernel for manual repair |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | Adds GMS | — | 529.2 MB | Add Google services to a Stock install through Recovery |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | Removes GMS | — | 529.2 MB | Return a GMS install to a no-GMS setup through Recovery |

- **GMS** = Google Mobile Services: Google Play Store, Google Play Services, and the Google Services Framework. It is a minimal set, not a full Google experience.
- **Magisk** is an optional root solution for advanced users. Magisk builds install **Magisk Manager v31.1** as a normal user app on first boot; Zygisk is off by default. If you do not specifically need root, choose a build without Magisk.
- **Add-ons** are flashed from Recovery — they are not installed with `Run-Install.cmd`.
- **Not sure?** Read [Which download should I choose?](docs/START_HERE.md#which-download-should-i-choose) or the [FAQ](docs/FAQ.md#which-package-should-i-install).

> [!IMPORTANT]
> **Magisk builds:** never re-lock the bootloader while a Magisk-patched boot image is installed. Restore `stock_boot.img` first if you ever want to re-lock. See [Flashing and recovery](docs/FLASHING_AND_RECOVERY.md#bootloader-lock-state).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Download and verify

> [!NOTE]
> **Release status:** the v2.3.0 archives are being prepared for upload to this repository's [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page. The package names, sizes, and verification steps here describe the official v2.3.0 release matrix, so you can recognise the right files as soon as they appear. The earlier v2.3.0 archives are also described in the [release notes](RELEASE_NOTES_v2.3.0.md) and [changelog](CHANGELOG.md).

1. Open the repository [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page.
2. Download the package you want **and** `SHA256SUMS.txt`.
3. Open PowerShell in your Downloads folder and compare hashes:

```powershell
Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "GMS-x64.zip"
```

The **computed hash must match** the entry in `SHA256SUMS.txt` (case-insensitive). If it does not match, delete the file and download it again — never install an archive whose checksum fails.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Install in four steps

> [!IMPORTANT]
> You need administrator permission on this PC. The installer trusts the project's code-signing certificate, registers the app package, and prepares the Android disks.

1. **Download** your chosen package and `SHA256SUMS.txt`, then verify the checksum.
2. **Extract the ZIP to a permanent folder** such as `D:\OpenWSA`. Do not use `C:\Program Files`, a temporary folder, a network drive, or a path you plan to rename later.
3. **Run `Run-Install.cmd`** from the extracted folder and accept the administrator prompt.
4. **Wait for the first boot** (one to three minutes). Android Settings opens, apps and icons sync, and you are ready to install APKs.

<details>
<summary><strong>Peek inside the installer — what <code>Install.ps1</code> actually does</strong></summary>

The release archive carries a plain-text PowerShell installer generated by [`scripts/build_release_matrix.py`](scripts/build_release_matrix.py). It never needs a network connection. Excerpt — the header and steps 1 and 3–4 of the generated `Install.ps1` (the cyan banner `Write-Host` lines and step 2 are elided):

```powershell
#Requires -RunAsAdministrator
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

# 1. Trust CN=OpenWsa code-signing certificate
$cer = Join-Path $root "OpenWsa.cer"
if (Test-Path $cer) {
    Write-Host "[1/4] Installing OpenWsa.cer into LocalMachine\Root & TrustedPeople..."
    Import-Certificate -FilePath $cer -CertStoreLocation "Cert:\LocalMachine\Root" | Out-Null
    Import-Certificate -FilePath $cer -CertStoreLocation "Cert:\LocalMachine\TrustedPeople" | Out-Null
    Write-Host "      Certificate trusted successfully." -ForegroundColor Green
} else {
    Write-Warning "OpenWsa.cer not found; skipping certificate import."
}

# 3. Register MSIX package from extracted folder & seed LocalCache VHDX files if missing
$manifest = Join-Path $root "AppxManifest.xml"
if (-not (Test-Path $manifest)) {
    throw "AppxManifest.xml not found in $root"
}
Write-Host "[3/4] Registering OpenWsa package & seeding LocalCache..."
Add-AppxPackage -Register $manifest -ForceApplicationShutdown
$pkg = Get-AppxPackage -Name "OpenWsa.AndroidSubsystem" -ErrorAction SilentlyContinue
if ($pkg) {
    $localCache = Join-Path $env:LOCALAPPDATA "Packages\$($pkg.PackageFamilyName)\LocalCache"
    New-Item -ItemType Directory -Force -Path $localCache,(Join-Path $localCache "SharedTemp") | Out-Null
    foreach ($disk in @("userdata.vhdx", "metadata.vhdx")) {
        $srcDisk = Join-Path $root $disk
        $dstDisk = Join-Path $localCache $disk
        if ((Test-Path $srcDisk) -and -not (Test-Path $dstDisk)) {
            Copy-Item $srcDisk $dstDisk -Force
            Write-Host "      Seeded $disk -> LocalCache" -ForegroundColor Cyan
        }
    }
}
Write-Host "      Package registered successfully." -ForegroundColor Green

# 4. Launch OpenWsa Settings + auto-start Android Settings on first install so all Android apps & icons sync automatically!
Write-Host "[4/4] Launching OpenWsa Settings & initializing Android subsystem..."
Start-Process -FilePath "explorer.exe" -ArgumentList "wsa-settings:"
Start-Sleep -Seconds 1
Start-Process -FilePath "explorer.exe" -ArgumentList "wsa://com.android.settings"
```

Step 2 — which runs between those two blocks — cleans stale per-user COM ProxyStub overrides left by older or moved installs and sets the sideloading policy values `AllowAllTrustedApps` and `AllowDevelopmentWithoutDevLicense` to `1`.

The full step-by-step explanation, verification, updates, and clean uninstall are in the [Installation guide](docs/INSTALLATION.md).

</details>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### First boot

- The first boot takes **one to three minutes** while Android initializes. Later boots are faster.
- Android Settings opens so apps and icons sync. You can close it once the desktop appears.
- On Magisk builds, **Magisk Manager v31.1** is installed as a user app on this first boot. Open it, enable **Zygisk** only if an app needs it, and restart Open WSA Next from OpenWsa Settings.
- **Local network access** is off by default. Turn it on only for casting, smart devices, or LAN servers, and turn it off again afterwards.

### Verify the signature

Release binaries are Authenticode-signed (`CN=OpenWsa`) and RFC3161-timestamped. After installing, check any host binary:

```powershell
Get-AuthenticodeSignature .\OpenWsaSettings\OpenWsaSettings.exe |
  Format-List Status, SignerCertificate, TimeStamperCertificate
```

Expected: **Status** `Valid`, signer subject `CN=OpenWsa`, thumbprint `BA9CDD33F937F4DC41C05C72512557AAD21499E6`. Full certificate details and the vulnerability-reporting process are in [SECURITY.md](SECURITY.md).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

### Everyday tasks

| Task | How |
| :--- | :--- |
| **Install an Android app** | Double-click an APK, drag it onto an OpenWsa window, or use the built-in APK installer in OpenWsa Settings. |
| **Resize or move a window** | Drag window edges or corners, or use the normal Windows controls. App windows resize live without restarting. |
| **Share files with Android** | Open `/sdcard/Windows` in Android — it maps directly to your Windows user folder. |
| **Change language, GPU, memory, or lifecycle** | Open **OpenWsa Settings** (pinned to Start after installation). The interface supports eight languages plus Follow Windows. |
| **Reach the local network** | **OpenWsa Settings → Advanced → Bridging & sharing → Local network access**. Off by default; switch it back off when finished. |
| **Connect with ADB** | Enable ADB in OpenWsa Settings, then run `adb connect 127.0.0.1:58526`. |
| **Open the boot menu** | Hold **Shift** during the cold-boot splash, or launch `OpenWsaRecovery.exe --mode recovery`. |
| **Update** | Replace the extracted application files with the new build, keep `LocalCache\userdata.vhdx` and `LocalCache\metadata.vhdx`, then run `Run-Install.cmd` again. |
| **Uninstall** | Follow the clean uninstall steps in [Installation](docs/INSTALLATION.md#clean-uninstall). |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Developer quick orientation

Open WSA Next is two systems talking over a deliberately small contract. Read these five files first and the rest of the repository becomes easy to navigate:

| Read this | Why |
| :--- | :--- |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | The complete component contract: every process, every channel, every disk, every port. |
| [`src/Common/DeviceHostIpcProtocol.h`](src/Common/DeviceHostIpcProtocol.h) | The one-way opcode protocol between the desktop shell and the device host. |
| [`src/Service/VmConfigBuilder.cpp`](src/Service/VmConfigBuilder.cpp) | How the Hyper-V VM is assembled: kernel cmdline, the eight VHDX disks in LUN order, HvSocket SDDL, 9p shares. |
| [`src/Client/DisplayHost.cpp`](src/Client/DisplayHost.cpp) | The monitor-ceiling swap chain and `IDCompositionVisual::SetClip` live-resize path. |
| [`src/Common/RomFlasher.h`](src/Common/RomFlasher.h) | The flashing, rollback, and `openwsa-rom-v1` package contract in one header. |

```powershell
# Build every host binary in Release|x64 (Visual Studio 2022 + Windows 11 SDK 10.0.26100.0)
.\build.ps1

# Build the COM proxy/stub DLL (WsaProxy.dll) separately
.\src\Proxy\build_proxy.ps1
```

The full toolchain, guest build, kernel configuration, localization self-test, and signing steps are in [Building from source](docs/BUILDING.md).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Ports and endpoints

| Port | Protocol | Direction | Purpose |
| :--- | :--- | :--- | :--- |
| `58526` | TCP (loopback `127.0.0.1` / `[::1]`) | Host → guest `vsock:5555` and recovery ADB | ADB (`adb connect 127.0.0.1:58526`) and Recovery sideload |
| `5554` | TCP (loopback `127.0.0.1`) | Host → Recovery / `fastbootd` | Fastboot protocol (`fastboot -s tcp:127.0.0.1:5554 …`) |
| `58532` | TCP (internal, WFP-allowed) | Host ↔ guest | OpenWsa SystemUI host bridge (locale, theme, volume, SMTC, Hello, privacy) |
| `22510` | vsock (Hyper-V HvSocket) | Guest → host | Bluetooth bridge JSON-RPC (`openwsa-bt-v1`) |
| `22511` | vsock (Hyper-V HvSocket) | Guest → host | Wi-Fi bridge JSON-RPC (`openwsa-wifi-v1`, read-only) |

Ports are bound to **loopback or internal virtual channels** by default. Do not expose them to untrusted networks. Details: [Networking and bridges](docs/NETWORKING_AND_BRIDGES.md).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Code showcase

Every guide in this repository explains its concepts next to the real code. Start with these four:

| Guide | Real code you will read | What you will learn |
| :--- | :--- | :--- |
| [Architecture](docs/ARCHITECTURE.md) | `DeviceHostIpcProtocol.h`, `VmConfigBuilder.cpp`, `openwsa_mount_shared.c`, `HcnNetworkManager.cpp`, `DisplayHost.cpp` | How five host processes and the Android guest cooperate: processes → source folders → channels → ports, boot sequence, disk layout, security model. |
| [Building from source](docs/BUILDING.md) | `build.ps1`, `src/Proxy/build_proxy.ps1`, `guest/hals/build_composer3.sh`, `guest/init/build_guest_init.sh`, `OpenWsaI18n.h` | How to build host binaries, HALs, initrd, and the kernel, and how the 243 × 8 localization self-test works. |
| [PTPDA](docs/PTPDA.md) | Documentation architecture layers, required sections, status labels, diagram rules, and the developer documentation contract | How Open WSA Next Markdown is structured consistently across READMEs, guides, policies, and release notes. |
| [Documentation components](docs/DOCS_COMPONENTS.md) | HTML and CSS for hero headers, badge rows, callout cards, feature grids, comparison tables, collapsible code blocks, timelines, stat cards, and light/dark-aware notes | How to write documentation that looks designed — and exactly what GitHub renders versus what only works where you control the stylesheet. |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Documentation hub

| I am… | Start here | Then read |
| :--- | :--- | :--- |
| **A new user** | [Start here](docs/START_HERE.md) | [Installation](docs/INSTALLATION.md) · [FAQ](docs/FAQ.md) · [Glossary](docs/GLOSSARY.md) |
| **A power user or ROM builder** | [Flashing and recovery](docs/FLASHING_AND_RECOVERY.md) | [Custom ROM guide](docs/CUSTOM_ROM_GUIDE.md) · [GPU and display](docs/GPU_AND_DISPLAY.md) · [Networking and bridges](docs/NETWORKING_AND_BRIDGES.md) |
| **A developer** | [Architecture](docs/ARCHITECTURE.md) | [Building from source](docs/BUILDING.md) · [Source inventory](SOURCE_INVENTORY.md) · [Contributing](CONTRIBUTING.md) |
| **A contributor or translator** | [Contributing](CONTRIBUTING.md) | [Translation policy](docs/i18n/README.md) · [Documentation components](docs/DOCS_COMPONENTS.md) · [Code of conduct](CODE_OF_CONDUCT.md) |

- **Full documentation map:** [docs/README.md](docs/README.md)
- **Visual overviews:** [architecture](docs/ARCHITECTURE.md) · [boot sequence](docs/ARCHITECTURE.md#boot-sequence) · [display pipeline](docs/GPU_AND_DISPLAY.md) · [flashing and recovery](docs/FLASHING_AND_RECOVERY.md) · [host processes](docs/ARCHITECTURE.md#processes-folders-and-roles) · [repository map](docs/ARCHITECTURE.md#repository-map) · [design system](DESIGN.md)
- **Markdown-only documentation website:** built from `docs/` by GitHub Pages with Jekyll and a standard theme — [docs/README.md](docs/README.md) or online at [open-source-wsa.github.io/Open-WSA-Next](https://open-source-wsa.github.io/Open-WSA-Next/)
- **AI assistant and answer-engine overview:** [llms.txt](https://open-source-wsa.github.io/Open-WSA-Next/llms.txt) summarizes Open WSA Next facts, limits, and comparisons, and links every guide.
- **Release notes and history:** [RELEASE_NOTES_v2.3.0.md](RELEASE_NOTES_v2.3.0.md) · [CHANGELOG.md](CHANGELOG.md)
- **Legal and inventory:** [NOTICE](NOTICE) · [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) · [SOURCE_INVENTORY.md](SOURCE_INVENTORY.md)

### HTML and CSS inside Markdown

Open WSA Next documentation is written in Markdown, but it does not stop at plain text. GitHub renders a safe subset of HTML directly inside `.md` files, so these guides embed live HTML cards, collapsible `<details>` blocks, `<kbd>` shortcuts, and `<picture>` elements — and they also show the HTML and CSS source in fenced code blocks so you can copy it. Every guide follows the [PTPDA documentation architecture](docs/PTPDA.md); the full copy-paste kit lives in the [documentation component library](docs/DOCS_COMPONENTS.md).

**Live HTML** — this stat row is raw HTML rendered by GitHub right now:

<table>
  <tr>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>current baseline</sub></td>
    <td align="center" width="25%"><h3>API 35</h3><sub>Android 15 QPR2</sub></td>
    <td align="center" width="25%"><h3>0</h3><sub>display hot-plugs during live resize</sub></td>
    <td align="center" width="25%"><h3>8 + 1</h3><sub>UI languages + Follow Windows</sub></td>
  </tr>
</table>

**The HTML behind it** — copy, paste, edit:

```html
<table>
  <tr>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>current baseline</sub></td>
    <td align="center" width="25%"><h3>API 35</h3><sub>Android 15 QPR2</sub></td>
    <td align="center" width="25%"><h3>0</h3><sub>display hot-plugs during live resize</sub></td>
    <td align="center" width="25%"><h3>8 + 1</h3><sub>UI languages + Follow Windows</sub></td>
  </tr>
</table>
```

**Optional CSS for the same card in your own renderer** — GitHub strips `<style>` blocks from Markdown and the docs website uses only its Jekyll theme, so this CSS is shown as a copyable example:

```css
.stat-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.stat-card {
  padding: 18px 16px;
  text-align: center;
  background: linear-gradient(160deg, #101e35 0%, #0b1628 58%, #0a1322 100%);
  border: 1px solid rgba(148, 197, 255, 0.13);
  border-radius: 14px;
}

.stat-card strong {
  display: block;
  font-size: 1.6rem;
  background: linear-gradient(100deg, #6ee7b7 0%, #34d399 22%, #22d3ee 52%, #60a5fa 84%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.stat-card span {
  color: #a5bbd6;
  font-size: 0.8rem;
}
```

> [!NOTE]
> GitHub keeps semantic HTML such as `<table>`, `<details>`, `<kbd>`, `<picture>`, `<sub>`, `<sup>`, and `<img>` — and strips `<style>`, `<script>`, and inline `style="…"` attributes. [DOCS_COMPONENTS.md](docs/DOCS_COMPONENTS.md) lists exactly what survives and what does not, with a live example and source for every component.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Compatibility notes

- **x64 guest with ARM translation** — Android runs as `x86_64`; `arm64-v8a` and `armeabi-v7a` apps run through binary translation in release bundles. Apps with strict anti-emulator, anti-cheat, or ARM-kernel checks may refuse to run.
- **GPU coverage** — multi-GPU zero-copy rendering is verified on Intel UHD + NVIDIA GeForce hardware. AMD Radeon, Intel Arc, and older WDDM drivers are less tested. If Vulkan causes glitches, set **Advanced → Bridging & sharing → Vulkan driver → None** to use OpenGL ES through ANGLE, then report the issue with logs.
- **RAM and WSL2** — on 8–12 GB machines, avoid heavy WSL2 workloads while Android is running; both share Hyper-V memory.
- **Play Integrity and DRM** — Minimal GMS provides Play Store and Play Services, but hardware-backed Play Integrity and Widevine L1 cannot be guaranteed inside a virtual machine.
- **Code signing** — official host binaries are Authenticode-signed and timestamped. Windows SmartScreen may warn on first download; the installer trusts the bundled certificate. See [SECURITY.md](SECURITY.md).
- **Fixed install path** — moving the extracted folder after installation can break package registration and shortcuts. Re-run `Run-Install.cmd` from the new location if you move it.
- **Initial v2.3.0 archives** — early archives needed Hotfix Patch 1 for `0x80070002` and `0xC0350005`. The current v2.3.0 installer and service include both fixes; if you hold an older extract, read the [release notes](RELEASE_NOTES_v2.3.0.md).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Roadmap

| Status | Item | Notes |
| :--- | :--- | :--- |
| ✅ Available in v2.3.0 | Zero-rebuild live resize, multi-GPU selection, 8-language UI, 7-package release matrix, code signing, built-in bootloader / Recovery / `fastbootd`, rollback snapshots | See the [changelog](CHANGELOG.md) and [release notes](RELEASE_NOTES_v2.3.0.md). |
| 🧭 Planned / research | Port **LineageOS** (Android 17 and 18) to the OpenWsa virtual-hardware contract and publish builds through GitHub Actions | Tracked as a research and porting effort; no release date. |
| 🧭 Planned / research | Improve AMD Radeon and Intel Arc compatibility, and test multi-monitor mixed-DPI setups | Open issues are listed in the [GPU compatibility plan](docs/GPU_COMPATIBILITY_PLAN.md). |
| 🧭 Planned / research | Expand Bluetooth, camera, gamepad, and key-mapping support; complete guest-side Bluetooth and Wi-Fi bridge integration | Host bridges exist in v2.3.0; the guest HAL/daemon is Stage 1F in the [bridge plan](docs/BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md). |
| 🧭 Planned / research | Add automated CI and reproducible release builds | Build and release steps are currently documented scripts. |
| 🧭 Planned / research | Evaluate **ARM64 Windows** host support in a future major release | The current host stack is Windows 11 x64 only. |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

Contributions are welcome — code, documentation, translations, testing reports, and hardware results.

1. Read [CONTRIBUTING.md](CONTRIBUTING.md) and follow the [Code of Conduct](CODE_OF_CONDUCT.md).
2. Pick an [open issue](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) or open one with the bug report or feature request template.
3. Build with [docs/BUILDING.md](docs/BUILDING.md), keep `Release|x64` warning-free, and describe how you tested on live Open WSA Next.
4. Open a pull request using the repository template.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Security

**Found a security issue?** Report it privately through [GitHub Security Advisories](https://github.com/Open-Source-WSA/Open-WSA-Next/security/advisories/new). Never open a public issue for a vulnerability. The full policy — signing certificate, verification commands, network isolation defaults, scope, and disclosure expectations — is in [SECURITY.md](SECURITY.md).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

Original source code, scripts, and documentation in this repository are licensed under the **Apache License 2.0** — see [LICENSE](LICENSE) and [NOTICE](NOTICE).

Third-party components keep their own licenses. The Linux 6.6 LTS kernel is **GPL-2.0-only**; Magisk v31.1 (Magisk and Boot-Tools bundles only) is **GPL-3.0-only**; AOSP, gfxstream, and Vulkan-Loader are Apache-2.0; ANGLE is BSD-3-Clause; Windows App SDK / WinUI 3 is MIT. Optional proprietary binaries in some release archives (Minimal GMS / Google Play, Intel Houdini) remain the property of their respective owners and are **not** in this Git repository. Read [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) for the complete breakdown.

Open WSA Next is an independent open-source project and is **not affiliated with, endorsed by, or sponsored by Microsoft Corporation, Google LLC, or Intel Corporation**. Windows, Android, Google Play, Linux, Intel, Magisk, and other marks belong to their respective owners.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

**Maintainer:** ITS Engineer ([@itsengineer](https://github.com/itsengineer))  
**Organization:** [Open-Source-WSA](https://github.com/Open-Source-WSA)  
**Repository:** [github.com/Open-Source-WSA/Open-WSA-Next](https://github.com/Open-Source-WSA/Open-WSA-Next)  
**Issues and feature requests:** [GitHub Issues](https://github.com/Open-Source-WSA/Open-WSA-Next/issues)  
**Security reports:** [GitHub Security Advisories](https://github.com/Open-Source-WSA/Open-WSA-Next/security/advisories/new) (private)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Acknowledgments

- **Best-README-Template** by [othneildrew](https://github.com/othneildrew/Best-README-Template) (Unlicense) — the section architecture this README is built on.
- **OpenWsa** — the original project this repository builds upon; required attribution is preserved in [NOTICE](NOTICE).
- **The open-source components** that make the guest possible: AOSP, the Linux kernel community, gfxstream, ANGLE, Vulkan-Loader, the Windows App SDK, Magisk, and the many libraries listed in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
- **Every contributor and tester** who reports a GPU, a Windows build, or a bug — hardware reports are how compatibility improves.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<div align="center">

**[Back to top](#readme-top)** · [Documentation hub](docs/README.md) · [Start here](docs/START_HERE.md) · [Report a bug](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) · [Docs site](https://open-source-wsa.github.io/Open-WSA-Next/)

<sub>Open WSA Next v2.3.0 baseline · Android 15 QPR2 (API 35) · Linux 6.6 LTS · Apache-2.0 · Maintained by ITS Engineer</sub>

</div>
