---
description: "New to Open WSA Next? Learn what it is, whether your Windows 11 x64 PC can run it, which package to download, how to install it, and what to expect."
---

# Start here: Open WSA Next in plain language

**Who this is for:** anyone who wants to run Android apps on a Windows PC and would rather not read source code first. No developer background is assumed.

**What you will get from this page:** what Open WSA Next is, whether your PC can run it, which download to pick, how to install it, what you can do on day one, how safe it is, where your files live, and how to ask for help when something misbehaves.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

> [!TIP]
> **In this guide**
> 1. [What is Open WSA Next?](#what-is-open-wsa-next)
> 2. [What can I do with it?](#what-can-i-do-with-it)
> 3. [What do I need?](#what-do-i-need)
> 4. [Which download should I choose?](#which-download-should-i-choose)
> 5. [Install in four steps](#install-in-four-steps)
> 6. [Your first ten minutes](#your-first-ten-minutes)
> 7. [Everyday tasks](#everyday-tasks)
> 8. [Is it safe?](#is-it-safe)
> 9. [What might not work](#what-might-not-work)
> 10. [Words you might hear](#words-you-might-hear)
> 11. [Where your files live](#where-your-files-live)
> 12. [How to ask for help](#how-to-ask-for-help)
> 13. [One picture of the whole system](#one-picture-of-the-whole-system)

---

## What is Open WSA Next?

**Open WSA Next lets you run Android apps on your Windows 11 PC in ordinary, resizable desktop windows** — right next to the Windows apps you already use.

Think of it as a small Android computer running safely inside Windows:

- **Windows stays in charge** of your desktop, monitors, keyboard, sound, and files.
- **Android runs inside a lightweight virtual machine** (a contained computer managed by Hyper-V, the virtualization feature built into Windows). If something goes wrong inside Android, your Windows desktop is unaffected.
- **Every Android app gets its own Windows window** — with a title bar, a taskbar button, and Alt+Tab — instead of living inside a phone-shaped screen.
- **You can drag any window to any size.** The app reflows while you drag; it does not restart.
- **Windows and Android share things** — your clipboard, your keyboard, your notifications, and a shared folder where both sides can read and write files.

Under the hood it is an independent, open-source **Android 15 QPR2 (API 35)** system with a **Linux 6.6 LTS** kernel. You do not need to understand that to use it, but it is why the project can be audited, modified, and extended by anyone.

> [!NOTE]
> Open WSA Next is an independent community project. It is **not affiliated with, endorsed by, or sponsored by Microsoft, Google, or Intel**. Android, Google Play, Windows, and other names belong to their respective owners.

**A simple analogy.** Your Windows PC is a house. Open WSA Next adds a modern, self-contained annex in the garden: Android has its own rooms and furniture, its own front door (the window on your desktop), and a strict rule about which doors connect to the main house — the shared folder, the clipboard, the audio and notification bridges. If the annex has a problem, the house still stands. That is what a virtual machine gives you.

---

## What can I do with it?

| I want to… | How Open WSA Next helps |
| :--- | :--- |
| **Run Android-only apps on my PC** | Install the APK by double-clicking it, dragging it onto an Open WSA Next window, or using the built-in installer. |
| **Use apps like normal Windows programs** | Every app is a real desktop window: resize it, move it to another monitor, snap it, Alt+Tab to it. |
| **Resize a window without the app freezing or restarting** | Live resize is built in: the app reflows in place instead of reloading its screen. |
| **Choose which graphics card does the work** | Pick high performance (discrete GPU), power saving (integrated GPU), or a specific adapter in Settings. |
| **Move files between Windows and Android** | Use the shared folder: Android sees your Windows user folder at `/sdcard/Windows`. |
| **Type with my Windows keyboard and paste from Windows** | A native Windows text-input bridge handles keyboard, clipboard, and text composition. |
| **Get Android notifications and media controls** | Notifications, media controls, taskbar volume, and theme color are bridged to Windows. |
| **Have Google Play, or not** | Download a **GMS** package if you want Play Store and Play Services; download **Stock** if you don't. |
| **Have root access, or not** | Download a **Magisk** package only if you specifically need root. |
| **Repair, customize, or replace the Android system** | The built-in bootloader, recovery, and `fastbootd` let you flash boot images, install add-ons, and write custom ROM packages — with automatic rollback. |

---

## What do I need?

| Requirement | Details |
| :--- | :--- |
| **Windows** | Windows 11 x64, build 22000 (22H2) or later. |
| **Virtualization** | Intel VT-x or AMD-V enabled in your PC's firmware, plus **Virtual Machine Platform** / **Hyper-V** turned on in Windows. |
| **Memory** | 8 GB minimum; 16 GB or more recommended. Open WSA Next uses 2–4 GB on an 8 GB machine, 4–6 GB on larger machines. |
| **Graphics** | A Direct3D 11 / WDDM 2.0+ graphics card with current drivers. Intel UHD + NVIDIA GeForce is the verified baseline; AMD Radeon and Intel Arc work but are less tested. |
| **Storage** | 6 GB free minimum; 15 GB or more on an SSD is recommended. |
| **Not supported** | Windows 10, 32-bit Windows, and ARM64 Windows (Windows on ARM). |

**How to check virtualization.** Open PowerShell (press <kbd>Win</kbd>, type `powershell`, press <kbd>Enter</kbd>) and run:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

- If you see **"A hypervisor has been detected"** or **"Virtualization Enabled In Firmware: Yes"**, you are probably ready.
- If it says **"Virtualization Enabled In Firmware: No"**, virtualization is switched off in your BIOS/UEFI settings. Turn on Intel VT-x or AMD-V (often called SVM) there.
- If the Hyper-V features are not enabled, open **Turn Windows features on or off**, tick **Virtual Machine Platform** and **Hyper-V**, then restart your PC.

> [!TIP]
> Not sure whether your PC is supported? Check the Windows edition first: press <kbd>Win</kbd>+<kbd>R</kbd>, type `winver`, and press <kbd>Enter</kbd>. You need Windows 11 and a 64-bit (`x64`) PC.

**Another way to think about it:** Intel VT-x / AMD-V is the physical switch in your PC's firmware that allows virtual computers to exist at all. Hyper-V and Virtual Machine Platform are Windows' permission slip to use that switch. Both have to be on before any virtual machine — Android, WSL2, Docker, or anything else — can start.

---

## Which download should I choose?

The current release is **v2.3.0**. The seven official packages below are the release matrix described in the [v2.3.0 release notes](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md).

> [!NOTE]
> **Release status:** the v2.3.0 archives are being prepared for upload to this repository's [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page. The package names and descriptions here describe the official v2.3.0 release matrix, so you can recognise the right files as soon as they appear.

| If you want… | Choose this package | Approx. size |
| :--- | :--- | ---: |
| A clean Android experience without Google services | **`OpenWSA-v2.3.0-Stock-x64.zip`** | 1304.6 MB |
| Google Play Store and Play Services, no root | **`OpenWSA-v2.3.0-GMS-x64.zip`** — recommended for most people | 1304.7 MB |
| Root access with Magisk, no Google services | **`OpenWSA-v2.3.0-Magisk-x64.zip`** — advanced users | 1304.8 MB |
| Google services and root access | **`OpenWSA-v2.3.0-GMS-Magisk-x64.zip`** — advanced users | 1304.9 MB |
| Only boot images and kernel files for manual repair | **`OpenWSA-v2.3.0-Boot-Tools-x64.zip`** | 100.9 MB |
| Add Google services to a Stock install without reinstalling | **`OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip`** (flashed in Recovery) | 529.2 MB |
| Remove Google services from a GMS install without reinstalling | **`OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip`** (flashed in Recovery) | 529.2 MB |

A few words you will see in the package names:

- **GMS** means Google Mobile Services: Google Play Store, Google Play Services, and supporting Google services. It is a *minimal* set: Play Store and Play Services, not every Google app. It is only present in the packages that say GMS.
- **Magisk** is a root solution for advanced users. It is only present in the packages that say Magisk. If you do not specifically need root, choose a build without Magisk.
- **Add-on** packages do not install Open WSA Next on their own. They are flashed from the built-in Recovery to add or remove Google services.
- **Boot-Tools** is a repair kit, not an installer: it carries `stock_boot.img`, `magisk_v31.1_patched_boot.img`, VHDX boot files, and the kernel.

Every release also ships **`SHA256SUMS.txt`**, a list of file fingerprints used to check that your download arrived intact. Always verify — it takes ten seconds:

```powershell
Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "GMS-x64.zip"
```

The two hashes must match, character for character. The full explanation is in the [Installation guide](INSTALLATION.md#step-2-download-and-verify).

**Not sure which one?** If you want the Play Store and you do not know what "root" means, choose **GMS**. If you want no Google software at all, choose **Stock**. You can always switch later with an add-on.

**The chooser as a flowchart:**

```mermaid
flowchart TD
    Q["What do you want?"] --> PLAY{"Do you want Google Play<br/>Store and Play Services?"}
    Q --> ROOT{"Do you need root<br/>(Magisk)?"}
    Q --> TOOLS{"Only boot images and<br/>kernel files for repair?"}
    PLAY -->|"No"| ROOT2{"Need root?"}
    PLAY -->|"Yes"| ROOT3{"Need root?"}
    ROOT2 -->|"No"| STOCK["Stock"]
    ROOT2 -->|"Yes"| MAGISK["Magisk"]
    ROOT3 -->|"No"| GMS["GMS — recommended for most people"]
    ROOT3 -->|"Yes"| GMSM["GMS-Magisk"]
    TOOLS -->|"Yes"| BT["Boot-Tools"]
    STOCK -.->|"Add Play later without reinstalling"| ADDGMS["Recovery add-on: Addon-MinimalGMS"]
    GMS -.->|"Remove Google services"| REMGMS["Recovery add-on: Addon-RemoveGMS"]
```

*Dotted arrows are optional follow-ups you can flash later from Recovery.*

---

## Install in four steps

> [!IMPORTANT]
> You need administrator permission on this PC. The installer trusts the project's code-signing certificate, registers the app package, and prepares the Android disks.

1. **Download** your chosen package and `SHA256SUMS.txt` from [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases). Verify the checksum.
2. **Extract the ZIP to a permanent folder** — for example `D:\OpenWSA`. Do not use a temporary folder, do not put it in `C:\Program Files`, and do not move or rename it after installing.
3. **Run `Run-Install.cmd`** from the extracted folder. Accept the administrator prompt.
4. **Wait for the first boot** — it can take one to three minutes. Android Settings opens, then apps and icons appear on your desktop.

**What the installer does (and why it asks for administrator):**

<table>
  <tr>
    <th align="left" width="48">Step</th>
    <th align="left">What happens</th>
    <th align="left">Why it matters</th>
  </tr>
  <tr>
    <td align="center"><strong>1</strong></td>
    <td>Trusts the bundled <code>OpenWsa.cer</code> certificate.</td>
    <td>Windows lets the signed Open WSA Next binaries run and register the package.</td>
  </tr>
  <tr>
    <td align="center"><strong>2</strong></td>
    <td>Clears stale per-user registration left by earlier or moved installs and enables app sideloading policy.</td>
    <td>Prevents "app not found" errors from old registrations.</td>
  </tr>
  <tr>
    <td align="center"><strong>3</strong></td>
    <td>Registers the package <code>OpenWsa.AndroidSubsystem</code> and copies the seed <code>userdata.vhdx</code> and <code>metadata.vhdx</code> into <code>LocalCache</code> if they are missing.</td>
    <td>Makes Open WSA Next a proper Windows application package and gives Android its writable storage.</td>
  </tr>
  <tr>
    <td align="center"><strong>4</strong></td>
    <td>Launches <strong>OpenWsa Settings</strong> and opens Android Settings (<code>wsa://com.android.settings</code>).</td>
    <td>Zero-touch first run: apps and icons sync automatically.</td>
  </tr>
</table>

<details>
<summary><strong>Peek inside the installer — what <code>Install.ps1</code> actually does</strong></summary>

The release archive carries a plain-text PowerShell installer generated by [`scripts/build_release_matrix.py`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/scripts/build_release_matrix.py). It never needs a network connection. Excerpt — the certificate step and the disk seeding step:

```powershell
# 1. Trust CN=OpenWsa code-signing certificate
$cer = Join-Path $root "OpenWsa.cer"
if (Test-Path $cer) {
    Import-Certificate -FilePath $cer -CertStoreLocation "Cert:\LocalMachine\Root" | Out-Null
    Import-Certificate -FilePath $cer -CertStoreLocation "Cert:\LocalMachine\TrustedPeople" | Out-Null
}

# 3. Register MSIX package from extracted folder & seed LocalCache VHDX files if missing
Add-AppxPackage -Register $manifest -ForceApplicationShutdown
$pkg = Get-AppxPackage -Name "OpenWsa.AndroidSubsystem" -ErrorAction SilentlyContinue
if ($pkg) {
    $localCache = Join-Path $env:LOCALAPPDATA "Packages\$($pkg.PackageFamilyName)\LocalCache"
    foreach ($disk in @("userdata.vhdx", "metadata.vhdx")) {
        $srcDisk = Join-Path $root $disk
        $dstDisk = Join-Path $localCache $disk
        if ((Test-Path $srcDisk) -and -not (Test-Path $dstDisk)) {
            Copy-Item $srcDisk $dstDisk -Force
        }
    }
}
```

The full listing with comments is in the [README](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md#install-in-four-steps) and the step-by-step explanation is in [Installation](INSTALLATION.md#step-4-run-the-installer).

</details>

> [!WARNING]
> **Magisk users:** never re-lock the bootloader while a Magisk-patched boot image is installed. Zygisk is disabled by default; enable it in Magisk → Settings → Zygisk and restart Open WSA Next if you need it.

For checksum commands, certificate checks, updates, and a completely clean uninstall, read the [Installation guide](INSTALLATION.md).

---

## Your first ten minutes

| Step | What to do | Why |
| :---: | :--- | :--- |
| **1** | **Look around OpenWsa Settings** | Choose memory, GPU mode, VM lifecycle, display language, and network access. Most people can keep the defaults. |
| **2** | **Install an app** | Double-click an APK, drag it onto an Open WSA Next window, or use the APK installer in OpenWsa Settings. |
| **3** | **Open the shared folder** | In Android, open `/sdcard/Windows`. It is your Windows user folder — put a file there from Windows and it appears instantly. |
| **4** | **Try live resize** | Drag any Android app window edge. The app should reflow as you drag, without restarting. |
| **5** | **Check your language** | OpenWsa Settings uses **Follow Windows** by default and syncs the choice into Android on first boot. |
| **6** | **Magisk users only** | After first boot, open Magisk Manager (installed automatically) and enable Zygisk only if an app needs it. |

---

## Everyday tasks

| Task | How |
| :--- | :--- |
| **Install an Android app** | Double-click an APK, drag it onto an Open WSA Next window, or use the built-in APK installer. |
| **Resize or move a window** | Drag window edges or corners, or use the normal Windows controls. App windows resize live without restarting. |
| **Share files with Android** | Use `/sdcard/Windows` in Android — it maps to your Windows user folder. |
| **Change language, GPU, or memory** | Open **OpenWsa Settings**. The interface supports eight languages plus Follow Windows. |
| **Use the internet** | Works out of the box. **Local network access** (smart devices, casting, local servers) is off by default for safety. Turn it on only when needed. |
| **Reach the local network** | **OpenWsa Settings → Advanced → Bridging & sharing → Local network access**. Turn it off again when you are done. |
| **Copy and paste between Windows and Android** | Copy in Windows, paste in Android (and the other way round). The clipboard is bridged automatically. |
| **Connect with ADB** | `adb connect 127.0.0.1:58526` after enabling ADB in OpenWsa Settings. |
| **Go to Recovery or Bootloader** | Hold <kbd>Shift</kbd> during the cold-boot splash to open the boot menu, or use `OpenWsaRecovery.exe`. See [Flashing and recovery](FLASHING_AND_RECOVERY.md). |
| **Update** | Replace the extracted app files with the new build, keep your `LocalCache\userdata.vhdx` and `metadata.vhdx`, then run `Run-Install.cmd` again. |
| **Back up Android** | Stop Open WSA Next, then copy `LocalCache\userdata.vhdx` and `LocalCache\metadata.vhdx` to a safe place. |
| **Uninstall** | Follow the clean uninstall steps in [Installation](INSTALLATION.md#clean-uninstall). |

**How to reach the Settings app:** OpenWsa Settings is pinned to Start after installation. You can also press <kbd>Win</kbd>, type `OpenWsa`, and choose **OpenWsa Settings**.

---

## Is it safe?

Open WSA Next is designed so that the safe choice is the default choice:

| Property | Default | Can I change it? |
| :--- | :--- | :--- |
| **Source code** | Public on GitHub under Apache-2.0 | — |
| **Host binaries** | Authenticode-signed (`CN=OpenWsa`) and timestamped | — |
| **Internet access from Android** | Allowed | — |
| **Access to your Windows PC and local network** | **Blocked** by WFP isolation | Yes — **Local network access** switch (off by default) |
| **Google services** | Not installed | Yes — choose a GMS package or flash an add-on |
| **Root access (Magisk)** | Not installed | Yes — choose a Magisk package |
| **ADB and fastboot ports** | Loopback only (`127.0.0.1`) | Do not expose them to untrusted networks |
| **Rollback snapshot before flashing** | Taken automatically | Managed by Recovery |

**Good habits:**

- Verify the SHA-256 checksum of every download before you run it.
- Keep **Local network access** off unless an app genuinely needs it.
- Install APKs from sources you trust, exactly as you would on a phone.
- Do not expose ADB (`58526`), fastboot (`5554`), or bridge ports to untrusted networks.
- When you report a problem, trim personal information from logs before posting them publicly.

> [!WARNING]
> While **Local network access** is on, Android apps can reach devices on your LAN — routers, NAS shares, printers, smart-home hubs, and other PCs. Turn it on only for the task that needs it, and switch it back off afterwards.

---

## What might not work

Some limits are simply part of running Android inside a virtual machine:

- **Banking and DRM apps:** hardware-backed Play Integrity and Widevine L1 cannot be guaranteed in a VM. Apps that depend on them may refuse to run or play content in low resolution.
- **Strict games:** games with aggressive anti-cheat or anti-emulator checks may not start. That is usually the game's decision, not a setting you can change.
- **ARM-only apps:** Android runs as `x86_64`; ARM apps are translated in release bundles, and a few apps with kernel-level or architecture checks may fail.
- **Google Play on Stock or Magisk builds:** Play Store is only included in GMS packages. You can add it later with the `Addon-MinimalGMS` package from Recovery.
- **GPU quirks:** AMD Radeon, Intel Arc, and remote-desktop graphics are less tested than the NVIDIA + Intel baseline. If you see glitches, switch **Vulkan driver → None** in Advanced settings and report what you see.
- **Slow first boot:** the very first boot takes one to three minutes. Later boots are faster.
- **Windows 10, 32-bit Windows, ARM64 Windows:** not supported by the current host stack. ARM64 host support is a roadmap item.

---

## Words you might hear

| Word | Simple meaning |
| :--- | :--- |
| **Virtual machine (VM)** | A contained computer running inside Windows. If something goes wrong inside Android, your Windows desktop is separate. |
| **Hyper-V** | Microsoft's built-in virtualization feature that Open WSA Next uses to run the Android VM. |
| **Image / ROM** | The Android system files. "Flashing" an image means installing those files. |
| **VHDX** | Virtual hard disk files. Open WSA Next stores Android's partitions in these files. |
| **APK** | The Android equivalent of a Windows installer. |
| **GMS** | Google Mobile Services: Play Store and Play Services. Optional. |
| **Magisk** | An optional root solution for advanced users. |
| **ADB** | Android Debug Bridge — a tool for advanced users to talk to Android from a PC. |
| **Fastboot / `fastbootd`** | A low-level mode for writing system and boot images. |
| **Recovery** | A built-in repair environment for updates, add-ons, and restoring a previous system. |
| **Bootloader** | The first program that decides what to start. Open WSA Next has a virtual one with a boot menu. |
| **Shared folder** | The folder both Windows and Android can see: `/sdcard/Windows` on the Android side. |
| **WFP** | Windows Filtering Platform — the firewall inside Windows that keeps Android away from your LAN by default. |

The full list, with more technical terms, is in the [Glossary](GLOSSARY.md).

---

## Where your files live

A quick map of the places you will touch as a user:

| What | Where | Notes |
| :--- | :--- | :--- |
| **The program and Android disks** | The folder you extracted, for example `D:\OpenWSA` | Keep it on an SSD. Do not move it after installing. |
| **Your Android apps and data** | `%LOCALAPPDATA%\Packages\OpenWsa.AndroidSubsystem_…\LocalCache\userdata.vhdx` | Deleting this file factory-resets Android. |
| **Android metadata** | `…\LocalCache\metadata.vhdx` | Keep it together with `userdata.vhdx`. |
| **Shared folder** | In Android: `/sdcard/Windows` | It is your Windows user folder — nothing is copied. |
| **Rollback snapshots** | `C:\ProgramData\OpenWsaService\rollback\latest\` | Managed by Recovery; do not edit by hand. |
| **Service log** | `C:\ProgramData\OpenWsaService\OpenWsaService.log` | VM, disks, networking, boot. |
| **Client and device logs** | `%TEMP%\OpenWsaClient.log`, `%TEMP%\OpenWsaDeviceHost.log` | Windows, display, input, audio, bridges. |

---

## How to ask for help

A good report gets a faster answer. Before you post, check the [FAQ](FAQ.md) — the most common problems have one-line fixes.

| I need… | Go to |
| :--- | :--- |
| **Answers to common questions** | [FAQ and troubleshooting](FAQ.md) |
| **To fix a black window or graphics glitch** | [GPU and display](GPU_AND_DISPLAY.md) |
| **To fix a startup problem** | [Installation § Troubleshooting](INSTALLATION.md#troubleshooting) |
| **To understand local network access** | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **To report a bug** | [Open an issue](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) with your Windows version, GPU, package variant, steps to reproduce, and logs |
| **To report a security problem privately** | [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md) |

**Include these details in a bug report:**

- **Version and package:** for example `v2.3.0 GMS` or `v2.3.0 Stock`.
- **Windows build:** the result of `winver`.
- **CPU and GPU:** the model and the GPU driver version (`dxdiag` shows it).
- **Selected GPU mode and Vulkan setting:** for example High performance + Vulkan, or Power saving + Vulkan driver None.
- **Steps to reproduce:** what you clicked, what you expected, what happened instead.
- **Logs:** attach the files below or run the packaged diagnostic collector.

<table>
  <tr>
    <th align="left">Log</th>
    <th align="left">Location</th>
  </tr>
  <tr>
    <td>Client (windows, display, input, audio, bridges)</td>
    <td><code>%TEMP%\OpenWsaClient.log</code></td>
  </tr>
  <tr>
    <td>Device host (frame routing, virtual devices)</td>
    <td><code>%TEMP%\OpenWsaDeviceHost.log</code></td>
  </tr>
  <tr>
    <td>Service (VM, disks, networking, boot)</td>
    <td><code>C:\ProgramData\OpenWsaService\OpenWsaService.log</code></td>
  </tr>
</table>

```powershell
# From the extracted release folder: collects the logs above into one archive
.\Collect-OpenWsa-Diag.ps1
```

> [!IMPORTANT]
> Logs can contain your Windows user name, device names, and app package names. Read them before posting, and remove anything you would not share publicly. Never post the contents of a private key or a certificate file.

**Filling in the report:**

<details>
<summary><strong>Bug report template (copy into your issue)</strong></summary>

```text
### Environment
- Open WSA Next version & variant: v2.3.0 GMS
- Windows 11 build: (paste winver result)
- CPU:
- GPU / driver version:
- RAM:
- Selected GPU mode / Vulkan setting:
- Does it also happen with Vulkan driver = None?

### Describe the bug
What happened, and what did you expect?

### Steps to reproduce
1.
2.
3.

### Logs and screenshots
(attach OpenWsaClient.log, OpenWsaDeviceHost.log, OpenWsaService.log or Collect-OpenWsa-Diag output)
```

</details>

---

## One picture of the whole system

```mermaid
flowchart LR
    subgraph HOST["Windows 11 x64 host"]
        SET["OpenWsaSettings.exe<br/>settings · widget · installer"]
        CLIENT["WsaClient.exe<br/>windows · input · audio"]
        DEVICE["OpenWsaDeviceHost.exe<br/>virtual displays · gfxstream"]
        SERVICE["OpenWsaService.exe<br/>HCS VM · VHDX · WFP/HCN"]
        RECOVERY["OpenWsaRecovery.exe<br/>bootloader · recovery · fastbootd"]
    end
    subgraph GUEST["Hyper-V VM · Android 15 QPR2 (API 35)"]
        APPS["Android apps<br/>Freeform windows"]
        FW["system_server · OpenWsaSystemUI"]
        GFX["SurfaceFlinger · hwcomposer.windows.so"]
    end
    SET -->|"named pipe"| DEVICE
    CLIENT -->|"named pipe"| DEVICE
    CLIENT -->|"HvSocket proxy · ADB 58526"| SERVICE
    SERVICE -->|"boots and stops"| GUEST
    DEVICE -->|"virtio-gpu + gfxstream"| GFX
    CLIENT -->|"TCP 58532 · vsock 22510 / 22511"| FW
    GFX --> APPS
```

*Text alternative: five Windows processes run the show - `OpenWsaSettings.exe` (settings, widget, installer), `WsaClient.exe` (desktop windows and bridges), `OpenWsaDeviceHost.exe` (virtual displays and gfxstream), `OpenWsaService.exe` (the Hyper-V VM, disks, and firewall), and `OpenWsaRecovery.exe` (boot menu, recovery, fastbootd). Inside the VM, Android 15 runs your apps in Freeform windows and sends frames back through `virtio-gpu`.*

*Every arrow is a documented channel with a fixed port or virtual socket. [Architecture § Processes, folders, and roles](ARCHITECTURE.md#processes-folders-and-roles) lists them all; for the guided version read [Architecture](ARCHITECTURE.md) or the [boot sequence](ARCHITECTURE.md#boot-sequence).*

---

## HTML and CSS in this guide

These docs are `.md` files that use GitHub-safe HTML right inside the Markdown — and show the HTML and CSS source so you can copy it. Here is the day-one checklist card used above, as raw HTML that GitHub renders without any stylesheet:

```html
<table>
  <tr>
    <th align="left">Step</th>
    <th align="left">What to do</th>
    <th align="left">Why</th>
  </tr>
  <tr>
    <td align="center"><strong>1</strong></td>
    <td>Open <strong>OpenWsa Settings</strong></td>
    <td>Memory, GPU, language, and network defaults are here.</td>
  </tr>
  <tr>
    <td align="center"><strong>2</strong></td>
    <td>Install an APK</td>
    <td>Double-click it, drag it onto an Open WSA Next window, or use the installer.</td>
  </tr>
</table>
```

The same checklist as a styled card in your own renderer can use optional CSS like this:

```css
.ow-checklist {
  display: grid;
  gap: 10px;
  margin: 20px 0;
  padding: 0;
  list-style: none;
}

.ow-checklist li {
  display: grid;
  grid-template-columns: 26px 1fr;
  gap: 12px;
  align-items: start;
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--grad-card-soft);
  color: var(--muted);
}

.ow-checklist li::before {
  content: "✓";
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: rgba(52, 211, 153, 0.14);
  color: var(--good);
  font-weight: 700;
}

.ow-checklist strong { color: var(--text-strong); }
```

> [!NOTE]
> GitHub keeps the `<table>`, the alignment attributes, and the text — and strips `<style>`, `<script>`, and inline `style="…"`. The CSS above works only where your own stylesheet is loaded; GitHub and the Jekyll-based docs website do not load it. The full component library, with a live example and source for every component, is in [DOCS_COMPONENTS.md](DOCS_COMPONENTS.md).

---

## For developers and builders

Once the basics make sense, explore:

The virtual machine's eight disks are attached in a fixed order — read-only system partitions first, then the writable data, boot, and misc disks — in [`src/Service/VmConfigBuilder.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Service/VmConfigBuilder.cpp):

```cpp
disks_.push_back({InternString(sysPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly | kWslCoreDiskFlagRootFs, 0});
disks_.push_back({InternString(venPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(sysExtPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(prodPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(params.userdataVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
disks_.push_back({InternString(params.metadataVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
if (!params.bootVhdxPath.empty()) {
    disks_.push_back({InternString(params.bootVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
}
if (!params.miscVhdxPath.empty()) {
    disks_.push_back({InternString(params.miscVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
}
```

- [Architecture](ARCHITECTURE.md) - how the Windows host and Android guest fit together, component by component
- [Building from source](BUILDING.md) — build the host, guest components, kernel, and release packages
- [Custom ROM guide](CUSTOM_ROM_GUIDE.md) — package Android system images in the `openwsa-rom-v1` format
- [Documentation components](DOCS_COMPONENTS.md) — write guides with live HTML and CSS
- [Contributing](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) — how to propose changes and add UI languages
- [Source inventory](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SOURCE_INVENTORY.md) — repository modules and code statistics
- [PTPDA](PTPDA.md) — the documentation architecture this page follows
