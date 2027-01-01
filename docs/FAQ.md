# FAQ and troubleshooting

This page collects common questions and fixes for **OpenWsa Next** on Windows 11 x64.

> **New to OpenWsa Next?** Start with the [plain-language guide](START_HERE.md) for a non-developer overview and glossary.

## General

### What is OpenWsa Next?

OpenWsa Next is an open-source Android 15 QPR2 (API 35) subsystem for Windows 11 x64. It runs Android in a Hyper-V-based virtual machine and integrates Android apps into the Windows desktop through native windows, shared folders, audio, input, notifications, and device bridges.

### Is OpenWsa Next a fork of Microsoft's Windows Subsystem for Android?

No. OpenWsa Next is an independent open-source project. It is not affiliated with, endorsed by, or sponsored by Microsoft Corporation, Google LLC, or Intel Corporation. Windows, Android, Google Play, Linux, Intel, Magisk, and other marks belong to their respective owners.

### Which Android version and architecture are supported?

The current baseline is **Android 15 QPR2 (API 35)** on **x86_64**, with a **Linux 6.6 LTS** guest kernel. ARM apps (`arm64-v8a` and `armeabi-v7a`) run through binary translation (Intel Houdini) in the release bundles.

### Does it work on Windows 10, ARM64 Windows, or 32-bit Windows?

No. The current host stack supports **Windows 11 x64 (build 22000 or later)** only. Windows 10, Windows on ARM, and 32-bit Windows hosts are not supported. ARM64 host support is a roadmap item.

## Installation and startup

### The installer fails or the VM does not start

Check the following:

1. **Virtualization is enabled** in firmware (Intel VT-x or AMD-V/SVM).
2. **Virtual Machine Platform** and **Hyper-V** are enabled in Windows Features, then reboot.
3. `Run-Install.cmd` was run as **administrator** from a permanent folder.
4. The extracted folder was not moved or renamed after installation. Re-run `Run-Install.cmd` from the new path if it was moved.
5. `userdata.vhdx` and `metadata.vhdx` exist in the package `LocalCache` directory. The installer seeds them when missing; re-run the installer if they are absent.

Verify Hyper-V status:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

### Error `0x80070002` on first boot

This means the initial writable disks were not copied into `LocalCache`. Run `Run-Install.cmd` again from the extracted folder. The current installer seeds `userdata.vhdx` and `metadata.vhdx` automatically. If you are on an older archive, download the current release or apply the hotfix described in [RELEASE_NOTES_v2.3.0.md](../RELEASE_NOTES_v2.3.0.md).

### Error `0xC0350005` (`ERROR_HV_INVALID_PARAMETER`)

Older v2.3.0 archives passed Intel-only `EnablePerfmonPmu` and `EnablePerfmonLbr` settings to Hyper-V, which some AMD and Intel systems reject. Download the current v2.3.0 build or later, or apply Hotfix Patch 1. The fixed service omits those flags.

### A console window flashes and closes

Check that **Virtual Machine Platform** is enabled, that virtualization is available in firmware, and that any third-party hypervisor (for example an older VMware installation) supports Hyper-V coexistence. Update or remove conflicting hypervisors.

### First boot is slow or appears stuck

First boot can take one to three minutes while Android initializes and syncs apps. Wait for the boot animation and setup to finish before restarting. If it does not complete after several minutes, collect logs and open an issue.

### SmartScreen warns about the installer or executables

Release host binaries are Authenticode-signed and timestamped. Verify the archive SHA-256 against `SHA256SUMS.txt` and check the signature as described in [INSTALLATION.md](INSTALLATION.md). If you built the project yourself, SmartScreen may warn because your build uses a different certificate.

## GPU and display

### Black window, distorted content, or flickering

1. Update your GPU driver.
2. In **OpenWsa Settings → Advanced → Bridging & sharing → Vulkan driver**, select **None** to fall back to OpenGL ES through ANGLE.
3. Try switching the GPU mode between **High performance** and **Power saving**.
4. Restart OpenWsa Next and test a single app.

See [GPU and display](GPU_AND_DISPLAY.md) for the compatibility matrix.

### Apps do not render properly on AMD Radeon or Intel Arc

AMD Radeon and Intel Arc are less tested than the verified NVIDIA GeForce and Intel UHD/Iris Xe baselines. Use current drivers, test with **Vulkan driver = None**, and report adapter details with logs.

### Window is blank after resizing

Some apps do not support Android Freeform windows or force fixed sizes/orientations. Check whether the same app renders correctly at its initial size. If the app supports resizing but content does not redraw, capture logs and report the app name and steps.

### Multi-monitor or mixed-DPI issues

Moving windows between monitors with different scale factors is supported but hardware/configuration dependent. Include your monitor layout, scaling values, and `dxdiag` output when reporting issues.

## Applications and Google services

### Which package should I install?

| Package | GMS | Magisk | Notes |
| :--- | :---: | :---: | :--- |
| `Stock` | No | No | Cleanest AOSP-style install |
| `GMS` | Yes | No | Minimal Play Store and Play Services |
| `Magisk` | No | Yes | Rooted, no Google services |
| `GMS-Magisk` | Yes | Yes | Google services plus root |
| `Boot-Tools` | — | — | Manual boot image and VHDX tools |
| `Addon-MinimalGMS` | Adds GMS | — | Recovery add-on for a Stock install |
| `Addon-RemoveGMS` | Removes GMS | — | Recovery add-on to restore no-GMS |

### Play Store is not available on Stock or Magisk builds

Only `GMS`, `GMS-Magisk`, and `Addon-MinimalGMS` include Google Play Store and Play Services. To add GMS to a Stock install, flash `Addon-MinimalGMS` through Recovery as described in [Flashing and recovery](FLASHING_AND_RECOVERY.md).

### Play Store language is English

Minimal GMS ships a lightweight base store. Sign in and allow Play Store to update its language resources. The host UI language is synced into Android on first boot, but Play Store localization may update separately.

### An APK fails to install

- Verify the APK supports `x86_64` or requires ARM translation (`arm64-v8a`/`armeabi-v7a`) available in release bundles.
- Apps with anti-emulator, strict anti-cheat, or ARM-kernel checks may refuse to run.
- Check that the APK is not corrupted and that Android has enough free space.
- Install through the built-in APK installer, by double-clicking the APK, or by dragging it onto an OpenWsa window.

### Play Integrity or banking apps fail

OpenWsa Next runs Android in a virtual machine. Hardware-backed Play Integrity, SafetyNet, and some DRM (for example Widevine L1) guarantees cannot be made in this environment.

## Magisk and root

### Zygisk is disabled

Zygisk is disabled by default, matching official Magisk behavior. Open Magisk → **Settings** → enable **Zygisk**, then restart OpenWsa Next.

### Magisk Manager is not installed

Magisk Manager v31.1 is installed automatically as a user app on first boot of Magisk builds. If it is missing, confirm you are using a Magisk or GMS-Magisk package, or install the Magisk app manually from the official Magisk release.

### Can I re-lock the bootloader with Magisk installed?

No. Never re-lock the virtual bootloader while a custom, rooted, or Magisk-patched boot image is installed. Restore `stock_boot.img` first, then re-lock only if you need to.

## Networking and bridges

### Android cannot see my LAN or smart devices

Local network access is blocked by default by Windows Filtering Platform isolation. Enable **OpenWsa Settings → Advanced → Bridging & sharing → Local network access** when an app needs LAN access, then disable it again when finished.

### /sdcard/Windows is missing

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

Collect `%TEMP%\OpenWsaClient.log`, `%TEMP%\OpenWsaDeviceHost.log`, and `C:\ProgramData\OpenWsaService\OpenWsaService.log` before reporting. See [Networking and bridges](NETWORKING_AND_BRIDGES.md).

## Performance

### High memory usage or slow performance on 8–12 GB systems

Hyper-V shares memory between guests. Allocate 2–4 GB to OpenWsa Next on 8 GB systems, close heavy WSL2 or other VM workloads, and avoid running them at the same time. See [INSTALLATION.md](INSTALLATION.md).

### Shared folder or disk performance

Keep the extracted package and VHDX files on an SSD. Avoid placing `LocalCache` on removable or network drives.

## Diagnostics and reporting

### Where are the logs?

| Log | Location |
| :--- | :--- |
| Client | `%TEMP%\OpenWsaClient.log` |
| Device host | `%TEMP%\OpenWsaDeviceHost.log` |
| Service | `C:\ProgramData\OpenWsaService\OpenWsaService.log` |

You can also run the packaged diagnostic collector:

```powershell
.\Collect-OpenWsa-Diag.ps1
```

### How do I report an issue?

Open an issue at [github.com/Open-Source-WSA/OpenWsa-Next/issues](https://github.com/Open-Source-WSA/OpenWsa-Next/issues) and include:

- OpenWsa Next version and package variant
- Windows edition, build (`winver`), and architecture
- CPU, GPU model, and GPU driver version (`dxdiag`)
- RAM amount and virtualization setup
- Clear reproduction steps
- Relevant logs and screenshots

For security vulnerabilities, follow [SECURITY.md](../SECURITY.md) instead of opening a public issue.
