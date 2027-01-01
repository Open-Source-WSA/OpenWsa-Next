# Start here: OpenWsa Next in plain language

**Who this is for:** anyone who wants to run Android apps on a Windows PC and would rather not read source code first. No developer background is assumed.

**What you will get from this page:** what OpenWsa Next is, whether your PC can run it, which download to pick, how to install it, what you can do on day one, how safe it is, and where to go when something misbehaves.

---

## What is OpenWsa Next?

**OpenWsa Next lets you run Android apps on your Windows 11 PC in ordinary, resizable desktop windows** — right next to the Windows apps you already use.

Think of it as a small Android computer running safely inside Windows:

- **Windows stays in charge** of your desktop, monitors, keyboard, sound, and files.
- **Android runs inside a lightweight virtual machine** (a contained computer managed by Hyper-V, the virtualization feature built into Windows). If something goes wrong inside Android, your Windows desktop is unaffected.
- **Every Android app gets its own Windows window** — with a title bar, a taskbar button, and Alt+Tab — instead of living inside a phone-shaped screen.
- **You can drag any window to any size.** The app reflows while you drag; it does not restart.
- **Windows and Android share things** — your clipboard, your keyboard, your notifications, and a shared folder where both sides can read and write files.

Under the hood it is an independent, open-source **Android 15 QPR2 (API 35)** system with a **Linux 6.6 LTS** kernel. You do not need to understand that to use it, but it is why the project can be audited, modified, and extended by anyone.

> [!NOTE]
> OpenWsa Next is an independent community project. It is **not affiliated with, endorsed by, or sponsored by Microsoft, Google, or Intel**. Android, Google Play, Windows, and other names belong to their respective owners.

## What can I do with it?

| I want to… | How OpenWsa Next helps |
| :--- | :--- |
| **Run Android-only apps on my PC** | Install the APK by double-clicking it, dragging it onto an OpenWsa window, or using the built-in installer. |
| **Use apps like normal Windows programs** | Every app is a real desktop window: resize it, move it to another monitor, snap it, Alt+Tab to it. |
| **Resize a window without the app freezing or restarting** | Live resize is built in: the app reflows in place instead of reloading its screen. |
| **Choose which graphics card does the work** | Pick high performance (discrete GPU), power saving (integrated GPU), or a specific adapter in Settings. |
| **Move files between Windows and Android** | Use the shared folder: Android sees your Windows user folder at `/sdcard/Windows`. |
| **Type with my Windows keyboard and paste from Windows** | A native Windows text-input bridge handles keyboard, clipboard, and text composition. |
| **Get Android notifications and media controls** | Notifications, media controls, taskbar volume, and theme color are bridged to Windows. |
| **Have Google Play, or not** | Download a **GMS** package if you want Play Store and Play Services; download **Stock** if you don't. |
| **Have root access, or not** | Download a **Magisk** package only if you specifically need root. |
| **Repair, customize, or replace the Android system** | The built-in bootloader, recovery, and `fastbootd` let you flash boot images, install add-ons, and write custom ROM packages — with automatic rollback. |

## What do I need?

| Requirement | Details |
| :--- | :--- |
| **Windows** | Windows 11 x64, build 22000 (22H2) or later. |
| **Virtualization** | Intel VT-x or AMD-V enabled in your PC's firmware, plus **Virtual Machine Platform** / **Hyper-V** turned on in Windows. |
| **Memory** | 8 GB minimum; 16 GB or more recommended. OpenWsa Next uses 2–4 GB on an 8 GB machine, 4–6 GB on larger machines. |
| **Graphics** | A Direct3D 11 / WDDM 2.0+ graphics card with current drivers. Intel UHD + NVIDIA GeForce is the verified baseline; AMD Radeon and Intel Arc work but are less tested. |
| **Storage** | 6 GB free minimum; 15 GB or more on an SSD is recommended. |
| **Not supported** | Windows 10, 32-bit Windows, and ARM64 Windows (Windows on ARM). |

**How to check virtualization.** Open PowerShell and run:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

- If you see **"A hypervisor has been detected"** or **"Virtualization Enabled In Firmware: Yes"**, you are probably ready.
- If it says **"Virtualization Enabled In Firmware: No"**, virtualization is switched off in your BIOS/UEFI settings. Turn on Intel VT-x or AMD-V (often called SVM) there.
- If the Hyper-V features are not enabled, open **Turn Windows features on or off**, tick **Virtual Machine Platform** and **Hyper-V**, then restart your PC.

> [!TIP]
> Not sure whether your PC is supported? Check the Windows edition first: press `Win+R`, type `winver`, and press Enter. You need Windows 11 and a 64-bit (`x64`) PC.

## Which download should I choose?

The current release is **v2.3.0**. Everything is on the repository's [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) page.

| If you want… | Choose this package |
| :--- | :--- |
| A clean Android experience without Google services | **`OpenWSA-v2.3.0-Stock-x64.zip`** |
| Google Play Store and Play Services, no root | **`OpenWSA-v2.3.0-GMS-x64.zip`** — recommended for most people |
| Root access with Magisk, no Google services | **`OpenWSA-v2.3.0-Magisk-x64.zip`** — advanced users |
| Google services and root access | **`OpenWSA-v2.3.0-GMS-Magisk-x64.zip`** — advanced users |
| Only boot images and kernel files for manual repair | **`OpenWSA-v2.3.0-Boot-Tools-x64.zip`** |
| Add Google services to a Stock install without reinstalling | **`OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip`** (flashed in Recovery) |
| Remove Google services from a GMS install without reinstalling | **`OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip`** (flashed in Recovery) |

A few words you will see in the package names:

- **GMS** means Google Mobile Services: Google Play Store, Google Play Services, and supporting Google services. It is a *minimal* set: Play Store and Play Services, not every Google app. It is only present in the packages that say GMS.
- **Magisk** is a root solution for advanced users. It is only present in the packages that say Magisk. If you do not specifically need root, choose a build without Magisk.
- **Add-on** packages do not install OpenWsa Next on their own. They are flashed from the built-in Recovery to add or remove Google services.

Every release also ships **`SHA256SUMS.txt`**, a list of file fingerprints used to check that your download arrived intact. Always verify — it takes ten seconds. The exact commands are in the [Installation guide](INSTALLATION.md#step-2-download-and-verify).

## Install in four steps

> [!IMPORTANT]
> You need administrator permission on this PC. The installer trusts the project's code-signing certificate, registers the app package, and prepares the Android disks.

1. **Download** your chosen package and `SHA256SUMS.txt` from [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases). Verify the checksum.
2. **Extract the ZIP to a permanent folder** — for example `D:\OpenWSA`. Do not use a temporary folder, do not put it in `C:\Program Files`, and do not move or rename it after installing.
3. **Run `Run-Install.cmd`** from the extracted folder. Accept the administrator prompt.
4. **Wait for the first boot** — it can take one to three minutes. Android Settings opens, then apps and icons appear on your desktop.

**What the installer does (and why it asks for administrator):**

- Trusts the bundled **`OpenWsa.cer`** certificate so Windows lets the signed OpenWsa Next binaries run.
- Clears stale per-user registration left by earlier or moved installs.
- Registers the package **`OpenWsa.AndroidSubsystem`**.
- Copies the seed **`userdata.vhdx`** and **`metadata.vhdx`** disks into the package's `LocalCache` if they are missing, so Android has storage on first boot.
- Launches **OpenWsa Settings** and opens Android Settings so apps and icons sync automatically.

> [!WARNING]
> **Magisk users:** never re-lock the bootloader while a Magisk-patched boot image is installed. Zygisk is disabled by default; enable it in Magisk → Settings → Zygisk and restart OpenWsa Next if you need it.

For checksum commands, certificate checks, updates, and a completely clean uninstall, read the [Installation guide](INSTALLATION.md).

## Your first ten minutes

| Step | What to do |
| :--- | :--- |
| **1. Look around OpenWsa Settings** | Choose memory, GPU mode, VM lifecycle, display language, and network access. Most people can keep the defaults. |
| **2. Install an app** | Double-click an APK, drag it onto an OpenWsa window, or use the APK installer in OpenWsa Settings. |
| **3. Open the shared folder** | In Android, open `/sdcard/Windows`. It is your Windows user folder — put a file there from Windows and it appears instantly. |
| **4. Try live resize** | Drag any Android app window edge. The app should reflow as you drag, without restarting. |
| **5. Check your language** | OpenWsa Settings uses **Follow Windows** by default and syncs the choice into Android on first boot. |
| **6. Magisk users only** | After first boot, open Magisk Manager (installed automatically) and enable Zygisk if an app needs it. |

## Everyday tasks

| Task | How |
| :--- | :--- |
| **Install an Android app** | Double-click an APK, drag it onto an OpenWsa window, or use the built-in APK installer. |
| **Resize or move a window** | Drag window edges or corners, or use the normal Windows controls. App windows resize live without restarting. |
| **Share files with Android** | Use `/sdcard/Windows` in Android — it maps to your Windows user folder. |
| **Change language, GPU, or memory** | Open **OpenWsa Settings**. The interface supports eight languages plus Follow Windows. |
| **Use the internet** | Works out of the box. **Local network access** (smart devices, casting, local servers) is off by default for safety. Turn it on only when needed. |
| **Reach the local network** | **OpenWsa Settings → Advanced → Bridging & sharing → Local network access**. Turn it off again when you are done. |
| **Connect with ADB** | `adb connect 127.0.0.1:58526` after enabling ADB in OpenWsa Settings. |
| **Go to Recovery or Bootloader** | Hold **Shift** during the cold-boot splash to open the boot menu, or use `OpenWsaRecovery.exe`. See [Flashing and recovery](FLASHING_AND_RECOVERY.md). |
| **Update** | Replace the extracted app files with the new build, keep your `LocalCache\userdata.vhdx` and `metadata.vhdx`, then run `Run-Install.cmd` again. |
| **Uninstall** | Follow the clean uninstall steps in [Installation](INSTALLATION.md#clean-uninstall). |

## Is it safe?

OpenWsa Next is designed so that the safe choice is the default choice:

- **Open source:** the Windows host, the Android integration code, the bootloader, the recovery environment, and the release tooling are public under the Apache License 2.0.
- **Signed releases:** official v2.3.0 host binaries are Authenticode-signed and timestamped. You can check the signature yourself — see [SECURITY.md](../SECURITY.md).
- **Network isolation by default:** Android can reach the internet, but it cannot talk to your Windows PC or your local network unless you switch on **Local network access**.
- **Risky extras are opt-in:** Google services only exist in GMS packages; root only exists in Magisk packages; local network access is a switch you control.
- **Built-in rollback:** before any system partition is changed, the flasher saves a snapshot you can restore from Recovery. See [Flashing and recovery](FLASHING_AND_RECOVERY.md).
- **No hidden downloads:** the project publishes checksums for every archive, and the source repository contains no proprietary binaries.

**Good habits:**

- Verify the SHA-256 checksum of every download before you run it.
- Keep **Local network access** off unless an app genuinely needs it.
- Install APKs from sources you trust, exactly as you would on a phone.
- Do not expose ADB (`58526`), fastboot (`5554`), or bridge ports to untrusted networks.

## What might not work

Some limits are simply part of running Android inside a virtual machine:

- **Banking and DRM apps:** hardware-backed Play Integrity and Widevine L1 cannot be guaranteed in a VM. Apps that depend on them may refuse to run or play content in low resolution.
- **Strict games:** games with aggressive anti-cheat or anti-emulator checks may not start. That is usually the game's decision, not a setting you can change.
- **ARM-only apps:** Android runs as `x86_64`; ARM apps are translated in release bundles, and a few apps with kernel-level or architecture checks may fail.
- **Google Play on Stock or Magisk builds:** Play Store is only included in GMS packages. You can add it later with the `Addon-MinimalGMS` package from Recovery.
- **GPU quirks:** AMD Radeon, Intel Arc, and remote-desktop graphics are less tested than the NVIDIA + Intel baseline. If you see glitches, switch **Vulkan driver → None** in Advanced settings and report what you see.
- **Slow first boot:** the very first boot takes one to three minutes. Later boots are faster.

## Words you might hear

| Word | Simple meaning |
| :--- | :--- |
| **Virtual machine (VM)** | A contained computer running inside Windows. If something goes wrong inside Android, your Windows desktop is separate. |
| **Hyper-V** | Microsoft's built-in virtualization feature that OpenWsa Next uses to run the Android VM. |
| **Image / ROM** | The Android system files. "Flashing" an image means installing those files. |
| **VHDX** | Virtual hard disk files. OpenWsa Next stores Android's partitions in these files. |
| **APK** | The Android equivalent of a Windows installer. |
| **GMS** | Google Mobile Services: Play Store and Play Services. Optional. |
| **Magisk** | An optional root solution for advanced users. |
| **ADB** | Android Debug Bridge — a tool for advanced users to talk to Android from a PC. |
| **Fastboot / `fastbootd`** | A low-level mode for writing system and boot images. |
| **Recovery** | A built-in repair environment for updates, add-ons, and restoring a previous system. |
| **Bootloader** | The first program that decides what to start. OpenWsa Next has a virtual one with a boot menu. |
| **Shared folder** | The folder both Windows and Android can see: `/sdcard/Windows` on the Android side. |

The full list, with more technical terms, is in the [Glossary](GLOSSARY.md).

## Where to get help

| I need… | Go to |
| :--- | :--- |
| **Answers to common questions** | [FAQ and troubleshooting](FAQ.md) |
| **To fix a black window or graphics glitch** | [GPU and display](GPU_AND_DISPLAY.md) |
| **To fix a startup problem** | [Installation § Troubleshooting](INSTALLATION.md#troubleshooting) |
| **To understand local network access** | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **To report a bug** | [Open an issue](https://github.com/Open-Source-WSA/OpenWsa-Next/issues) with your Windows version, GPU, package variant, steps to reproduce, and logs |
| **To report a security problem privately** | [SECURITY.md](../SECURITY.md) |

Where the logs are:

- `%TEMP%\OpenWsaClient.log` — windows, display, input, audio, bridges
- `%TEMP%\OpenWsaDeviceHost.log` — device host and frame routing
- `C:\ProgramData\OpenWsaService\OpenWsaService.log` — VM, disks, networking, boot
- `.\Collect-OpenWsa-Diag.ps1` — packaged diagnostic collector

## For the curious: one picture of the whole system

<img src="assets/architecture.svg" alt="OpenWsa Next system architecture: Windows host components talking to the Android 15 guest across the Hyper-V VM boundary" width="100%" />

*How the Windows host stack and the Android guest fit together. Prefer a guided explanation? Read [Architecture](ARCHITECTURE.md) or watch the [boot sequence](assets/boot-flow.svg).*

## For developers and builders

Once the basics make sense, explore:

- [Architecture](ARCHITECTURE.md) — how the Windows host and Android guest fit together, component by component
- [Building from source](BUILDING.md) — build the host, guest components, kernel, and release packages
- [Custom ROM guide](CUSTOM_ROM_GUIDE.md) — package Android system images in the `openwsa-rom-v1` format
- [Contributing](../CONTRIBUTING.md) — how to propose changes and add UI languages
- [Source inventory](../SOURCE_INVENTORY.md) — repository modules and code statistics
