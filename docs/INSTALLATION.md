# Installation

This guide covers a clean installation of OpenWsa Next on Windows 11 x64, first-run behavior, updates, and clean uninstall.

> **New to OpenWsa Next?** Read the [plain-language guide](START_HERE.md) first for a simple overview, download chooser, and glossary.

## Requirements

| Component | Minimum | Recommended |
| :--- | :--- | :--- |
| OS | Windows 11 x64 build 22000 (22H2) or later | Windows 11 23H2, 24H2, or 26H2 x64 |
| CPU | x86_64 with Intel VT-x or AMD-V | 4+ cores / 8+ threads with hardware virtualization |
| Virtualization | Virtual Machine Platform or Hyper-V | Virtual Machine Platform and Hyper-V enabled in firmware and Windows |
| RAM | 8 GB | 16 GB or more |
| GPU | Direct3D 11 / WDDM 2.0+ | Dedicated NVIDIA/AMD GPU or current Intel iGPU driver |
| Storage | 6 GB free (SSD recommended) | 15 GB or more on NVMe/SATA SSD |

> Windows 10, 32-bit Windows, and ARM64 Windows are **not supported** by the current host stack. Windows 11 ARM64 support is a roadmap item.

### Enable virtualization

1. Enable Intel VT-x or AMD-V (SVM) in firmware settings.
2. In Windows, turn on **Windows Features → Virtual Machine Platform** and **Hyper-V** (or the Hyper-V hypervisor and Virtual Machine Platform components).
3. Restart Windows and verify with:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

If Hyper-V is already used by WSL2, Docker, or other virtualization, OpenWsa Next can share the platform but competes for memory.

## Download

1. Open the repository [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) page.
2. Download the package you want and `SHA256SUMS.txt`.
3. Verify the download:

```powershell
Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "GMS-x64.zip"
```

The computed hash must match the entry in `SHA256SUMS.txt` (case-insensitive).

### Which package?

| Package | GMS | Magisk | Best for |
| :--- | :---: | :---: | :--- |
| `Stock` | No | Stock boot | Clean AOSP-style usage, no Google services, no root |
| `GMS` | Yes | Stock boot | Play Store and Google Play Services without root |
| `Magisk` | No | Yes | Rooted setup without Google services |
| `GMS + Magisk` | Yes | Yes | Google services plus root |
| `Boot-Tools` | — | Both images | Manual boot flashing, recovery work, or repairing a boot image |
| `Addon-MinimalGMS` | Adds GMS | — | Convert a Stock install to GMS through Recovery |
| `Addon-RemoveGMS` | Removes GMS | — | Restore a clean no-GMS install through Recovery |

## Install

1. Extract the archive to a **permanent folder**, for example `D:\OpenWSA`.
   - Do not install into `C:\Program Files`, a temporary folder, or a path you plan to rename later.
2. Double-click **`Run-Install.cmd`** and approve the administrator prompt.
3. The installer performs four steps:
   - Trusts the bundled code-signing certificate (`OpenWsa.cer`) in the local machine root and trusted people stores.
   - Removes stale per-user COM overrides from earlier or moved installs and enables sideloading policy.
   - Registers `AppxManifest.xml` as the `OpenWsa.AndroidSubsystem` package and seeds `userdata.vhdx` and `metadata.vhdx` into the package's `LocalCache` if they are missing.
   - Launches **OpenWsa Settings** and opens Android Settings (`wsa://com.android.settings`) so apps and icons sync on first boot.
4. Wait for the first boot to finish. First launch can take one to three minutes while Android initializes.

### Certificate trust

Release binaries are Authenticode-signed and timestamped. `Run-Install.cmd` imports `OpenWsa.cer`. You can verify the signature manually:

```powershell
Get-AuthenticodeSignature .\OpenWsaSettings\OpenWsaSettings.exe |
  Format-List Status, SignerCertificate, TimeStamperCertificate
```

Expected status: `Valid`.

If SmartScreen shows a warning on first download, verify the SHA-256 and certificate before continuing.

## First steps

- Open **OpenWsa Settings** to choose memory, GPU, VM lifecycle mode, display language, and network access.
- Install APKs by double-clicking them, dragging them onto a window, or using the built-in APK installer.
- Open the shared folder from Android at `/sdcard/Windows` (mapped to your Windows user folder).
- If you chose a Magisk build, Magisk Manager installs as a user app on first boot. Open it, enable **Zygisk** if needed, and restart OpenWsa Next.

## Configuration notes

### Memory and WSL2

On 8–12 GB machines, allocate 2–4 GB to OpenWsa Next and avoid running heavy WSL2 workloads at the same time. Hyper-V memory is shared between guests.

### GPU selection

By default OpenWsa Next can use a power-saving or high-performance GPU. For multi-GPU laptops, choose the adapter in Settings. If Vulkan rendering has artifacts, switch **Advanced → Bridging & sharing → Vulkan driver → None** and test again.

### Network isolation

Network isolation is enabled by default: Android can reach the internet, but cannot reach the host or private LAN ranges. Enable **Advanced → Bridging & sharing → Local network access** only when an app needs local devices, casting, or LAN servers. See [Networking and bridges](NETWORKING_AND_BRIDGES.md).

### Display language

The host UI supports English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español, and **Follow Windows**. The selected language is synced into Android on first boot.

## Updating

- **Within the same package line:** replace the extracted application files with the new build, keep your `LocalCache\userdata.vhdx` and `metadata.vhdx`, then run `Run-Install.cmd` again.
- **Boot or add-on updates:** use the built-in Recovery or `fastbootd` as described in [Flashing and recovery](FLASHING_AND_RECOVERY.md).
- **Full custom ROM updates:** use an `openwsa-rom-v1` package as described in [Custom ROM guide](CUSTOM_ROM_GUIDE.md). Keep a rollback backup before wiping data.

> Never delete `userdata.vhdx` or `metadata.vhdx` from the package `LocalCache` unless you intend to factory reset Android.

## Clean uninstall

Close OpenWsa Next and stop its VM first, then run in an elevated PowerShell window:

```powershell
Get-AppxPackage OpenWsa.AndroidSubsystem | Remove-AppxPackage
Remove-Item "HKCU:\Software\Microsoft\WSA" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item "$env:LOCALAPPDATA\OpenWSA" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\OpenWsaApps" -Recurse -Force -ErrorAction SilentlyContinue
```

Then delete the extracted OpenWsa folder. If you also want to remove the trusted certificate imported during installation:

```powershell
Get-ChildItem Cert:\LocalMachine\Root, Cert:\LocalMachine\TrustedPeople |
  Where-Object { $_.Subject -eq "CN=OpenWsa" } |
  Remove-Item
```

## Troubleshooting

| Symptom | What to try |
| :--- | :--- |
| `0x80070002` on startup | Ensure `Run-Install.cmd` was run as administrator; it seeds missing `userdata.vhdx` / `metadata.vhdx` into `LocalCache`. Re-run the installer. |
| `0xC0350005` (`ERROR_HV_INVALID_PARAMETER`) | Update to the current v2.3.0 or later build. Older v2.3.0 archives passed Intel-only PMU/LBR settings that fail on AMD and some other CPUs. |
| VM fails to start | Confirm Virtual Machine Platform and Hyper-V are enabled, virtualization is enabled in firmware, and no third-party hypervisor conflict exists. |
| Black window or GPU glitches | Switch Vulkan driver to **None** in Advanced settings and update GPU drivers. |
| Play Store opens in English | Minimal GMS ships a lightweight base store; sign in and let Play update language resources. |
| Magisk shows Zygisk disabled | Normal default. Enable Zygisk in Magisk → Settings and restart OpenWsa Next. |

More help is in the [FAQ and troubleshooting](FAQ.md) guide.
