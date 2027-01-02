---
description: "Answers to common Open WSA Next questions: Windows 11 support, startup errors, GPU fixes, Play Store and GMS, Magisk, networking, and performance."
---

# FAQ and troubleshooting

**Real questions from people setting up and using Open WSA Next, with direct answers and fixes.** Scan the headings, or jump to the section you need.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

> [!TIP]
> New to Open WSA Next? Start with [Start here](START_HERE.md) for a plain-language overview, then come back here when something specific comes up. Unfamiliar word? Check the [Glossary](GLOSSARY.md).

**Jump to:** [General](#general) · [Installation and startup](#installation-and-startup) · [GPU and display](#gpu-and-display) · [Applications and Google services](#applications-and-google-services) · [Magisk and root](#magisk-and-root) · [Networking and bridges](#networking-and-bridges) · [Performance](#performance) · [Diagnostics and reporting](#diagnostics-and-reporting) · [HTML and CSS in this guide](#html-and-css-in-this-guide)

**Fast answers:**

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Install fails?</h3>
      <p>Check <code>0x80070002</code> (missing writable disks) and <code>0xC0350005</code> (Intel-only PMU/LBR flags) in <a href="#installation-and-startup">Installation and startup</a>.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Black window?</h3>
      <p>Set <strong>Vulkan driver → None</strong>, update your GPU driver, and test both GPU modes. Details in <a href="#gpu-and-display">GPU and display</a>.</p>
    </td>
  </tr>
</table>

---

## General

### What is Open WSA Next?

Open WSA Next is an open-source **Android 15 QPR2 (API 35)** subsystem for **Windows 11 x64**. It runs Android in a Hyper-V-based virtual machine and presents each Android app as a native Windows desktop window, with shared folders, clipboard, audio, notifications, input, and device bridges. See [Start here](START_HERE.md) or [Architecture](ARCHITECTURE.md).

### Is Open WSA Next free, and who maintains it?

Yes. Original source code, scripts, and documentation are licensed under the **Apache License 2.0**. The project is maintained by **ITS Engineer** ([@itsengineer](https://github.com/itsengineer)) under the **Open-Source-WSA** organization. Some optional binaries in release archives have their own licenses — see [THIRD_PARTY_LICENSES.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/THIRD_PARTY_LICENSES.md).

### Is Open WSA Next a fork of Microsoft's Windows Subsystem for Android?

No. Open WSA Next is an independent open-source project with its own host stack, bootloader, recovery, and release tooling. It is **not affiliated with, endorsed by, or sponsored by Microsoft Corporation, Google LLC, or Intel Corporation**. Windows, Android, Google Play, Linux, Intel, Magisk, and other marks belong to their respective owners.

### Which Android version and architecture are supported?

The current baseline is **Android 15 QPR2 (API 35)** on **x86_64**, with a **Linux 6.6 LTS** guest kernel. ARM apps (`arm64-v8a` and `armeabi-v7a`) run through binary translation (Intel Houdini) in the release bundles. The host is **Windows 11 x64** with a C++20 / WinUI 3 stack.

### Does it work on Windows 10, ARM64 Windows, or 32-bit Windows?

**No.** The current host stack supports **Windows 11 x64 (build 22000 or later)** only. Windows 10, Windows on ARM (ARM64), and 32-bit Windows hosts are not supported. ARM64 host support is a roadmap item.

| Host | Supported in v2.3.0? | Why |
| :--- | :---: | :--- |
| Windows 11 x64, build 22000+ | **Yes** | The only supported host |
| Windows 10 x64 | **No** | Host stack targets Windows 11 APIs and packaging |
| Windows 11 ARM64 | **No** (roadmap item) | The host binaries are x64; ARM64 host support is planned/research |
| 32-bit Windows | **No** | All host binaries are x64 |

### How is Open WSA Next different from emulators or community WSA repacks?

- **Compared with emulators** like BlueStacks or LDPlayer: Open WSA Next is open source, focuses on making Android apps behave like Windows apps (per-app windows, live resize, VirtioFS share, Windows Hello, TSF input, notifications), and isolates the network by default. Emulators are still a better fit for some games with anti-cheat; see the [organization profile comparison](https://github.com/Open-Source-WSA).
- **Compared with WSA repacks**: Open WSA Next does not ship Microsoft's closed-source host. It replaces it with an open host stack on a newer Android baseline (Android 15 QPR2), with multi-GPU zero-copy rendering, built-in OTA/ROM tooling, and a modern multi-language settings app.
- **Compared with Linux runtimes** like Waydroid: Open WSA Next is Windows-native and does not need a Linux desktop environment.

### Do I need a Google account?

No. **Stock** and **Magisk** packages include no Google services at all and work completely without an account. If you choose a **GMS** package, you can skip signing in — Play Store simply stays unused until you do.

### Does it work offline?

Yes. Android boots and local apps run without an internet connection. Internet is only needed to sign in to Google services, download apps, or use online features of individual apps.

### Why is the download about 1.3 GB?

The archive contains the Windows host binaries, the Android 15 system images (packed as VHDX disks), the Linux kernel, and the boot images. GMS and Magisk variants add their respective components. The `Boot-Tools` archive (about 100 MB) contains only boot images, VHDX files, and the kernel.

### Where can I download the v2.3.0 packages?

They are being prepared for upload to the repository's [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page. The package names and sizes are listed in the [v2.3.0 release notes](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md) so you can recognise the right archives as soon as they appear.

---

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

<details>
<summary><strong>Find the package's LocalCache folder</strong></summary>

```powershell
$pkg = Get-AppxPackage OpenWsa.AndroidSubsystem
$cache = Join-Path $env:LOCALAPPDATA "Packages\$($pkg.PackageFamilyName)\LocalCache"
Get-ChildItem $cache | Select-Object Name, Length, LastWriteTime
```

You should see `userdata.vhdx` and `metadata.vhdx` (and a `SharedTemp` folder). If the disks are missing, run `Run-Install.cmd` again as administrator.

</details>

### Error `0x80070002` on first boot

This means the initial writable disks were not copied into `LocalCache`. Run `Run-Install.cmd` again from the extracted folder — the current installer seeds `userdata.vhdx` and `metadata.vhdx` automatically. If you are on an older archive, download the current release or apply the hotfix described in [RELEASE_NOTES_v2.3.0.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md).

### Error `0xC0350005` (`ERROR_HV_INVALID_PARAMETER`)

Initial v2.3.0 archives passed Intel-only `EnablePerfmonPmu` and `EnablePerfmonLbr` settings to Hyper-V, which some AMD and Intel systems reject. Download the current v2.3.0 build (or later), or apply Hotfix Patch 1 — the fixed service omits those flags. See [RELEASE_NOTES_v2.3.0.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md).

### A console window flashes and closes

Check that **Virtual Machine Platform** is enabled, that virtualization is available in firmware, and that any third-party hypervisor (for example an older VMware installation) supports Hyper-V coexistence. Update or remove conflicting hypervisors, then try again.

### First boot is slow or appears stuck

First boot can take **one to three minutes** while Android initializes and syncs apps. Wait for the boot animation and setup to finish before restarting. If it still has not completed after several minutes, collect logs and open an issue.

### SmartScreen warns about the installer or executables

Release host binaries are Authenticode-signed and timestamped, but they use the project's own certificate (`CN=OpenWsa`), which Windows does not know by default. Verify the archive SHA-256 against `SHA256SUMS.txt`, then check the signature as described in [INSTALLATION.md](INSTALLATION.md#verify-the-signature). If you built the project yourself, SmartScreen will warn because your build uses a different certificate.

### Where are my files stored? Can I move the folder?

Everything lives in the folder you extracted (for example `D:\OpenWSA`). Your Android data is inside the package's `LocalCache\userdata.vhdx` and `metadata.vhdx`. You can move the folder only if you re-run `Run-Install.cmd` from the new location afterwards — otherwise package registration and shortcuts break.

| What | Where | Safe to delete? |
| :--- | :--- | :--- |
| Program files | Extracted folder (e.g. `D:\OpenWSA`) | Only when uninstalling |
| Android apps and data | `%LOCALAPPDATA%\Packages\OpenWsa.AndroidSubsystem_*\LocalCache\userdata.vhdx` | **No** — this is your Android data |
| Android metadata | `…\LocalCache\metadata.vhdx` | **No** — keep with userdata |
| Shared scratch | `…\LocalCache\SharedTemp` | Contents can be cleared while stopped |
| Rollback snapshots | `C:\ProgramData\OpenWsaService\rollback\latest\` | Managed by Recovery — do not edit by hand |
| Service log | `C:\ProgramData\OpenWsaService\OpenWsaService.log` | Yes (recreated) |

---

## GPU and display

### Black window, distorted content, or flickering

1. Update your GPU driver.
2. In **OpenWsa Settings → Advanced → Bridging & sharing → Vulkan driver**, select **None** to fall back to OpenGL ES through ANGLE.
3. Try switching the GPU mode between **High performance** and **Power saving**.
4. Restart Open WSA Next and test a single app.

Still stuck? See [GPU and display](GPU_AND_DISPLAY.md#known-graphics-issues-and-mitigations) for the full checklist.

### Apps do not render properly on AMD Radeon or Intel Arc

AMD Radeon and Intel Arc are less tested than the verified NVIDIA GeForce and Intel UHD/Iris Xe baseline. Use current drivers, test with **Vulkan driver = None**, and report the adapter details together with logs. Open issues are tracked in the [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md).

### Window is blank after resizing

Some apps do not support Android Freeform windows or force fixed sizes and orientations. Check whether the same app renders correctly at its initial size. If it supports resizing but content does not redraw, capture logs and report the app name and steps.

### Multi-monitor or mixed-DPI issues

Moving windows between monitors with different scale factors is supported but hardware- and configuration-dependent. When reporting, include your monitor layout, scaling values, and `dxdiag` output.

### Why doesn't resizing the window restart the app?

The virtual display is created once at the monitor's maximum size; resizing only moves the DirectComposition clip rectangle and sends new bounds to Android Freeform, which reflows in place. See [GPU and display § Why resizing never restarts the app](GPU_AND_DISPLAY.md#why-resizing-never-restarts-the-app).

The comment in [`src/Client/DisplayHost.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Client/DisplayHost.cpp) describes that live-drag path directly:

```cpp
// Live 144Hz border dragging: lock-free 1:1 hardware SetClip + 40Hz (25ms) pure
// Freeform UpdateAndroidWindow reflow (ZERO display hotplug, ZERO ResizeBuffers!).
```

---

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

**If you are still unsure:** pick **GMS** if you want the Play Store; pick **Stock** if you do not want Google software. You can add or remove GMS later with a Recovery add-on. Advanced users who specifically need root pick **GMS-Magisk** (or **Magisk** without Google services). The exact archive names and sizes are in [Start here § Which download should I choose?](START_HERE.md#which-download-should-i-choose).

### Play Store is not available on Stock or Magisk builds

Only `GMS`, `GMS-Magisk`, and `Addon-MinimalGMS` include Google Play Store and Play Services. To add GMS to a Stock install, flash `Addon-MinimalGMS` through Recovery as described in [Flashing and recovery](FLASHING_AND_RECOVERY.md#install-recovery-add-ons).

### Play Store opens in English

Minimal GMS ships a lightweight base store. Sign in and allow Play Store to update its language resources. The host UI language is synced into Android on first boot, but Play Store localization updates separately.

### An APK fails to install

- Verify the APK supports `x86_64`, or needs ARM translation (`arm64-v8a` / `armeabi-v7a`) which is available in release bundles.
- Apps with anti-emulator, strict anti-cheat, or ARM-kernel checks may refuse to run.
- Check that the APK is not corrupted and that Android has enough free space.
- Install through the built-in APK installer, by double-clicking the APK, or by dragging it onto an Open WSA Next window.

### Play Integrity or banking apps fail

Open WSA Next runs Android in a virtual machine. Hardware-backed Play Integrity, SafetyNet, and some DRM (for example Widevine L1) guarantees cannot be made in this environment. That is a limitation of virtualization, not a setting you can usually fix.

> [!NOTE]
> ARM-only banking apps may also fail for a second reason: they run through binary translation, and some apps detect or reject translated environments. Neither limitation is specific to Open WSA Next — any VM-based or translated Android environment faces them.

---

## Magisk and root

### What is Magisk, and do I need it?

Magisk is an optional root solution for advanced users. It is only included in the `Magisk` and `GMS-Magisk` packages (and as boot images in `Boot-Tools`). If you do not specifically need root, choose a build without Magisk — everything else works the same.

### Zygisk is disabled

Zygisk is disabled by default, matching official Magisk behavior. Open Magisk → **Settings** → enable **Zygisk**, then restart Open WSA Next.

### Magisk Manager is not installed

Magisk Manager v31.1 is installed automatically as a user app on the first boot of Magisk builds. If it is missing, confirm you are using a `Magisk` or `GMS-Magisk` package, or install the Magisk app manually from the official Magisk release.

### Can I re-lock the bootloader with Magisk installed?

**No.** Never re-lock the virtual bootloader while a custom, rooted, or Magisk-patched boot image is installed. Restore `stock_boot.img` first, then re-lock only if you need to. See [Flashing and recovery](FLASHING_AND_RECOVERY.md#bootloader-lock-state).

---

## Networking and bridges

### Android cannot see my LAN or smart devices

Local network access is blocked by default by Windows Filtering Platform isolation. Enable **OpenWsa Settings → Advanced → Bridging & sharing → Local network access** when an app needs LAN access, then disable it again when finished. See [Networking and bridges](NETWORKING_AND_BRIDGES.md).

### `/sdcard/Windows` is missing

Restart Open WSA Next and wait for Android to finish booting. If it is still missing, inspect `C:\ProgramData\OpenWsaService\OpenWsaService.log` for VirtioFS mount errors and report the log.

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

### Why do Android apps not see my Bluetooth devices or Wi-Fi networks yet?

Because the guest-side integration is **planned** (Stage 1F of the [Bluetooth and Wi-Fi bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md)). In v2.3.0, Android's Bluetooth stack uses the AOSP simulated HAL and the `virt_wifi` interface is present but not yet fed with host scan results. The host bridges are already available and testable from Windows.

### Is my PC reachable from Android?

No — not by default. WFP isolation blocks both Android → host and host → Android traffic except DNS, the SystemUI bridge port `58532`, and the loopback ADB relay. Files move through the shared folder (VirtioFS), not through IP networking.

---

## Performance

### High memory usage or slow performance on 8–12 GB systems

Hyper-V shares memory between guests. Allocate 2–4 GB to Open WSA Next on 8 GB systems, close heavy WSL2 or other VM workloads, and avoid running them at the same time. See [INSTALLATION.md](INSTALLATION.md#memory-and-wsl2).

### Shared folder or disk performance

Keep the extracted package and VHDX files on an SSD. Avoid placing `LocalCache` on removable or network drives. For heavy file transfers between Windows and Android, prefer the shared folder over copying into both sides.

### How do I back up or reset Android?

- **Back up apps and data:** copy the `LocalCache\userdata.vhdx` and `LocalCache\metadata.vhdx` files while Open WSA Next is fully stopped.
- **Factory reset Android:** stop Open WSA Next, delete `LocalCache\userdata.vhdx` and `LocalCache\metadata.vhdx`, then run `Run-Install.cmd` again to re-seed them. This erases all Android apps and data.
- **Back up the system before flashing:** Recovery snapshots partitions to `C:\ProgramData\OpenWsaService\rollback\latest\` automatically before writing.

```powershell
# Back up Android data (run while Open WSA Next is stopped)
$pkg = Get-AppxPackage OpenWsa.AndroidSubsystem
$cache = Join-Path $env:LOCALAPPDATA "Packages\$($pkg.PackageFamilyName)\LocalCache"
$backup = "D:\Backups\OpenWsa-$(Get-Date -Format yyyyMMdd-HHmm)"
New-Item -ItemType Directory -Force -Path $backup | Out-Null
Copy-Item (Join-Path $cache "userdata.vhdx") $backup -Force
Copy-Item (Join-Path $cache "metadata.vhdx") $backup -Force
Get-ChildItem $backup | Select-Object Name, Length
```

> [!WARNING]
> Copying `userdata.vhdx` while the VM is running can capture a torn, inconsistent disk image. Stop Open WSA Next first.

---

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

Open an issue at [github.com/Open-Source-WSA/Open-WSA-Next/issues](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) and include:

- Open WSA Next version and package variant (for example `v2.3.0 GMS-Magisk`)
- Windows edition, build (`winver`), and architecture
- CPU, GPU model, and GPU driver version (`dxdiag`)
- RAM amount and virtualization setup
- Clear reproduction steps
- Relevant logs and screenshots

The [bug report template](https://github.com/Open-Source-WSA/Open-WSA-Next/issues/new/choose) asks for exactly these details.

### How do I report a security issue?

Do **not** open a public issue for a vulnerability. Use the private process in [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md) (GitHub Security Advisories). Include the affected version, a description, reproduction steps or a proof of concept, and any suggested mitigation.

---

## HTML and CSS in this guide

Good FAQs are collapsible. GitHub renders the native `<details>` widget without any CSS, and the answers inside can hold Markdown paragraphs, lists, and code when blank lines separate the HTML tags from the content. This live example is a reusable FAQ item:

<details>
<summary><strong>How do I check whether my GPU is supported?</strong></summary>

<p>Open <code>dxdiag</code> from the <kbd>Win</kbd>+<kbd>R</kbd> Run dialog and look at the <strong>Display</strong> tab for the adapter name and driver version. NVIDIA GeForce and Intel UHD / Iris Xe are the verified baseline; AMD Radeon and Intel Arc are community-tested.</p>

```powershell
Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion
```

</details>

**The HTML source of that FAQ item:**

```html
<details>
<summary><strong>How do I check whether my GPU is supported?</strong></summary>

<p>Open <code>dxdiag</code> from the <kbd>Win</kbd>+<kbd>R</kbd> Run dialog and look at the <strong>Display</strong> tab for the adapter name and driver version.</p>

```powershell
Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion
```

</details>
```

**Optional CSS for a styled FAQ disclosure in your own renderer** (fenced `css`; GitHub strips `<style>` and inline styles, so `details`/`summary` keep their native look there and on the Jekyll docs website):

```css
.ow-faq-item {
  margin: 12px 0;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--grad-card-soft);
  overflow: hidden;
}

.ow-faq-item > summary {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  cursor: pointer;
  list-style: none;
  color: var(--text-strong);
  font-weight: 600;
  font-size: 0.94rem;
}

.ow-faq-item > summary::-webkit-details-marker { display: none; }

.ow-faq-item > summary::before {
  content: "+";
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 7px;
  background: var(--chip-bg);
  color: var(--accent-bright);
  font-family: var(--font-mono);
  font-weight: 700;
}

.ow-faq-item[open] > summary::before { content: "−"; }

.ow-faq-item__body {
  padding: 0 16px 14px;
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.65;
}

.ow-faq-item__body code {
  color: var(--accent-bright);
  font-family: var(--font-mono);
  font-size: 0.86em;
}
```

> [!NOTE]
> **GitHub renders:** `<details>`, `<summary>`, the default disclosure triangle, and all Markdown inside the body (when blank lines are present). **GitHub strips:** the `.ow-faq-item` classes, the `+`/`−` indicator, and the card styling. For the complete component reference, see [DOCS_COMPONENTS.md](DOCS_COMPONENTS.md).

---

## Still stuck?

```mermaid
flowchart TD
    A["Problem"] --> B{"Which area?"}
    B -->|Starts but wrong graphics| C["GPU and display screenshot / dxdiag"]
    B -->|Will not start| D["OpenWsaService.log + systeminfo Hyper-V"]
    B -->|Network or LAN| E["OpenWsaService.log WFP filters + LAN switch state"]
    B -->|Install or update| F["Installer output + LocalCache contents"]
    B -->|Flashing or recovery| G["Recovery screen + fastboot getvar all"]
    C --> H["Collect logs with Collect-OpenWsa-Diag.ps1"]
    D --> H
    E --> H
    F --> H
    G --> H
    H --> I["Open an issue with environment details + logs"]
```

- [Installation § Troubleshooting](INSTALLATION.md#troubleshooting)
- [Flashing and recovery § Troubleshooting](FLASHING_AND_RECOVERY.md#troubleshooting)
- [GPU and display § Known graphics issues](GPU_AND_DISPLAY.md#known-graphics-issues-and-mitigations)
- [Networking and bridges § Troubleshooting](NETWORKING_AND_BRIDGES.md#troubleshooting)
- [Open an issue](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) · [Report a vulnerability privately](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md)
- [PTPDA](PTPDA.md) — the documentation architecture this page follows
