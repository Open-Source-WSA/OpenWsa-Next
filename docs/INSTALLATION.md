# Installation

**This guide takes you from a fresh Windows 11 PC to OpenWsa Next running your first Android app.** It covers requirements, checksum verification, the one-click installer, first-run behavior, updates, and a clean uninstall.

> [!TIP]
> **New to OpenWsa Next?** Read [Start here](START_HERE.md) first for a simpler overview, a download chooser, and a glossary. Come back here when you are ready to install.

**At a glance:**

| Step | What you do | Time |
| :---: | :--- | :--- |
| 1 | Enable virtualization in firmware and Windows | 5 minutes + restart |
| 2 | Download a package and `SHA256SUMS.txt`, verify the checksum | 2 minutes (plus download) |
| 3 | Extract to a permanent folder and run `Run-Install.cmd` | 1 minute |
| 4 | Wait for the first boot and open Android Settings | 1–3 minutes |

---

## Step 1 — Check requirements and enable virtualization

| Component | Minimum | Recommended |
| :--- | :--- | :--- |
| **OS** | Windows 11 x64, build 22000 (22H2) or later | Windows 11 23H2, 24H2, or 26H2 x64 |
| **CPU** | x86_64 with Intel VT-x or AMD-V | 4+ cores / 8+ threads with hardware virtualization |
| **Virtualization** | Virtual Machine Platform or Hyper-V | Virtual Machine Platform and Hyper-V enabled in firmware and Windows |
| **RAM** | 8 GB (allocate 2–4 GB to OpenWsa Next) | 16 GB or more (4–6 GB allocation) |
| **GPU** | Direct3D 11 / WDDM 2.0+ with current drivers | Dedicated NVIDIA/AMD GPU or a modern Intel integrated GPU |
| **Storage** | 6 GB free (SSD recommended) | 15 GB or more on NVMe or SATA SSD |

> [!WARNING]
> **Windows 11 x64 only.** Windows 10, 32-bit Windows, and ARM64 Windows hosts are not supported by the current host stack. ARM64 Windows support is a roadmap item. See [FAQ](FAQ.md#does-it-work-on-windows-10-arm64-windows-or-32-bit-windows).

### Enable virtualization

1. **In firmware:** restart your PC, enter the firmware settings (usually `Del`, `F2`, or `F10` at power-on), and enable **Intel VT-x** or **AMD-V / SVM**. Save and exit.
2. **In Windows:** open **Turn Windows features on or off**, tick **Virtual Machine Platform** and **Hyper-V**, then restart.
3. **Verify:** open PowerShell and run:

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

A healthy result shows **"Virtualization Enabled In Firmware: Yes"** or **"A hypervisor has been detected"**. If neither appears, revisit step 1.

> [!NOTE]
> If Hyper-V is already used by WSL2, Docker, or another VM tool, OpenWsa Next can share the platform — but they compete for memory. On 8–12 GB machines, close heavy WSL2 workloads while Android is running.

## Step 2: Download and verify

1. Open the repository [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) page.
2. Download the package you want (see the chooser below) **and** `SHA256SUMS.txt`.
3. Open PowerShell in your Downloads folder and run:

```powershell
Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "GMS-x64.zip"
```

The **computed hash must match** the entry in `SHA256SUMS.txt` (case-insensitive). If it does not match, delete the file and download it again — never install an archive whose checksum fails.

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

- **GMS** is a minimal set: Google Play Store, Google Play Services, and the Google Services Framework. It is not a full Google app suite.
- **Magisk** is a root solution for advanced users. Magisk packages install Magisk Manager as a normal user app on first boot; Zygisk is disabled by default.
- **Add-ons** are flashed from Recovery — they are not installed with `Run-Install.cmd`. See [Flashing and recovery](FLASHING_AND_RECOVERY.md#install-recovery-add-ons).

## Step 3 — Extract to a permanent folder

1. Extract the archive to a **permanent folder**, for example `D:\OpenWSA`.
   - Do **not** install into `C:\Program Files`, a temporary folder, a network drive, or a path you plan to rename later.
   - Keep the extracted files and VHDX disks on an SSD. Avoid removable or network drives for `LocalCache`.
2. Confirm the extracted folder contains `Run-Install.cmd`, `Install.ps1`, `OpenWsa.cer`, `AppxManifest.xml`, and the `OpenWsaSettings`, `WsaClient`, `WsaService`, and `Tools` folders.

> [!IMPORTANT]
> **Do not move or rename the folder after installation.** Package registration and shortcuts point to its absolute path. If you move it, re-run `Run-Install.cmd` from the new location.

## Step 4 — Run the installer

Double-click **`Run-Install.cmd`** and approve the administrator prompt (or right-click it and choose **Run as administrator**).

### What the installer does

| Order | Action | Why it matters |
| :---: | :--- | :--- |
| 1 | Trusts the bundled certificate **`OpenWsa.cer`** in the local machine Root and Trusted People stores | Lets Windows run the signed OpenWsa Next binaries and register the package |
| 2 | Removes stale per-user COM overrides from earlier or moved installs, and enables sideloading policy | Prevents "app not found" errors from old registrations |
| 3 | Registers **`AppxManifest.xml`** as the package **`OpenWsa.AndroidSubsystem`** | Makes OpenWsa Next a proper Windows application package |
| 4 | Seeds **`userdata.vhdx`** and **`metadata.vhdx`** into the package's `LocalCache` if they are missing | Gives Android its writable storage on first boot |
| 5 | Launches **OpenWsa Settings** and opens Android Settings (`wsa://com.android.settings`) | Zero-touch first run: apps and icons sync automatically |

### What happens next

- The first boot takes **one to three minutes** while Android initializes. Later boots are faster.
- Android Settings opens so apps and icons sync. You can close it once the desktop appears.
- If you chose a Magisk build, **Magisk Manager v31.1** is installed as a user app on this first boot. Open it, enable **Zygisk** only if an app needs it, and restart OpenWsa Next from OpenWsa Settings.

> [!WARNING]
> **Magisk users:** never re-lock the bootloader while a Magisk-patched boot image is installed. Restore `stock_boot.img` first if you ever want to re-lock. See [Flashing and recovery](FLASHING_AND_RECOVERY.md#bootloader-lock-state).

## Verify the signature

Release binaries are Authenticode-signed and timestamped. After installing, you can check any host binary:

```powershell
Get-AuthenticodeSignature .\OpenWsaSettings\OpenWsaSettings.exe |
  Format-List Status, SignerCertificate, TimeStamperCertificate
```

Expected result:

- **Status:** `Valid`
- **Signer subject:** `CN=OpenWsa`
- **Signer thumbprint:** `BA9CDD33F937F4DC41C05C72512557AAD21499E6`

The full certificate details are in [SECURITY.md](../SECURITY.md).

## First steps

| Do this | Where |
| :--- | :--- |
| **Tune memory, GPU, lifecycle, language, and network** | Open **OpenWsa Settings** (pinned to Start after installation). |
| **Install an Android app** | Double-click an APK, drag it onto an OpenWsa window, or use the built-in APK installer. |
| **Share files** | In Android, open `/sdcard/Windows` — it maps to your Windows user folder. |
| **Enable ADB (advanced)** | Turn on ADB in OpenWsa Settings, then `adb connect 127.0.0.1:58526`. |
| **Check the local network switch** | It is **off** by default. Turn it on only for casting, smart devices, or LAN servers. |

## Configuration notes

### Memory and WSL2

Hyper-V shares physical memory between guests. On 8–12 GB machines, allocate **2–4 GB** to OpenWsa Next and avoid running heavy WSL2 workloads at the same time. On 16 GB or more, 4–6 GB is comfortable.

### GPU selection

By default OpenWsa Next can use either the power-saving or high-performance GPU. On multi-GPU laptops, choose the adapter in **OpenWsa Settings → Display / GPU**:

- **High performance** — prefer the discrete GPU.
- **Power saving** — prefer the integrated GPU.
- **Specific GPU** — use the selected adapter explicitly.

If Vulkan rendering shows artifacts, set **Advanced → Bridging & sharing → Vulkan driver → None** to switch to OpenGL ES through ANGLE, then test again. See [GPU and display](GPU_AND_DISPLAY.md).

### Network isolation

Network isolation is enabled by default: Android can reach the internet, but cannot reach your Windows host or private LAN ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`). Enable **Advanced → Bridging & sharing → Local network access** only when an app needs local devices, casting, or LAN servers, and turn it off again afterwards. See [Networking and bridges](NETWORKING_AND_BRIDGES.md).

### Display language

OpenWsa Settings supports English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español, and **Follow Windows**. The selected language is synced into Android on first boot, even under default network isolation. If you change it later, restart OpenWsa Next when prompted.

## Updating

| Update type | How |
| :--- | :--- |
| **New build of the same package line** | Close OpenWsa Next. Replace the extracted application files with the new build, **keeping** your `LocalCache\userdata.vhdx` and `LocalCache\metadata.vhdx`, then run `Run-Install.cmd` again. |
| **Boot image or add-on** | Use the built-in Recovery or `fastbootd` — see [Flashing and recovery](FLASHING_AND_RECOVERY.md). |
| **Full custom ROM** | Flash an `openwsa-rom-v1` package — see the [Custom ROM guide](CUSTOM_ROM_GUIDE.md). Keep a rollback snapshot before wiping data. |

> [!WARNING]
> Never delete `userdata.vhdx` or `metadata.vhdx` from the package `LocalCache` unless you intend to factory reset Android. They hold all installed apps and user data.

## Clean uninstall

Close OpenWsa Next and stop its virtual machine first, then open an **elevated PowerShell** window and run:

```powershell
Get-AppxPackage OpenWsa.AndroidSubsystem | Remove-AppxPackage
Remove-Item "HKCU:\Software\Microsoft\WSA" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item "$env:LOCALAPPDATA\OpenWSA" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\OpenWsaApps" -Recurse -Force -ErrorAction SilentlyContinue
```

Then:

1. **Delete the extracted OpenWsa folder** (for example `D:\OpenWSA`). This removes the VHDX disks, including `userdata.vhdx`.
2. **Optional — remove the trusted certificate** imported during installation:

```powershell
Get-ChildItem Cert:\LocalMachine\Root, Cert:\LocalMachine\TrustedPeople |
  Where-Object { $_.Subject -eq "CN=OpenWsa" } |
  Remove-Item
```

> [!NOTE]
> Removing the certificate means Windows will no longer trust OpenWsa Next binaries until you run `Run-Install.cmd` again. Remove it only if you are uninstalling for good.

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
| Magisk shows Zygisk disabled | Normal default. Enable Zygisk in Magisk → Settings and restart OpenWsa Next. |
| SmartScreen warns about the installer | Verify the SHA-256 and the signature ([above](#verify-the-signature)). Self-built binaries use a different certificate and will warn. |

**Logs to collect before reporting:**

- `%TEMP%\OpenWsaClient.log`
- `%TEMP%\OpenWsaDeviceHost.log`
- `C:\ProgramData\OpenWsaService\OpenWsaService.log`
- or run `.\Collect-OpenWsa-Diag.ps1` from the release folder

More help: [FAQ and troubleshooting](FAQ.md) · [Open an issue](https://github.com/Open-Source-WSA/OpenWsa-Next/issues).

## Next steps

- [Start here](START_HERE.md) — everyday tasks and plain-language explanations
- [Flashing and recovery](FLASHING_AND_RECOVERY.md) — boot menu, recovery, add-ons, rollback
- [GPU and display](GPU_AND_DISPLAY.md) — get the best graphics results
- [Networking and bridges](NETWORKING_AND_BRIDGES.md) — shared folder, LAN access, ADB, Bluetooth and Wi-Fi bridges
- [Architecture](ARCHITECTURE.md) — how it all works under the hood
