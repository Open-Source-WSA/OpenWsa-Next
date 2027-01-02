---
description: "How to install Open WSA Next on Windows 11 x64: requirements, checksum and signature checks, the one-click installer, first boot, updates, and uninstall."
---

# Installation

**This guide takes you from a fresh Windows 11 PC to Open WSA Next running your first Android app.** It covers requirements, checksum and signature verification, the one-click installer, first-run behavior, configuration notes, updates, clean uninstall, and troubleshooting.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

> [!TIP]
> **New to Open WSA Next?** Read [Start here](START_HERE.md) first for a simpler overview, a download chooser, and a glossary. Come back here when you are ready to install. Unfamiliar word? Check the [Glossary](GLOSSARY.md).

<p align="center">
  <a href="#step-1-check-requirements-and-enable-virtualization">1 · Prepare</a> ·
  <a href="#step-2-download-and-verify">2 · Download &amp; verify</a> ·
  <a href="#step-3-extract-to-a-permanent-folder">3 · Extract</a> ·
  <a href="#step-4-run-the-installer">4 · Install</a> ·
  <a href="#configuration-notes">Configure</a> ·
  <a href="#updating">Update</a> ·
  <a href="#clean-uninstall">Uninstall</a> ·
  <a href="#troubleshooting">Troubleshoot</a>
</p>

**At a glance:**

| Step | What you do | Time |
| :---: | :--- | :--- |
| **1** | Enable virtualization in firmware and Windows | 5 minutes + restart |
| **2** | Download a package and `SHA256SUMS.txt`, verify the checksum and signature | 2 minutes (plus download) |
| **3** | Extract to a permanent folder | 1 minute |
| **4** | Run `Run-Install.cmd` as administrator | 1 minute |
| **5** | Wait for the first boot and open Android Settings | 1–3 minutes |

**What you need to know in five sentences**

1. Open WSA Next runs on **Windows 11 x64** with **Hyper-V / Virtual Machine Platform** enabled — Windows 10, 32-bit, and ARM64 hosts are not supported.
2. Download one of the **seven v2.3.0 packages** plus `SHA256SUMS.txt`; the release archives are being uploaded to the repository's [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page.
3. Extract to a **permanent folder** such as `D:\OpenWSA` and never move it afterwards without re-running the installer.
4. Double-click **`Run-Install.cmd`**; it trusts `OpenWsa.cer`, registers `OpenWsa.AndroidSubsystem`, seeds the writable disks, and starts Open WSA Next.
5. Your apps and data live in the package's `LocalCache\userdata.vhdx`; keep a backup before flashing, resetting, or uninstalling.

> [!NOTE]
> **Release status:** the v2.3.0 archives are prepared and described in the [v2.3.0 release notes](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md), but they have not yet been uploaded to the new repository's Releases page. The names, sizes, and hashes in this guide are the official v2.3.0 release matrix, so you can verify files as soon as they appear.

---

## Step 1: Check requirements and enable virtualization

| Component | Minimum | Recommended |
| :--- | :--- | :--- |
| **OS** | Windows 11 x64, build 22000 (22H2) or later | Windows 11 23H2, 24H2, or newer x64 |
| **CPU** | x86_64 with Intel VT-x or AMD-V | 4+ cores / 8+ threads with hardware virtualization |
| **Virtualization** | Virtual Machine Platform or Hyper-V | Virtual Machine Platform and Hyper-V enabled in firmware and Windows |
| **RAM** | 8 GB (allocate 2–4 GB to Open WSA Next) | 16 GB or more (4–6 GB allocation) |
| **GPU** | Direct3D 11 / WDDM 2.0+ with current drivers | Dedicated NVIDIA/AMD GPU or a modern Intel integrated GPU |
| **Storage** | 6 GB free (SSD recommended) | 15 GB or more on NVMe or SATA SSD |
| **Display** | Any Windows desktop resolution | 1080p or higher; multi-monitor works but mixed DPI is hardware-dependent |

> [!WARNING]
> **Windows 11 x64 only.** Windows 10, 32-bit Windows, and ARM64 Windows hosts are not supported by the current host stack. ARM64 Windows support is a roadmap item. See [FAQ](FAQ.md#does-it-work-on-windows-10-arm64-windows-or-32-bit-windows).

**Check your Windows edition and build first.** Press <kbd>Win</kbd>+<kbd>R</kbd>, type `winver`, and press <kbd>Enter</kbd>. You need **Windows 11** and a **64-bit (`x64`)** PC. To confirm the architecture from PowerShell:

```powershell
[Environment]::Is64BitOperatingSystem
(Get-CimInstance Win32_OperatingSystem).Caption
(Get-CimInstance Win32_OperatingSystem).BuildNumber
```

The first line must print `True`; the caption must contain `Windows 11`; the build number must be `22000` or higher.

### Why virtualization is required

Open WSA Next does not run Android as a normal Windows process. It starts a **Hyper-V virtual machine** that contains the entire Android 15 system: Linux kernel, `system_server`, apps, and the Open WSA Next guest services. Hyper-V needs two independent permissions:

1. **Firmware virtualization** — the CPU feature itself (Intel VT-x or AMD-V / SVM), enabled in your PC's BIOS/UEFI setup.
2. **Windows virtualization features** — the Windows components that are allowed to use it: **Virtual Machine Platform** and **Hyper-V**.

Think of it as a physical light switch (firmware) and a circuit breaker (Windows features). If either is off, no virtual machine can start — not Android, not WSL2, not Docker.

### Enable virtualization

1. **In firmware:** restart your PC and enter firmware settings (usually <kbd>Del</kbd>, <kbd>F2</kbd>, or <kbd>F10</kbd> at power-on), enable **Intel VT-x** or **AMD-V / SVM**, save, and exit.
2. **In Windows:** open **Turn Windows features on or off**, tick **Virtual Machine Platform** and **Hyper-V**, then restart.
3. **Verify:** open PowerShell and run:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

A healthy result shows **"Virtualization Enabled In Firmware: Yes"** or **"A hypervisor has been detected"**. If neither appears, revisit step 1.

<details>
<summary><strong>What each line of the <code>systeminfo</code> output means</strong></summary>

| Line | Meaning | What to do |
| :--- | :--- | :--- |
| `VM Monitor Mode Extensions: Yes` | The CPU has hardware virtualization extensions | — |
| `Virtualization Enabled In Firmware: Yes` | The firmware switch is on | If **No**, enable VT-x / AMD-V in BIOS/UEFI |
| `Second Level Address Translation: Yes` | The CPU supports SLAT, which Hyper-V requires | Required on x64 CPUs |
| `Data Execution Prevention Available: Yes` | Hardware DEP is available | — |
| `A hypervisor has been detected. Features required for Hyper-V will not be displayed.` | Hyper-V (or another hypervisor) is already active | Good — the VM platform is running |

</details>

> [!NOTE]
> If Hyper-V is already used by WSL2, Docker, or another VM tool, Open WSA Next can share the platform — but they compete for memory. On 8–12 GB machines, close heavy WSL2 workloads while Android is running. See [Memory and WSL2](#memory-and-wsl2).

---

## Step 2: Download and verify

1. Open the repository [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page.
2. Download the package you want (see the chooser below) **and** `SHA256SUMS.txt`.
3. Open PowerShell in your Downloads folder and run:

```powershell
Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "GMS-x64.zip"
```

The **computed hash must match** the entry in `SHA256SUMS.txt` (case-insensitive). If it does not match, delete the file and download it again — never install an archive whose checksum fails.

**Why verify twice — archive and binaries?**

| Check | What it proves | When to run it |
| :--- | :--- | :--- |
| **SHA-256 of the ZIP** | The download arrived complete and unmodified; the post-download packaging step produced what the maintainer published | Before extracting anything |
| **Authenticode signature of each `.exe` / `.dll`** | The binaries inside the archive were built and signed with the project's certificate (`CN=OpenWsa`), not replaced by a third party | After extracting (or installing) |

The SHA-256 check protects the **transport**; the Authenticode check protects the **producer**. They are different questions, and both have ten-second answers.

> [!TIP]
> Windows may warn about SmartScreen on first download because the project uses its own code-signing certificate rather than an expensive commercial one. Verify the SHA-256 first, then verify the binary signature after installing ([see below](#verify-the-signature)).

### Which package?

| Package | Google services | Root | Best for |
| :--- | :---: | :---: | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | No | Stock boot | Clean AOSP-style setup, no Google services, no root |
| `OpenWSA-v2.3.0-GMS-x64.zip` | Minimal | Stock boot | **Most people** — Play Store and Play Services without root |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | No | Magisk v31.1 | Rooted setup without Google services |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | Minimal | Magisk v31.1 | Google services plus root |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | — | Both images | Manual boot flashing, recovery work, or repairing a boot image |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | Adds GMS | — | Convert a Stock install to GMS through Recovery |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | Removes GMS | — | Restore a clean no-GMS install through Recovery |

**What the package names mean:**

- **GMS** is a minimal set: Google Play Store, Google Play Services, and the Google Services Framework. It is not a full Google app suite.
- **Magisk** is a root solution for advanced users. Magisk packages install Magisk Manager as a normal user app on first boot; Zygisk is disabled by default.
- **Add-ons** are flashed from Recovery — they are not installed with `Run-Install.cmd`. See [Flashing and recovery](FLASHING_AND_RECOVERY.md#install-recovery-add-ons).
- **Boot-Tools** is a repair kit: `stock_boot.img`, `magisk_v31.1_patched_boot.img`, the boot VHDX images, and the kernel. It is not a full installer.

**Approximate download sizes** (from the [v2.3.0 release notes](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md)):

| Package | Size |
| :--- | ---: |
| Stock | 1304.6 MB |
| GMS | 1304.7 MB |
| Magisk | 1304.8 MB |
| GMS-Magisk | 1304.9 MB |
| Boot-Tools | 100.9 MB |
| Addon-MinimalGMS | 529.2 MB |
| Addon-RemoveGMS | 529.2 MB |

> [!NOTE]
> **Why is a full package about 1.3 GB?** It contains the Windows host binaries, the Android 15 QPR2 system images (four read-only partitions plus boot and metadata), the Linux 6.6 LTS kernel, the boot images, and — on GMS and Magisk builds — the corresponding optional components. The VHDX format stores them compactly, but a complete Android system is still about a gigabyte.

### Verify the signature

Release binaries are Authenticode-signed and timestamped. You can check any host binary after extracting:

```powershell
Get-AuthenticodeSignature .\OpenWsaSettings\OpenWsaSettings.exe |
  Format-List Status, SignerCertificate, TimeStamperCertificate
```

Expected result:

- **Status:** `Valid`
- **Signer subject:** `CN=OpenWsa`
- **Signer thumbprint:** `BA9CDD33F937F4DC41C05C72512557AAD21499E6`
- **Signing algorithm:** RSA-4096 / SHA-256
- **Timestamp authority:** DigiCert SHA256 RSA4096 Timestamp Responder (RFC3161)
- **Certificate valid until:** 2031-11-29

**Check every host binary in one loop:**

```powershell
Get-ChildItem -Path .\OpenWsaSettings, .\WsaClient, .\WsaService, .\Tools -Recurse -Include *.exe, *.dll |
  ForEach-Object {
    $sig = Get-AuthenticodeSignature $_.FullName
    "{0,-28} {1,-8} {2}" -f $_.Name, $sig.Status, $sig.SignerCertificate.Subject
  }
```

Every official v2.3.0 host binary — `WsaClient.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaMediaProxy.exe`, `WsaService.exe`, `OpenWsaSettings.exe`, `OpenWsaRecovery.exe`, `gfxstream_backend.dll`, `WsaProxy.dll` — must report `Valid` and `CN=OpenWsa`. Self-built binaries use a different certificate and will show their own signer. The full certificate details are in [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md).

<details>
<summary><strong>What are the <code>SHA256SUMS.txt</code> lines for the v2.3.0 startup hotfix?</strong></summary>

The [v2.3.0 release notes](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/RELEASE_NOTES_v2.3.0.md) publish two hashes for the startup hotfix that fixes initial-archive issues:

| File | SHA-256 |
| :--- | :--- |
| `OpenWSA-v2.3.0-Hotfix-Patch1.zip` | `2C8D9E8A61B5375767390E25CCAB35C5F6A8E7B5D67993587FE154FE51C0365A` |
| `Fix-OpenWsa-Startup.ps1` | `7CD999BF003624054E297D3A233E671DF5C00824A242B521874573B95A05F8CC` |

If you downloaded the **current** v2.3.0 archive (or later), the two fixes are already included. If you have an early archive, apply the hotfix or download the current build. The source fix is on `main`.

</details>

---

## Step 3: Extract to a permanent folder

1. Extract the archive to a **permanent folder**, for example `D:\OpenWSA`.
   - Do **not** install into `C:\Program Files`, a temporary folder, a network drive, or a path you plan to rename later.
   - Keep the extracted files and VHDX disks on an SSD. Avoid removable or network drives for `LocalCache`.
2. Confirm the extracted folder contains `Run-Install.cmd`, `Install.ps1`, `OpenWsa.cer`, `AppxManifest.xml`, and the `OpenWsaSettings`, `WsaClient`, `WsaService`, and `Tools` folders.

```text
D:\OpenWSA\
├─ Run-Install.cmd          ← double-click this (elevates automatically)
├─ Install.ps1              ← the installer it runs
├─ OpenWsa.cer              ← code-signing certificate trusted during install
├─ AppxManifest.xml         ← MSIX package manifest (OpenWsa.AndroidSubsystem)
├─ OpenWsaSettings\         ← settings, widget, APK installer
├─ WsaClient\               ← desktop shell, graphics, input, bridges
├─ WsaService\              ← Hyper-V VM service, virtual bootloader
├─ Tools\                   ← boot images, kernel, initrd, diagnostic scripts
├─ userdata.vhdx            ← seed writable data disk
└─ metadata.vhdx            ← seed writable metadata disk
```

> [!IMPORTANT]
> **Do not move or rename the folder after installation.** Package registration and shortcuts point to its absolute path. If you move it, re-run `Run-Install.cmd` from the new location.

**Why a permanent, short path?** The MSIX package is registered **loose** (in place) from the extracted folder rather than copied into `C:\Program Files\WindowsApps`. Windows keeps the absolute path in the package registration and in the Start menu shortcuts. Long paths with non-ASCII characters can also hit Windows path-length limits when the boot image or rollback snapshots are written underneath the install folder.

---

## Step 4: Run the installer

Double-click **`Run-Install.cmd`** and approve the administrator prompt (or right-click it and choose **Run as administrator**).

**What `Run-Install.cmd` actually does:** it checks for an elevated token; if you are not an administrator, it relaunches itself with `Start-Process -Verb RunAs`, then runs `Install.ps1` with `-NoProfile -ExecutionPolicy Bypass`.

```bat
@echo off
title OpenWsa v2.3.0 Installer
net session >nul 2>&1
if %errorlevel% neq 0 (
    powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0Install.ps1"
pause
```

*Excerpt from [`scripts/build_release_matrix.py`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/scripts/build_release_matrix.py), which generates `Run-Install.cmd` and `Install.ps1` for every release archive.*

### What the installer does

| Order | Action | Why it matters |
| :---: | :--- | :--- |
| **1** | Trusts the bundled certificate **`OpenWsa.cer`** in the local machine Root and Trusted People stores | Lets Windows run the signed Open WSA Next binaries and register the package |
| **2** | Removes stale per-user COM overrides from earlier or moved installs, and enables sideloading policy | Prevents "app not found" errors from old registrations |
| **3** | Registers **`AppxManifest.xml`** as the package **`OpenWsa.AndroidSubsystem`** | Makes Open WSA Next a proper Windows application package |
| **4** | Creates `LocalCache\SharedTemp` and seeds **`userdata.vhdx`** and **`metadata.vhdx`** if they are missing | Gives Android its writable storage on first boot |
| **5** | Launches **OpenWsa Settings** (`wsa-settings:`) and opens Android Settings (`wsa://com.android.settings`) | Zero-touch first run: apps and icons sync automatically |

**The certificate step and the disk-seeding step, from the generated `Install.ps1`:**

```powershell
# 1. Trust CN=OpenWsa code-signing certificate
$cer = Join-Path $root "OpenWsa.cer"
if (Test-Path $cer) {
    Write-Host "[1/4] Installing OpenWsa.cer into LocalMachine\Root & TrustedPeople..."
    Import-Certificate -FilePath $cer -CertStoreLocation "Cert:\LocalMachine\Root" | Out-Null
    Import-Certificate -FilePath $cer -CertStoreLocation "Cert:\LocalMachine\TrustedPeople" | Out-Null
}

# 3. Register MSIX package from extracted folder & seed LocalCache VHDX files if missing
$manifest = Join-Path $root "AppxManifest.xml"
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

# 4. Launch OpenWsa Settings + auto-start Android Settings on first install
Start-Process -FilePath "explorer.exe" -ArgumentList "wsa-settings:"
Start-Sleep -Seconds 1
Start-Process -FilePath "explorer.exe" -ArgumentList "wsa://com.android.settings"
```

> [!NOTE]
> The generated installer's banner still prints the historical name `OpenWsa v2.3.0`; the product name in this documentation is **Open WSA Next**. The script logic is the shipped code.

**Step 2 in the installer — stale COM overrides and sideloading policy — in the shipping script:**

```powershell
# 2. Clean any stale per-user HKCU COM ProxyStub overrides from older/moved installs & enable sideloading
foreach ($k in @(
    "HKCU:\Software\Classes\CLSID\{76913B52-F9EB-4FAE-8DE7-24C20BDCF37B}",
    "HKCU:\Software\Classes\Interface\{02754A08-9A4F-48DA-8209-51238D00278A}",
    # … additional interface GUIDs from the same list …
)) {
    if (Test-Path $k) { Remove-Item $k -Recurse -Force -ErrorAction SilentlyContinue }
}
$unlockKey = "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\AppModelUnlock"
if (-not (Test-Path $unlockKey)) { New-Item -Path $unlockKey -Force | Out-Null }
Set-ItemProperty -Path $unlockKey -Name "AllowAllTrustedApps" -Type DWord -Value 1
Set-ItemProperty -Path $unlockKey -Name "AllowDevelopmentWithoutDevLicense" -Type DWord -Value 1
```

### The install flow at a glance

```mermaid
flowchart TD
    A["Double-click Run-Install.cmd"] --> B{"Administrator token?"}
    B -->|No| C["Relaunch with RunAs"]
    C --> B
    B -->|Yes| D["Run Install.ps1"]
    D --> E["Import OpenWsa.cer to LocalMachine Root + TrustedPeople"]
    E --> F["Remove stale HKCU COM overrides; enable AllowAllTrustedApps"]
    F --> G["Add-AppxPackage -Register AppxManifest.xml"]
    G --> H{"userdata.vhdx / metadata.vhdx in LocalCache?"}
    H -->|Missing| I["Copy seed disks from extracted folder"]
    H -->|Present| J["Keep existing data"]
    I --> K["Launch wsa-settings: and wsa://com.android.settings"]
    J --> K
    K --> L["First boot: Android initializes (1–3 minutes)"]
```

*The installer is deliberately idempotent: running it again keeps existing `userdata.vhdx` and `metadata.vhdx`, re-registers the package, and re-seeds any missing disks.*

### What happens next

- The first boot takes **one to three minutes** while Android initializes. Later boots are faster.
- Android Settings opens so apps and icons sync. You can close it once the desktop appears. The release notes estimate about 20 seconds for Android Settings to open and start syncing on a warm machine.
- If you chose a Magisk build, **Magisk Manager v31.1** is installed as a user app on this first boot. Open it, enable **Zygisk** only if an app needs it, and restart Open WSA Next from OpenWsa Settings.

> [!WARNING]
> **Magisk users:** never re-lock the bootloader while a Magisk-patched boot image is installed. Restore `stock_boot.img` first if you ever want to re-lock. See [Flashing and recovery](FLASHING_AND_RECOVERY.md#bootloader-lock-state).

### First steps

| Do this | Where |
| :--- | :--- |
| **Tune memory, GPU, lifecycle, language, and network** | Open **OpenWsa Settings** (pinned to Start after installation). |
| **Install an Android app** | Double-click an APK, drag it onto an Open WSA Next window, or use the built-in APK installer. |
| **Share files** | In Android, open `/sdcard/Windows` — it maps to your Windows user folder. |
| **Enable ADB (advanced)** | Turn on ADB in OpenWsa Settings, then `adb connect 127.0.0.1:58526`. |
| **Check the local network switch** | It is **off** by default. Turn it on only for casting, smart devices, or LAN servers. |

---

## Configuration notes

### Memory and WSL2

Hyper-V shares physical memory between guests. On 8–12 GB machines, allocate **2–4 GB** to Open WSA Next and avoid running heavy WSL2 workloads at the same time. On 16 GB or more, 4–6 GB is comfortable.

| Physical RAM | Suggested allocation to Open WSA Next | What else to keep in mind |
| :--- | :--- | :--- |
| 8 GB | 2–3 GB | Close WSL2, Docker, and browser tabs while Android is running |
| 12 GB | 3–4 GB | Light WSL2 use is fine |
| 16 GB | 4–6 GB | Comfortable for several Android apps at once |
| 32 GB+ | 6–8 GB | Plenty of room for heavy apps and games |

**Why does WSL2 matter?** WSL2 uses the same Windows hypervisor as Open WSA Next. Both reserve the memory they are configured to use, whether or not Linux is actively doing work inside them. A machine with 8 GB of RAM, 4 GB assigned to WSL2, and 4 GB assigned to Android leaves nothing for Windows itself. Windows then swaps heavily, and both guests look slow.

**Check how much memory is currently assigned to WSL2** in a PowerShell window:

```powershell
Get-Content "$env:USERPROFILE\.wslconfig" -ErrorAction SilentlyContinue
```

If you see `memory=8GB` in `[wsl2]`, lower it, or close WSL2 (`wsl --shutdown`) before starting Android.

### GPU selection

By default Open WSA Next can use either the power-saving or high-performance GPU. On multi-GPU laptops, choose the adapter in **OpenWsa Settings → Display / GPU**:

- **High performance** — prefer the discrete GPU.
- **Power saving** — prefer the integrated GPU.
- **Specific GPU** — use the selected adapter explicitly.

If Vulkan rendering shows artifacts, set **Advanced → Bridging & sharing → Vulkan driver → None** to switch to OpenGL ES through ANGLE, then test again. See [GPU and display](GPU_AND_DISPLAY.md).

> [!TIP]
> On a laptop with both an integrated and a discrete GPU, the first question for any graphics bug is: **does it happen in both GPU modes, and does it happen with Vulkan driver = None?** Answering those two questions narrows a graphics issue down more than any other information you can provide.

### Network isolation

Network isolation is enabled by default: Android can reach the internet, but cannot reach your Windows host or private LAN ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, plus link-local and CGNAT ranges). Enable **Advanced → Bridging & sharing → Local network access** only when an app needs local devices, casting, or LAN servers, and turn it off again afterwards. See [Networking and bridges](NETWORKING_AND_BRIDGES.md).

**What still works with isolation on:** internet access, DNS, ADB on `127.0.0.1:58526`, the internal SystemUI bridge on port `58532`, the shared folder, and the host Bluetooth and Wi-Fi bridges. Everything that goes through a documented channel keeps working; only raw traffic to your LAN is blocked.

### Display language

OpenWsa Settings supports English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español, and **Follow Windows**. The selected language is synced into Android on first boot, even under default network isolation. If you change it later, restart Open WSA Next when prompted.

**How the language reaches Android:** the selected language is stored in the host settings, published by `ClientSysUiBridge` over TCP `58532`, and applied inside `OpenWsaSystemUI` / Android on first boot. The WFP isolation rule for `58532` was added in v2.3.0 precisely so this first-boot sync works with the firewall on.

---

## Updating

| Update type | How |
| :--- | :--- |
| **New build of the same package line** | Close Open WSA Next. Replace the extracted application files with the new build, **keeping** your `LocalCache\userdata.vhdx` and `LocalCache\metadata.vhdx`, then run `Run-Install.cmd` again. |
| **Boot image or add-on** | Use the built-in Recovery or `fastbootd` — see [Flashing and recovery](FLASHING_AND_RECOVERY.md). |
| **Full custom ROM** | Flash an `openwsa-rom-v1` package — see the [Custom ROM guide](CUSTOM_ROM_GUIDE.md). Keep a rollback snapshot before wiping data. |
| **Hotfix for an early v2.3.0 archive** | Apply `OpenWSA-v2.3.0-Hotfix-Patch1.zip` (`Run-Hotfix.cmd`) or the text-only `Fix-OpenWsa-Startup.ps1`, or download the current archive. |

> [!WARNING]
> Never delete `userdata.vhdx` or `metadata.vhdx` from the package `LocalCache` unless you intend to factory reset Android. They hold all installed apps and user data.

**Update checklist:**

- [ ] Stop Android from OpenWsa Settings and wait for the virtual machine to shut down.
- [ ] Copy `LocalCache\userdata.vhdx` and `LocalCache\metadata.vhdx` to a backup folder if the build is important to you.
- [ ] Extract the new build to the **same** permanent folder (or a new folder and delete the old one afterwards).
- [ ] Run `Run-Install.cmd` again.
- [ ] Start Open WSA Next and confirm the version in **OpenWsa Settings → About**.

**Why the installer keeps `LocalCache`:** the seed disks in the archive are a pristine first-boot image. The installer copies a seed only when the destination file does not exist (`if ((Test-Path $srcDisk) -and -not (Test-Path $dstDisk))`). On an update, the existing `userdata.vhdx` stays in place, so your apps, settings, and files survive.

---

## Clean uninstall

Close Open WSA Next and stop its virtual machine first, then open an **elevated PowerShell** window and run:

```powershell
Get-AppxPackage OpenWsa.AndroidSubsystem | Remove-AppxPackage
Remove-Item "HKCU:\Software\Microsoft\WSA" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item "$env:LOCALAPPDATA\OpenWSA" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\OpenWsaApps" -Recurse -Force -ErrorAction SilentlyContinue
```

Then:

1. **Delete the extracted Open WSA Next folder** (for example `D:\OpenWSA`). This removes the VHDX disks that shipped in the archive, including the seed `userdata.vhdx` and `metadata.vhdx`.
2. **Optional — remove the trusted certificate** imported during installation:

```powershell
Get-ChildItem Cert:\LocalMachine\Root, Cert:\LocalMachine\TrustedPeople |
  Where-Object { $_.Subject -eq "CN=OpenWsa" } |
  Remove-Item
```

3. **Optional — remove the rollback snapshots** if you no longer need them:

```powershell
Remove-Item "C:\ProgramData\OpenWsaService\rollback" -Recurse -Force -ErrorAction SilentlyContinue
```

> [!NOTE]
> Removing the certificate means Windows will no longer trust Open WSA Next binaries until you run `Run-Install.cmd` again. Remove it only if you are uninstalling for good.

**What stays behind after an uninstall?**

| Item | Path | Keep or remove? |
| :--- | :--- | :--- |
| Package registration | `OpenWsa.AndroidSubsystem` | Removed by `Remove-AppxPackage` |
| User settings | `HKCU:\Software\Microsoft\WSA` | Removed by the command above |
| Packaged app data (including `LocalCache\userdata.vhdx`) | `%LOCALAPPDATA%\Packages\OpenWsa.AndroidSubsystem_*\LocalCache` | Removed together with the package; **back it up first if you want your Android data** |
| Start menu shortcuts | `%APPDATA%\Microsoft\Windows\Start Menu\Programs\OpenWsaApps` | Removed by the command above |
| Extracted program folder | e.g. `D:\OpenWSA` | Delete manually |
| Rollback snapshots | `C:\ProgramData\OpenWsaService\rollback` | Delete manually if you are uninstalling for good |
| Trusted certificate | LocalMachine Root / TrustedPeople | Optional removal (step 2) |

<details>
<summary><strong>Backing up Android data before uninstalling</strong></summary>

1. Stop Open WSA Next from OpenWsa Settings and wait for the virtual machine to exit.
2. Find the package folder:

   ```powershell
   $pkg = Get-AppxPackage OpenWsa.AndroidSubsystem
   $cache = Join-Path $env:LOCALAPPDATA "Packages\$($pkg.PackageFamilyName)\LocalCache"
   explorer $cache
   ```

3. Copy `userdata.vhdx` and `metadata.vhdx` to a backup folder.
4. To restore later, install Open WSA Next again, stop it, and copy the two files back into the new package's `LocalCache` folder with the same names.

</details>

---

## Troubleshooting

| Symptom | What to try |
| :--- | :--- |
| `0x80070002` on startup | The writable disks were not found. Ensure `Run-Install.cmd` was run **as administrator**; it seeds missing `userdata.vhdx` / `metadata.vhdx` into `LocalCache`. Re-run the installer. |
| `0xC0350005` (`ERROR_HV_INVALID_PARAMETER`) | Update to the current v2.3.0 build. Initial v2.3.0 archives passed Intel-only PMU/LBR settings that fail on AMD and some other CPUs; the fixed service omits them. |
| VM fails to start | Confirm **Virtual Machine Platform** and **Hyper-V** are enabled, virtualization is enabled in firmware, and no conflicting third-party hypervisor is installed. |
| A console window flashes and closes | Same as above — enable Virtual Machine Platform, and update any third-party hypervisor (for example older VMware) so it coexists with Hyper-V. |
| First boot seems stuck | Wait up to three minutes; Android is initializing apps and icons. If it still does not finish, collect logs (see below) and open an issue. |
| Black window or GPU glitches | Set **Advanced → Bridging & sharing → Vulkan driver → None**, update your GPU driver, and try the other GPU mode. |
| Play Store opens in English | Minimal GMS ships a lightweight base store. Sign in and let Play Store update its language resources. |
| Magisk shows Zygisk disabled | Normal default. Enable Zygisk in Magisk → Settings and restart Open WSA Next. |
| SmartScreen warns about the installer | Verify the SHA-256 and the signature ([below](#verify-the-signature-again)); self-built binaries use a different certificate and will warn. |
| Installer says `AppxManifest.xml not found` | You ran `Install.ps1` from the wrong folder or did not extract the full archive. Run `Run-Install.cmd` from the folder that contains `AppxManifest.xml`. |
| Settings app does not open after install | Run `explorer.exe wsa-settings:` from <kbd>Win</kbd>+<kbd>R</kbd>, or launch **OpenWsa Settings** from the Start menu. If the package is missing, re-run `Run-Install.cmd`. |

### Verify the signature again

If you are re-checking a suspect binary after a troubleshooting step:

```powershell
$exe = ".\OpenWsaSettings\OpenWsaSettings.exe"
$sig = Get-AuthenticodeSignature $exe
$sig | Format-List Status, StatusMessage, SignerCertificate, TimeStamperCertificate
if ($sig.SignerCertificate.Thumbprint -ne "BA9CDD33F937F4DC41C05C72512557AAD21499E6") {
    Write-Warning "Unexpected signer — stop and re-download from Releases"
}
```

### Logs to collect before reporting

- `%TEMP%\OpenWsaClient.log` — windows, display, input, audio, bridges
- `%TEMP%\OpenWsaDeviceHost.log` — frame routing, virtual devices
- `C:\ProgramData\OpenWsaService\OpenWsaService.log` — VM, disks, networking, boot
- or run `.\Collect-OpenWsa-Diag.ps1` from the release folder

```powershell
# From the extracted release folder
.\Collect-OpenWsa-Diag.ps1
```

**Troubleshooting flow in one diagram:**

```mermaid
flowchart TD
    S["Startup fails or VM will not start"] --> A{"0x80070002?"}
    A -->|Yes| B["Re-run Run-Install.cmd as administrator; check LocalCache for userdata.vhdx and metadata.vhdx"]
    A -->|No| C{"0xC0350005?"}
    C -->|Yes| D["Update to current v2.3.0 build or apply Hotfix Patch 1"]
    C -->|No| E{"Console flashes and closes?"}
    E -->|Yes| F["Enable Virtual Machine Platform + Hyper-V; update or remove conflicting hypervisor"]
    E -->|No| G{"Window opens black or glitches?"}
    G -->|Yes| H["Vulkan driver → None; update GPU driver; try other GPU mode"]
    G -->|No| I["Collect logs with Collect-OpenWsa-Diag.ps1 and open an issue"]
```

More help: [FAQ and troubleshooting](FAQ.md) · [Open an issue](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) · [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md) for private vulnerability reports.

---

## HTML and CSS in this guide

Every guide in this repository is a Markdown file that mixes GitHub-safe HTML with fenced source you can copy. Here is the requirements card at the top of this page as raw HTML that GitHub renders without any stylesheet:

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>Windows 11 x64</h3>
      <p>Build 22000 or later. Windows 10, ARM64, and 32-bit hosts are not supported.</p>
    </td>
    <td width="33%" valign="top">
      <h3>Hyper-V ready</h3>
      <p>Virtualization enabled in firmware and Virtual Machine Platform / Hyper-V enabled in Windows.</p>
    </td>
    <td width="33%" valign="top">
      <h3>8 GB RAM · 6 GB disk</h3>
      <p>16 GB RAM and 15 GB on an SSD recommended; allocate 2–4 GB of RAM to Android.</p>
    </td>
  </tr>
</table>

**The HTML source of that card:**

```html
<table>
  <tr>
    <td width="33%" valign="top">
      <h3>Windows 11 x64</h3>
      <p>Build 22000 or later. Windows 10, ARM64, and 32-bit hosts are not supported.</p>
    </td>
    <td width="33%" valign="top">
      <h3>Hyper-V ready</h3>
      <p>Virtualization enabled in firmware and Virtual Machine Platform / Hyper-V enabled in Windows.</p>
    </td>
    <td width="33%" valign="top">
      <h3>8 GB RAM · 6 GB disk</h3>
      <p>16 GB RAM and 15 GB on an SSD recommended; allocate 2–4 GB of RAM to Android.</p>
    </td>
  </tr>
</table>
```

**Optional CSS for the same cards in your own renderer** — GitHub strips `<style>` blocks and `style="…"` attributes, so this CSS is shown as a copyable example; the docs website uses only its Jekyll theme:

```css
.ow-req-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 14px;
  margin: 22px 0;
}

.ow-req-card {
  padding: 18px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--grad-card-soft);
}

.ow-req-card h3 {
  margin: 0 0 8px;
  font-size: 1rem;
  color: var(--text-strong);
}

.ow-req-card p {
  margin: 0;
  color: var(--muted);
  font-size: 0.88rem;
  line-height: 1.6;
}
```

> [!NOTE]
> **What GitHub renders:** `<table>`, `<td width=… valign=…>`, headings, paragraphs, and inline code. **What GitHub strips:** the `ow-req-card` CSS, gradients, and rounded borders. The complete component library, with a live example and source for every element, is in [DOCS_COMPONENTS.md](DOCS_COMPONENTS.md).

---

## Next steps

- [Start here](START_HERE.md) — everyday tasks and plain-language explanations
- [Flashing and recovery](FLASHING_AND_RECOVERY.md) — boot menu, recovery, add-ons, rollback
- [GPU and display](GPU_AND_DISPLAY.md) — get the best graphics results
- [Networking and bridges](NETWORKING_AND_BRIDGES.md) — shared folder, LAN access, ADB, Bluetooth and Wi-Fi bridges
- [FAQ and troubleshooting](FAQ.md) — fixes for common problems
- [Architecture](ARCHITECTURE.md) — how it all works under the hood
- [PTPDA](PTPDA.md) — the documentation architecture every project Markdown file follows
