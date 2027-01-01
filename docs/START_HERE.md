# Start here: OpenWsa Next in plain language

This page explains **OpenWsa Next** without assuming you are a developer. If you just want to know what it is, whether it is safe, and how to get started, read this first.

## What is OpenWsa Next?

**OpenWsa Next** lets you run Android apps on a Windows 11 PC in normal, resizable Windows desktop windows, next to your Windows apps.

Think of it as a small Android computer running safely inside Windows:

- Windows stays in charge of your desktop, display, audio, and files.
- Android runs inside a lightweight virtual machine (a separate, contained computer managed by Windows Hyper-V).
- Each Android app gets its own Windows window instead of appearing inside a phone-shaped screen.
- You can copy files through a shared folder, use your Windows keyboard and clipboard, and keep using your normal Windows desktop.

It is built for **Windows 11 x64** and includes **Android 15 QPR2 (API 35)** with a **Linux 6.6 LTS** kernel in a lightweight virtual machine.

> **Important:** OpenWsa Next is an independent open-source project. It is not affiliated with, endorsed by, or sponsored by Microsoft, Google, Intel, or Amazon.

## What can I do with it?

- Run Android apps in their own Windows windows.
- Drag to resize an app window smoothly while the app keeps running.
- Choose which graphics card (GPU) renders Android apps.
- Share files between Windows and Android through the shared folder (`/sdcard/Windows`).
- Use your Windows keyboard, clipboard, audio devices, and notifications with Android apps.
- Optionally install Google Play services (GMS) or root access with Magisk.
- Use the built-in bootloader, recovery, and `fastbootd` to repair or customize the system, including flashing custom ROM packages.

## What do I need?

| Requirement | Details |
| :--- | :--- |
| **Windows** | Windows 11 x64, build 22000 (22H2) or later |
| **Virtualization** | Intel VT-x or AMD-V enabled in firmware, plus **Virtual Machine Platform** / **Hyper-V** enabled in Windows |
| **Memory** | 8 GB minimum; 16 GB or more recommended |
| **Graphics** | Direct3D 11 / WDDM 2.0+ GPU with current drivers |
| **Storage** | 6 GB free minimum; 15 GB or more on an SSD recommended |
| **Not supported** | Windows 10, 32-bit Windows, ARM64 Windows (Windows on ARM) |

If you are unsure whether virtualization is enabled, run this in PowerShell:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

## Which download should I choose?

The baseline release is **v2.3.0**. Release archives are listed on the [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) page.

| If you want… | Choose |
| :--- | :--- |
| A clean Android experience without Google services | **Stock** |
| Google Play Store and Play Services, no root | **GMS** (recommended for most people) |
| Root access with Magisk, no Google services | **Magisk** (for advanced users) |
| Google services and root access | **GMS + Magisk** (for advanced users) |
| Only boot images and kernel files for manual repair | **Boot-Tools** |
| Add GMS to a Stock install without reinstalling | **Addon-MinimalGMS** |
| Remove GMS from a GMS install without reinstalling | **Addon-RemoveGMS** |

- **GMS** means Google Mobile Services: Google Play Store and the services many Android apps expect.
- **Magisk** is a root solution for advanced users. If you do not specifically need root, choose a build without Magisk.

Always verify your download against `SHA256SUMS.txt` — see [Installation](INSTALLATION.md) for the exact command.

## Install in four steps

1. Download the package you want and verify its SHA-256 checksum.
2. Extract the ZIP to a **permanent folder** (for example `D:\OpenWSA`). Do not move or rename it after installing.
3. Right-click **`Run-Install.cmd`** and choose **Run as administrator** (or accept the administrator prompt). The installer handles certificate trust, package registration, and first-run setup.
4. Wait for the first boot to finish — it can take one to three minutes.

> **Magisk users:** never re-lock the bootloader while a Magisk-patched boot image is installed. Zygisk is disabled by default; enable it in Magisk → Settings and restart OpenWsa Next if you need it.

For detailed requirements, updates, and clean uninstall steps, read the [Installation guide](INSTALLATION.md).

## Everyday tasks

| Task | How |
| :--- | :--- |
| **Install an Android app** | Double-click an APK, drag it onto an OpenWsa window, or use the built-in APK installer. |
| **Switch window size or position** | Drag window edges or use the normal Windows controls. App windows resize live without restarting the app. |
| **Share files with Android** | Use `/sdcard/Windows` in Android — it maps to your Windows user folder. |
| **Change language, GPU, or memory** | Open **OpenWsa Settings**. The UI supports 8 languages plus Follow Windows. |
| **Reach the internet** | Works out of the box. Local network access (smart devices, casting, local servers) is off by default for safety; enable **Advanced → Bridging & sharing → Local network access** only when needed. |
| **Go to Recovery or Bootloader** | Use the boot menu, `OpenWsaRecovery.exe`, or ADB as described in [Flashing and recovery](FLASHING_AND_RECOVERY.md). |
| **Update or roll back** | Follow [Installation](INSTALLATION.md) for normal updates, or use Recovery rollback for boot/ROM changes. |
| **Uninstall** | Follow the clean uninstall steps in [Installation](INSTALLATION.md). |

## Is it safe?

OpenWsa Next is designed with safety and transparency in mind:

- **Open source:** the host and guest integration code is public under the Apache License 2.0.
- **Signed releases:** official v2.3.0 host binaries are Authenticode-signed and timestamped. See [Security](../SECURITY.md).
- **Network isolation by default:** Android can reach the internet, but cannot talk to your Windows host or local network unless you turn on Local network access.
- **Optional risky features are opt-in:** Google services and Magisk root are only present in the packages that include them. Local network access and manual network changes are user-controlled.
- **Built-in rollback:** the flasher keeps rollback snapshots before changing partitions. See [Flashing and recovery](FLASHING_AND_RECOVERY.md).

**Things that may not work in a virtual machine:** hardware-backed Play Integrity (used by some banking and DRM apps) and Widevine L1 are not guaranteed. Some games with strict anti-cheat or anti-emulator checks may refuse to run. This is a limitation of running Android in a virtual machine, not a bug you can usually fix with settings.

## Common words explained

| Word | Simple meaning |
| :--- | :--- |
| **Virtual machine (VM)** | A contained computer running inside Windows. If something goes wrong inside Android, your Windows desktop is still separate. |
| **Hyper-V** | Microsoft's built-in virtualization feature that OpenWsa Next uses to run the Android VM. |
| **Image / ROM** | The Android system files. "Flashing" an image means installing those files. |
| **VHDX** | Virtual hard disk files. OpenWsa Next stores the Android partitions in these files. |
| **ADB** | Android Debug Bridge — a tool for advanced users to communicate with Android from a PC. |
| **Fastboot / `fastbootd`** | A low-level mode for writing system images and boot images to a device. |
| **GMS** | Google Mobile Services (Play Store, Play Services). Optional. |
| **Magisk** | An optional root solution for advanced users. |
| **Recovery** | A built-in repair environment for installing updates, add-ons, or restoring a previous system. |

## Where to get help

- **Common problems and fixes:** [FAQ and troubleshooting](FAQ.md)
- **Full documentation map:** [Documentation index](README.md)
- **Report a problem:** [Open an issue](https://github.com/Open-Source-WSA/OpenWsa-Next/issues) and include your Windows version, GPU, OpenWsa Next package, steps to reproduce, and logs.
- **Security issue:** report it privately using [SECURITY.md](../SECURITY.md).

## For developers and builders

Once you are comfortable with the basics, explore:

- [Architecture](ARCHITECTURE.md) — how the Windows host and Android guest fit together
- [Building from source](BUILDING.md) — build the host, guest components, kernel, and release packages
- [Custom ROM guide](CUSTOM_ROM_GUIDE.md) — package Android system images in the `openwsa-rom-v1` format
- [Contributing](../CONTRIBUTING.md) — how to propose changes and add UI languages
- [Source inventory](../SOURCE_INVENTORY.md) — repository modules and code statistics
