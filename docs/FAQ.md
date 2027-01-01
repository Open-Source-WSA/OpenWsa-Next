# FAQ and troubleshooting

**Real questions from people setting up and using OpenWsa Next, with direct answers and fixes.** Scan the headings, or jump to the section you need.

> [!TIP]
> New to OpenWsa Next? Start with [Start here](START_HERE.md) for a plain-language overview, then come back here when something specific comes up. Unfamiliar word? Check the [Glossary](GLOSSARY.md).

**Jump to:** [General](#general) · [Installation and startup](#installation-and-startup) · [GPU and display](#gpu-and-display) · [Applications and Google services](#applications-and-google-services) · [Magisk and root](#magisk-and-root) · [Networking and bridges](#networking-and-bridges) · [Performance](#performance) · [Diagnostics and reporting](#diagnostics-and-reporting)

---

## General

### What is OpenWsa Next?

OpenWsa Next is an open-source **Android 15 QPR2 (API 35)** subsystem for **Windows 11 x64**. It runs Android in a Hyper-V-based virtual machine and presents each Android app as a native Windows desktop window, with shared folders, clipboard, audio, notifications, input, and device bridges. See [Start here](START_HERE.md) or [Architecture](ARCHITECTURE.md).

### Is OpenWsa Next free, and who maintains it?

Yes. Original source code, scripts, and documentation are licensed under the **Apache License 2.0**. The project is maintained by **ITS Engineer** ([@itsengineer](https://github.com/itsengineer)) under the **Open-Source-WSA** organization. Some optional binaries in release archives have their own licenses — see [THIRD_PARTY_LICENSES.md](../THIRD_PARTY_LICENSES.md).

### Is OpenWsa Next a fork of Microsoft's Windows Subsystem for Android?

No. OpenWsa Next is an independent open-source project with its own host stack, bootloader, recovery, and release tooling. It is **not affiliated with, endorsed by, or sponsored by Microsoft Corporation, Google LLC, or Intel Corporation**. Windows, Android, Google Play, Linux, Intel, Magisk, and other marks belong to their respective owners.

### Which Android version and architecture are supported?

The current baseline is **Android 15 QPR2 (API 35)** on **x86_64**, with a **Linux 6.6 LTS** guest kernel. ARM apps (`arm64-v8a` and `armeabi-v7a`) run through binary translation (Intel Houdini) in the release bundles. The host is **Windows 11 x64** with a C++20 / WinUI 3 stack.

### Does it work on Windows 10, ARM64 Windows, or 32-bit Windows?

**No.** The current host stack supports **Windows 11 x64 (build 22000 or later)** only. Windows 10, Windows on ARM (ARM64), and 32-bit Windows hosts are not supported. ARM64 host support is a roadmap item.

### How is OpenWsa Next different from emulators or community WSA repacks?

- **Compared with emulators** like BlueStacks or LDPlayer: OpenWsa Next is open source, focuses on making Android apps behave like Windows apps (per-app windows, live resize, VirtioFS share, Windows Hello, TSF input, notifications), and isolates the network by default. Emulators are still a better fit for some games with anti-cheat; see the [organization profile comparison](https://github.com/Open-Source-WSA).
- **Compared with WSA repacks**: OpenWsa Next does not ship Microsoft's closed-source host. It replaces it with an open host stack on a newer Android baseline (Android 15 QPR2), with multi-GPU zero-copy rendering, built-in OTA/ROM tooling, and a modern multi-language settings app.
- **Compared with Linux runtimes** like Waydroid: OpenWsa Next is Windows-native and does not need a Linux desktop environment.

### Do I need a Google account?

No. **Stock** and **Magisk** packages include no Google services at all and work completely without an account. If you choose a **GMS** package, you can skip signing in — Play Store simply stays unused until you do.

### Does it work offline?

Yes. Android boots and local apps run without an internet connection. Internet is only needed to sign in to Google services, download apps, or use online features of individual apps.

### Why is the download about 1.3 GB?

The archive contains the Windows host binaries, the Android 15 system images (packed as VHDX disks), the Linux kernel, and the boot images. GMS and Magisk variants add their respective components. The `Boot-Tools` archive (about 100 MB) contains only boot images, VHDX files, and the kernel.

## Installation and startup

### The installer fails or the VM does not start

Work through this checklist:

1. **Virtualization is enabled** in firmware (Intel VT-x or AMD-V/SVM).
2. **Virtual Machine Platform** and **Hyper-V** are enabled in Windows Features, then you rebooted.
3. `Run-Install.cmd` was run **as administrator** from a permanent folder.
4. The extracted folder was not moved or renamed after installation. If it was, re-run `Run-Install.cmd` from the new path.
5. `userdata.vhdx` and `metadata.vhdx` exist in the package's `LocalCache` directory. The installer seeds them when missing; re-run it if they are absent.

Verify Hyper-V status in PowerShell:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

### Error `0x80070002` on first boot

This means the initial writable disks were not copied into `LocalCache`. Run `Run-Install.cmd` again from the extracted folder — the current installer seeds `userdata.vhdx` and `metadata.vhdx` automatically. If you are on an older archive, download the current release or apply the hotfix described in [RELEASE_NOTES_v2.3.0.md](../RELEASE_NOTES_v2.3.0.md).

### Error `0xC0350005` (`ERROR_HV_INVALID_PARAMETER`)

Initial v2.3.0 archives passed Intel-only `EnablePerfmonPmu` and `EnablePerfmonLbr` settings to Hyper-V, which some AMD and Intel systems reject. Download the current v2.3.0 build (or later), or apply Hotfix Patch 1 — the fixed service omits those flags. See [RELEASE_NOTES_v2.3.0.md](../RELEASE_NOTES_v2.3.0.md).

### A console window flashes and closes

Check that **Virtual Machine Platform** is enabled, that virtualization is available in firmware, and that any third-party hypervisor (for example an older VMware installation) supports Hyper-V coexistence. Update or remove conflicting hypervisors, then try again.

### First boot is slow or appears stuck

First boot can take **one to three minutes** while Android initializes and syncs apps. Wait for the boot animation and setup to finish before restarting. If it still has not completed after several minutes, collect logs and open an issue.

### SmartScreen warns about the installer or executables

Release host binaries are Authenticode-signed and timestamped, but they use the project's own certificate (`CN=OpenWsa`), which Windows does not know by default. Verify the archive SHA-256 against `SHA256SUMS.txt`, then check the signature as described in [INSTALLATION.md](INSTALLATION.md#verify-the-signature). If you built the project yourself, SmartScreen will warn because your build uses a different certificate.

### Where are my files stored? Can I move the folder?

Everything lives in the folder you extracted (for example `D:\OpenWSA`). Your Android data is inside the package's `LocalCache\userdata.vhdx` and `metadata.vhdx`. You can move the folder only if you re-run `Run-Install.cmd` from the new location afterwards — otherwise package registration and shortcuts break.

## GPU and display

### Black window, distorted content, or flickering

1. Update your GPU driver.
2. In **OpenWsa Settings → Advanced → Bridging & sharing → Vulkan driver**, select **None** to fall back to OpenGL ES through ANGLE.
3. Try switching the GPU mode between **High performance** and **Power saving**.
4. Restart OpenWsa Next and test a single app.

Still stuck? See [GPU and display](GPU_AND_DISPLAY.md#known-graphics-issues-and-mitigations) for the full checklist.

### Apps do not render properly on AMD Radeon or Intel Arc

AMD Radeon and Intel Arc are less tested than the verified NVIDIA GeForce and Intel UHD/Iris Xe baseline. Use current drivers, test with **Vulkan driver = None**, and report the adapter details together with logs. Open issues are tracked in the [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md).

### Window is blank after resizing

Some apps do not support Android Freeform windows or force fixed sizes and orientations. Check whether the same app renders correctly at its initial size. If it supports resizing but content does not redraw, capture logs and report the app name and steps.

### Multi-monitor or mixed-DPI issues

Moving windows between monitors with different scale factors is supported but hardware- and configuration-dependent. When reporting, include your monitor layout, scaling values, and `dxdiag` output.

## Applications and Google services

### Which package should I install?

| Package | GMS | Magisk | Notes |
| :--- | :---: | :---: | :--- |
| `Stock` | No | No | Cleanest AOSP-style install |
| `GMS` | Yes | No | Minimal Play Store and Play Services — recommended for most people |
| `Magisk` | No | Yes | Rooted, no Google services |
| `GMS-Magisk` | Yes | Yes | Google services plus root |
| `Boot-Tools` | — | — | Manual boot image and VHDX tools |
| `Addon-MinimalGMS` | Adds GMS | — | Recovery add-on for a Stock install |
| `Addon-RemoveGMS` | Removes GMS | — | Recovery add-on to restore a no-GMS install |

### Play Store is not available on Stock or Magisk builds

Only `GMS`, `GMS-Magisk`, and `Addon-MinimalGMS` include Google Play Store and Play Services. To add GMS to a Stock install, flash `Addon-MinimalGMS` through Recovery as described in [Flashing and recovery](FLASHING_AND_RECOVERY.md#install-recovery-add-ons).

### Play Store opens in English

Minimal GMS ships a lightweight base store. Sign in and allow Play Store to update its language resources. The host UI language is synced into Android on first boot, but Play Store localization updates separately.

### An APK fails to install

- Verify the APK supports `x86_64`, or needs ARM translation (`arm64-v8a` / `armeabi-v7a`) which is available in release bundles.
- Apps with anti-emulator, strict anti-cheat, or ARM-kernel checks may refuse to run.
- Check that the APK is not corrupted and that Android has enough free space.
- Install through the built-in APK installer, by double-clicking the APK, or by dragging it onto an OpenWsa window.

### Play Integrity or banking apps fail

OpenWsa Next runs Android in a virtual machine. Hardware-backed Play Integrity, SafetyNet, and some DRM (for example Widevine L1) guarantees cannot be made in this environment. That is a limitation of virtualization, not a setting you can usually fix.

## Magisk and root

### What is Magisk, and do I need it?

Magisk is an optional root solution for advanced users. It is only included in the `Magisk` and `GMS-Magisk` packages (and as boot images in `Boot-Tools`). If you do not specifically need root, choose a build without Magisk — everything else works the same.

### Zygisk is disabled

Zygisk is disabled by default, matching official Magisk behavior. Open Magisk → **Settings** → enable **Zygisk**, then restart OpenWsa Next.

### Magisk Manager is not installed

Magisk Manager v31.1 is installed automatically as a user app on the first boot of Magisk builds. If it is missing, confirm you are using a `Magisk` or `GMS-Magisk` package, or install the Magisk app manually from the official Magisk release.

### Can I re-lock the bootloader with Magisk installed?

**No.** Never re-lock the virtual bootloader while a custom, rooted, or Magisk-patched boot image is installed. Restore `stock_boot.img` first, then re-lock only if you need to. See [Flashing and recovery](FLASHING_AND_RECOVERY.md#bootloader-lock-state).

## Networking and bridges

### Android cannot see my LAN or smart devices

Local network access is blocked by default by Windows Filtering Platform isolation. Enable **OpenWsa Settings → Advanced → Bridging & sharing → Local network access** when an app needs LAN access, then disable it again when finished. See [Networking and bridges](NETWORKING_AND_BRIDGES.md).

### `/sdcard/Windows` is missing

Restart OpenWsa Next and wait for Android to finish booting. If it is still missing, inspect `C:\ProgramData\OpenWsaService\OpenWsaService.log` for VirtioFS mount errors and report the log.

### ADB cannot connect

ADB listens on `127.0.0.1:58526`. Run:

```powershell
adb connect 127.0.0.1:58526
adb devices
```

Make sure ADB is enabled in OpenWsa Settings. Do not expose port `58526` to untrusted networks.

### Bluetooth or Wi-Fi bridge not working

Use the built-in diagnostics:

```powershell
WsaClient.exe --self-test
WsaClient.exe --test-bridges
```

The host-side Bluetooth bridge (`vsock:22510`) and Wi-Fi bridge (`vsock:22511`) are implemented and verified on live hardware; guest-side Bluetooth and Wi-Fi integration is staged separately. Collect `%TEMP%\OpenWsaClient.log`, `%TEMP%\OpenWsaDeviceHost.log`, and `C:\ProgramData\OpenWsaService\OpenWsaService.log` before reporting. See [Networking and bridges](NETWORKING_AND_BRIDGES.md).

## Performance

### High memory usage or slow performance on 8–12 GB systems

Hyper-V shares memory between guests. Allocate 2–4 GB to OpenWsa Next on 8 GB systems, close heavy WSL2 or other VM workloads, and avoid running them at the same time. See [INSTALLATION.md](INSTALLATION.md#memory-and-wsl2).

### Shared folder or disk performance

Keep the extracted package and VHDX files on an SSD. Avoid placing `LocalCache` on removable or network drives. For heavy file transfers between Windows and Android, prefer the shared folder over copying into both sides.

### How do I back up or reset Android?

- **Back up apps and data:** copy the `LocalCache\userdata.vhdx` and `LocalCache\metadata.vhdx` files while OpenWsa Next is fully stopped.
- **Factory reset Android:** stop OpenWsa Next, delete `LocalCache\userdata.vhdx` and `LocalCache\metadata.vhdx`, then run `Run-Install.cmd` again to re-seed them. This erases all Android apps and data.
- **Back up the system before flashing:** Recovery snapshots partitions to `C:\ProgramData\OpenWsaService\rollback\latest\` automatically before writing.

## Diagnostics and reporting

### Where are the logs?

| Log | Location |
| :--- | :--- |
| Client (windows, display, input, audio, bridges) | `%TEMP%\OpenWsaClient.log` |
| Device host (frame routing, virtual devices) | `%TEMP%\OpenWsaDeviceHost.log` |
| Service (VM, disks, networking, boot) | `C:\ProgramData\OpenWsaService\OpenWsaService.log` |

You can also run the packaged diagnostic collector from the release folder:

```powershell
.\Collect-OpenWsa-Diag.ps1
```

### How do I report an issue?

Open an issue at [github.com/Open-Source-WSA/OpenWsa-Next/issues](https://github.com/Open-Source-WSA/OpenWsa-Next/issues) and include:

- OpenWsa Next version and package variant (for example `v2.3.0 GMS-Magisk`)
- Windows edition, build (`winver`), and architecture
- CPU, GPU model, and GPU driver version (`dxdiag`)
- RAM amount and virtualization setup
- Clear reproduction steps
- Relevant logs and screenshots

The [bug report template](https://github.com/Open-Source-WSA/OpenWsa-Next/issues/new/choose) asks for exactly these details.

### How do I report a security issue?

Do **not** open a public issue for a vulnerability. Use the private process in [SECURITY.md](../SECURITY.md) (GitHub Security Advisories). Include the affected version, a description, reproduction steps or a proof of concept, and any suggested mitigation.
