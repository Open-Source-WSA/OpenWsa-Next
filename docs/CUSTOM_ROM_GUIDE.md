---
description: "Create and flash Open WSA Next custom ROMs with the openwsa-rom-v1 package format: manifest, boot and kernel properties, packaging tools, and porting."
---

# Custom ROM guide

**Open WSA Next can run Android systems you build yourself.** Its built-in bootloader, Recovery, and `fastbootd` understand a small, documented flashing contract: the `openwsa-rom-v1` package format, standard Android boot images, and raw or sparse partition images.

This guide covers what you can flash, the manifest format, the packaging tools, the flashing steps, and what a ported Android system must provide.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

Prefer a diagram? The package-validation flowchart is in [Package manifest](#package-manifest-openwsa-rom-v1), and the end-to-end flashing and rollback flow is drawn in Markdown in [Flashing and recovery](FLASHING_AND_RECOVERY.md).

> [!TIP]
> **First time flashing?** Read [Flashing and recovery](FLASHING_AND_RECOVERY.md) for the boot menu, lock state, and safety checklist. This page focuses on building and packaging the custom system itself.

**In this guide**

1. [What you can flash](#what-you-can-flash)
2. [Requirements for a bootable custom ROM](#requirements-for-a-bootable-custom-rom)
3. [Package manifest: `openwsa-rom-v1`](#package-manifest-openwsa-rom-v1)
4. [Packaging with `tools/New-OpenWsaRomZip.ps1`](#packaging-with-toolsnew-openwsaromzipps1)
5. [OTA and helper CLI](#ota-and-helper-cli)
6. [Flashing your custom ROM](#flashing-your-custom-rom)
7. [Porting checklist](#porting-checklist)
8. [HTML and CSS in this guide](#html-and-css-in-this-guide)
9. [Troubleshooting](#troubleshooting)

---

## What you can flash

| Format | Examples | Notes |
| :--- | :--- | :--- |
| **`openwsa-rom-v1` `.zip`** | `MyCustomROM.zip` | `manifest.json` at the archive root plus the partition files it lists. Hash-checked as a whole. |
| **`.vhdx` partition images** | `system.vhdx`, `vendor.vhdx`, `system_ext.vhdx`, `product.vhdx`, `boot.vhdx` | Written directly. |
| **Raw or sparse `.img` images** | `system.img`, `product.img` | Raw ext4/EROFS or Android sparse (`0xED26FF3A`). Recovery converts them to dynamic-expanding MS-VHDX automatically. |
| **`boot.img`** | A kernel + ramdisk built for the Open WSA Next VM | Must be Android Boot Image v3 or v4 (`ANDROID!` magic), kernel ≤ 64 MiB, ramdisk ≤ 32 MiB. |

**Which format should a ROM builder use?**

| Your goal | Use |
| :--- | :--- |
| Publish a complete, reproducible custom system | **`openwsa-rom-v1` `.zip`** — hashes every partition and works with one click |
| Test a single new partition | Raw `.img` or `.vhdx` through `fastbootd` or Recovery |
| Test a new kernel or patched ramdisk | `boot.img` through `fastboot flash boot` |
| Convert an existing install between GMS and no-GMS | The official Recovery add-ons (`Addon-MinimalGMS` / `Addon-RemoveGMS`) |

---

## Requirements for a bootable custom ROM

The guest runs on **Open WSA Next virtual hardware**. A ported Android system must:

- Target **`x86_64`**.
- Provide a kernel built with the Open WSA Next guest requirements:
  - Hyper-V storage, networking, vsock, and console
  - `virtio-gpu`, `virtio-net`, `virtio-vsock`, `virtio-input`
  - 9p or VirtioFS support
  - binderfs, SELinux, ext4/EROFS, and the Android 15 requirements
  - Start from the supplied [`kernel/openwsa_x86_64.fragment`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/kernel/openwsa_x86_64.fragment).
- Ship an Android Boot Image **v3/v4** (kernel ≤ 64 MiB, ramdisk ≤ 32 MiB).
- Preserve the fixed disk contract: `system`, `vendor`, `system_ext`, `product`, `userdata`, `metadata`, `boot`, `misc`.
- Keep a compatible **vendor** partition unless your port also provides Open WSA Next-compatible hardware HALs and framework bridges.
- Satisfy the Open WSA Next integration points for desktop windowing, display composition, input, audio, and the host bridge.

> [!IMPORTANT]
> The Open WSA Next integration is more than "Android that boots". Desktop windows, live resize, the shared folder, notifications, input, and audio depend on custom components in `vendor`, `system_ext`, and `system`. A generic GSI will boot only as far as those interfaces allow. See [Architecture § Guest components](ARCHITECTURE.md#guest-components) for the full list.

**The contract, in three layers:**

| Layer | What the host expects | Where it is defined |
| :--- | :--- | :--- |
| **Disks** | Eight VHDX files attached in the fixed LUN order: `system`, `vendor`, `system_ext`, `product`, `userdata`, `metadata`, `boot`, `misc` | `src/Service/VmConfigBuilder.cpp` |
| **Boot** | `ANDROID!` v3/v4 boot image in `boot.vhdx`, initrd from `Tools\openwsa-initrd.img` (fallback `Tools\initrd.img`), kernel cmdline starting from `androidboot.hardware=windows_x86_64 androidboot.veritymode=enforcing` | `src/Service/VirtualBootloader.cpp`, `src/Service/VmConfigBuilder.cpp` |
| **Runtime** | Freeform window manager, `hwcomposer.windows.so`, gfxstream/gralloc HALs, HvSocket input/audio, SystemUI bridge on `58532`, 9p/VirtioFS mount for `/sdcard/Windows`, SELinux policy in `sepolicy/` | `OpenWsaSystemUI/`, `guest/hals/`, `guest/framework/`, `sepolicy/` |

**The disk order contract** (excerpt from [`src/Service/VmConfigBuilder.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Service/VmConfigBuilder.cpp)):

```cpp
disks_.push_back({InternString(sysPath),    ext4Str, emptyStr, kWslCoreDiskFlagReadOnly | kWslCoreDiskFlagRootFs, 0});
disks_.push_back({InternString(venPath),    ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(sysExtPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(prodPath),   ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(params.userdataVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
disks_.push_back({InternString(params.metadataVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
if (!params.bootVhdxPath.empty()) {
    disks_.push_back({InternString(params.bootVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
}
if (!params.miscVhdxPath.empty()) {
    disks_.push_back({InternString(params.miscVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
}
```

A custom ROM package therefore lists its changes by **partition name** (`boot`, `system`, `product`, `system_ext`, `vendor`), and Recovery maps each name to the matching VHDX in the install folder.

---

## Package manifest: `openwsa-rom-v1`

A package is a `.zip` archive with `manifest.json` at its root and the partition files it references.

| Field | Type | Description |
| :--- | :--- | :--- |
| `schema` | string | Must be `"openwsa-rom-v1"` |
| `name` | string | Human-readable ROM name |
| `version` | string | ROM version string |
| `android_api` | integer | Android API level (for example `35`) |
| `created_utc` | string | ISO-8601 UTC creation timestamp |
| `wipe_data` | boolean | If `true`, flashing wipes userdata |
| `partitions` | object | Map of partition name to `{ file, size, sha256 }` |

**Supported partition keys:** `boot`, `system`, `product`, `system_ext`, `vendor`.

```json
{
  "schema": "openwsa-rom-v1",
  "name": "My Custom ROM",
  "version": "1.0.0",
  "android_api": 35,
  "created_utc": "2027-01-01T00:00:00.0000000Z",
  "wipe_data": false,
  "partitions": {
    "system": {
      "file": "system.img",
      "size": 2147483648,
      "sha256": "<64-character uppercase SHA-256>"
    },
    "product": {
      "file": "product.vhdx",
      "size": 536870912,
      "sha256": "<64-character uppercase SHA-256>"
    },
    "boot": {
      "file": "boot.img",
      "size": 67108864,
      "sha256": "<64-character uppercase SHA-256>"
    }
  }
}
```

> [!NOTE]
> `size` is the exact byte size of the file and `sha256` is the uppercase hex digest. Recovery rejects the package if either does not match — before taking a rollback snapshot or writing anything.

**How Recovery validates a package, step by step:**

```mermaid
flowchart TD
    A["ROM .zip selected"] --> B["Open archive, read manifest.json"]
    B --> C{"schema == openwsa-rom-v1?"}
    C -->|No| R["Reject: invalid manifest"]
    C -->|Yes| D["For each partition key"]
    D --> E{"Supported key? boot/system/product/system_ext/vendor"}
    E -->|No| R
    E -->|Yes| F{"File exists in archive and byte size matches?"}
    F -->|No| R
    F -->|Yes| G{"SHA-256 matches?"}
    G -->|No| R
    G -->|Yes| H["All listed files valid"]
    H --> I["Snapshot affected partitions to rollback/latest"]
    I --> J["Convert raw/sparse images to dynamic VHDX if needed"]
    J --> K["Write partitions"]
    K --> L{"wipe_data == true?"}
    L -->|Yes| M["Reset userdata and metadata"]
    L -->|No| N["Keep user data"]
    M --> O["Reboot"]
    N --> O
    R --> P["Nothing written"]
```

*`R` is the only failure exit; every failure before the snapshot leaves the system untouched.*

**Example: a minimal valid manifest with one partition**

```json
{
  "schema": "openwsa-rom-v1",
  "name": "OpenWSA Custom ROM",
  "version": "1.0.0",
  "android_api": 35,
  "created_utc": "2027-01-01T12:00:00.0000000Z",
  "wipe_data": false,
  "partitions": {
    "boot": {
      "file": "boot.img",
      "size": 33554432,
      "sha256": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
    }
  }
}
```

The placeholder hash above is intentionally not a real digest — `New-OpenWsaRomZip.ps1` computes the real one for you.

---

## Packaging with `tools/New-OpenWsaRomZip.ps1`

The repository includes a PowerShell packager that stages the partition files, computes sizes and hashes, writes `manifest.json`, and creates the archive with Windows `tar.exe`.

```powershell
.\tools\New-OpenWsaRomZip.ps1 `
  -OutZip .\MyCustomROM.zip `
  -Name "My Custom ROM" `
  -Version "1.0.0" `
  -AndroidApi 35 `
  -System .\system.img `
  -Product .\product.vhdx `
  -Boot .\boot.img
```

| Parameter | Required | Description |
| :--- | :---: | :--- |
| `-OutZip` | Yes | Output zip path |
| `-Name` | No | Manifest display name (default `OpenWSA Custom ROM`) |
| `-Version` | No | Manifest version string (default `1.0.0`) |
| `-AndroidApi` | No | Android API level (default `35`) |
| `-WipeData` | No | Sets `wipe_data: true` |
| `-Boot`, `-System`, `-Product`, `-SystemExt`, `-Vendor` | At least one | Partition image paths |

The script prints the SHA-256 of the resulting archive so you can record it in release notes.

**What the script does with each partition** (excerpt from [`tools/New-OpenWsaRomZip.ps1`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/tools/New-OpenWsaRomZip.ps1)):

```powershell
$map = [ordered]@{}
if ($Boot)      { $map['boot']       = (Resolve-Path $Boot).Path }
if ($System)    { $map['system']     = (Resolve-Path $System).Path }
if ($Product)   { $map['product']    = (Resolve-Path $Product).Path }
if ($SystemExt) { $map['system_ext'] = (Resolve-Path $SystemExt).Path }
if ($Vendor)    { $map['vendor']     = (Resolve-Path $Vendor).Path }

if ($map.Count -eq 0) {
    throw "Please specify at least one partition (-Boot, -System, -Product, -SystemExt, -Vendor)."
}

$partsObj = [ordered]@{}
foreach ($kv in $map.GetEnumerator()) {
    $part = $kv.Key
    $src  = $kv.Value
    $ext  = [System.IO.Path]::GetExtension($src).ToLowerInvariant()
    if ([string]::IsNullOrEmpty($ext)) { $ext = ".img" }
    $dstName = "$part$ext"
    $dstPath = Join-Path $stage $dstName
    Copy-Item -LiteralPath $src -Destination $dstPath -Force
    $sha = (Get-FileHash -LiteralPath $dstPath -Algorithm SHA256).Hash.ToUpperInvariant()
    $len = (Get-Item -LiteralPath $dstPath).Length
    $partsObj[$part] = [ordered]@{
        file   = $dstName
        size   = $len
        sha256 = $sha
    }
}

$manifest = [ordered]@{
    schema      = "openwsa-rom-v1"
    name        = $Name
    version     = $Version
    android_api = $AndroidApi
    created_utc = [DateTime]::UtcNow.ToString("o")
    wipe_data   = [bool]$WipeData
    partitions  = $partsObj
}
```

*The script then writes `manifest.json` into the staging folder, calls `tar.exe` to create a ZIP archive of the staging folder contents, and prints the archive's SHA-256.*

> [!TIP]
> Keep the staging files inside the archive **flat** (at the archive root), exactly as the script does: `manifest.json` and `system.img` must be at the top level, not inside a subfolder, because Recovery looks for `manifest.json` at the archive root.

---

## OTA and helper CLI

`openwsa_ota.py` provides lower-level operations for ROM and boot-image work:

| Command | Purpose |
| :--- | :--- |
| `pack` | Pack partition files into an OTA bundle with a manifest |
| `apply` | Verify, stage, switch atomically, and boot-verify with automatic rollback |
| `rollback` | Restore the last rollback transaction |
| `status` | Show OTA state and active partition hashes |
| `make-dynamic-vhdx` | Convert a raw/ext4/EROFS/VHDX image to dynamic VHDX via WSL2 `qemu-img` |
| `make-boot-img` | Build an Android Boot Image v3 from a kernel and ramdisk |
| `inspect-boot-img` | Inspect and validate a boot image header and layout |
| `make-misc-bcb` | Create a `misc.vhdx` with a clean AOSP Bootloader Control Block |

The script is [`tools/ota/openwsa_ota.py`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/tools/ota/openwsa_ota.py). Its argument parser is the authoritative usage reference:

```powershell
python .\tools\ota\openwsa_ota.py --help
python .\tools\ota\openwsa_ota.py pack --help
python .\tools\ota\openwsa_ota.py make-boot-img --help
python .\tools\ota\openwsa_ota.py inspect-boot-img .\boot.img
```

> [!NOTE]
> Adjust the default `WSA_DIR` and build paths at the top of the script for your environment before use. The script is a Python CLI that operates on the files directly; it is separate from the in-guest Recovery UI, which uses the native C++ flasher in `src/Common/RomFlasher.cpp`.

**When to use the CLI vs Recovery:**

| Task | Recovery / fastbootd | `openwsa_ota.py` |
| :--- | :---: | :---: |
| Flash a package on the machine running Open WSA Next | **Yes** | Possible with `apply` |
| Build a boot image from a kernel + ramdisk | — | **`make-boot-img`** |
| Inspect a boot image header before flashing | — | **`inspect-boot-img`** |
| Create or repair `misc.vhdx` | Restore stock tools | **`make-misc-bcb`** |
| Convert a raw image to dynamic VHDX | Automatic during flash | **`make-dynamic-vhdx`** (WSL2 `qemu-img`) |
| Roll back interactively on screen | **Yes** | **`rollback`** CLI |

---

## Flashing your custom ROM

1. **Unlock the bootloader.** Flashing requires the unlocked state; unlocking wipes user data the first time.
2. **Reboot into Recovery.** From a running Android:

   ```powershell
   adb -s 127.0.0.1:58526 reboot recovery
   ```

   Or launch the mode directly:

   ```powershell
   .\OpenWsaRecovery.exe --mode recovery
   ```

3. **Choose the update source.** In the Recovery GUI, select **Apply update from local file (.zip / .vhdx / .img)** and pick your package. Or sideload it over ADB:

   ```powershell
   adb -s 127.0.0.1:58526 sideload .\MyCustomROM.zip
   ```

4. **Let Recovery verify and write.** It checks every SHA-256 hash and size in `manifest.json`, snapshots the affected partitions to `C:\ProgramData\OpenWsaService\rollback\latest\`, converts raw or sparse images to dynamic VHDX, and writes `boot`, `system`, `vendor`, `system_ext`, and `product`.
5. **Reboot and watch the first boot.** If the ROM does not boot, re-enter Recovery and choose **Rollback last update**, or **Restore stock boot.vhdx** if only the boot image is at fault.

> [!WARNING]
> **Keep `userdata.vhdx` unless you mean to erase it.** `wipe_data: true` in the manifest wipes Android user data. When porting between Android versions, a clean data wipe is usually required for the first boot — back up anything important first.

**Verify what you flashed after boot:**

```powershell
# Bootloader and partition state (while in bootloader/fastbootd)
fastboot -s tcp:127.0.0.1:5554 getvar all

# Package contents (from Windows)
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [IO.Compression.ZipFile]::OpenRead("D:\Roms\MyCustomROM.zip")
$zip.Entries | Select-Object FullName, Length
$zip.Dispose()
```

---

## Porting checklist

Use this list when bringing a new Android system to the Open WSA Next virtual-hardware contract:

- [ ] Android version and API level match the framework/shim expectations (the v2.3.0 baseline is Android 15 QPR2, API 35).
- [ ] Kernel includes the Open WSA Next VM requirements and boots with the supplied initrd (`Tools\openwsa-initrd.img`, falling back to `Tools\initrd.img`).
- [ ] System image is `x86_64` and mounts with the existing `vendor` / `system_ext` / `product` layout.
- [ ] Desktop windowing, display composer, input, audio, and bridge components are present.
- [ ] SELinux policy and vendor API compatibility mappings are adapted (`sepolicy/`).
- [ ] The manifest's hashes and sizes validate on a test flash.
- [ ] `Rollback last update` restores a bootable previous system.
- [ ] `fastboot -s tcp:127.0.0.1:5554 getvar all` reports expected partition sizes and lock state.

**Guest integration components to carry over (or reimplement):**

| Component | Source in this repository | Required for |
| :--- | :--- | :--- |
| Freeform shell and host bridge | `OpenWsaSystemUI/` | Desktop windows, locale/theme/volume sync |
| System-server launch parameters | `guest/framework/openwsa_system_server/` | Correct initial window bounds in Freeform |
| Notification bridge | `guest/framework/openwsa_notifications/` | Android notifications in Windows |
| Composer3 / HWC2 | `guest/hals/` | Display composition through `hwcomposer.windows.so` |
| Gralloc / mapper5 | `guest/hals/` | Zero-copy graphics buffers |
| Audio, camera, input, GNSS, health HALs | `guest/hals/` | Device functionality |
| GSK service and NDK bridge | `guest/hals/` | Layer presentation via gfxstream |
| Init and ramdisk helpers | `guest/init/`, `guest/tools/` | Mounts, block symlinks, bridge relay |
| SELinux policy | `sepolicy/` | Enforcing policy with Open WSA Next types and rules |

**Kernel fragment highlights to keep** (from [`kernel/openwsa_x86_64.fragment`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/kernel/openwsa_x86_64.fragment)):

```text
CONFIG_LOCALVERSION="-openwsa"
CONFIG_LOCALVERSION_AUTO=n
CONFIG_HYPERVISOR_GUEST=y
CONFIG_PARAVIRT=y
CONFIG_HYPERV=y
CONFIG_HYPERV_TIMER=y
CONFIG_HYPERV_STORAGE=y
CONFIG_HYPERV_NET=y
CONFIG_HYPERV_VSOCKETS=y
CONFIG_HYPERV_BALLOON=y
CONFIG_HYPERV_KEYBOARD=y
CONFIG_PCI=y
```

> [!NOTE]
> The fragment also enables virtio devices (GPU, net, vsock, console, input), 9p/VirtioFS, binderfs, SELinux, ext4/EROFS, BPF, and namespaces. Do not build a custom kernel from `defconfig` alone — merge the fragment into the Android 15 common kernel configuration.

---

## HTML and CSS in this guide

A porting checklist reads better as a scannable HTML card on GitHub. This two-column card is pure HTML — no CSS required:

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Before packaging</h3>
      <p>✔ Android 15 / API 35 x86_64 system image<br/>
         ✔ Kernel merged with <code>openwsa_x86_64.fragment</code><br/>
         ✔ Boot Image v3/v4, kernel ≤ 64 MiB, ramdisk ≤ 32 MiB<br/>
         ✔ Vendor HALs and framework bridges present</p>
    </td>
    <td width="50%" valign="top">
      <h3>Before flashing</h3>
      <p>✔ Bootloader unlocked and user data backed up<br/>
         ✔ <code>manifest.json</code> at archive root with matching sizes and SHA-256<br/>
         ✔ <code>Boot-Tools</code> package kept nearby<br/>
         ✔ Rollback path tested on a previous flash</p>
    </td>
  </tr>
</table>

**The HTML source of that card:**

```html
<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Before packaging</h3>
      <p>✔ Android 15 / API 35 x86_64 system image<br/>
         ✔ Kernel merged with <code>openwsa_x86_64.fragment</code><br/>
         ✔ Boot Image v3/v4, kernel ≤ 64 MiB, ramdisk ≤ 32 MiB<br/>
         ✔ Vendor HALs and framework bridges present</p>
    </td>
    <td width="50%" valign="top">
      <h3>Before flashing</h3>
      <p>✔ Bootloader unlocked and user data backed up<br/>
         ✔ <code>manifest.json</code> at archive root with matching sizes and SHA-256<br/>
         ✔ <code>Boot-Tools</code> package kept nearby<br/>
         ✔ Rollback path tested on a previous flash</p>
    </td>
  </tr>
</table>
```

**Optional CSS for a checklist grid in your own renderer** (GitHub strips `<style>` and inline `style`, so this is shown as a fenced example, and the docs website uses only its Jekyll theme):

```css
.ow-port-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin: 22px 0;
}

.ow-port-card {
  padding: 18px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--grad-card-soft);
}

.ow-port-card h3 {
  margin: 0 0 10px;
  color: var(--accent-bright);
  font-size: 0.86rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.ow-port-card ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}

.ow-port-card li {
  display: grid;
  grid-template-columns: 20px 1fr;
  gap: 8px;
  color: var(--muted);
  font-size: 0.88rem;
  line-height: 1.55;
}

.ow-port-card li::before {
  content: "✓";
  color: var(--good);
  font-weight: 700;
}
```

> [!NOTE]
> **GitHub renders:** the two-column table, headings, `<br>` line breaks, bold text, and inline code. **GitHub strips:** the `.ow-port-card` classes and all styling; the character-based check marks are used instead of CSS bullets so the list still reads correctly on GitHub.

---

## Troubleshooting

| Symptom | Likely cause | Fix |
| :--- | :--- | :--- |
| `manifest.json not found` | Files zipped inside a subfolder | Repackage with `New-OpenWsaRomZip.ps1`; `manifest.json` must be at the archive root |
| `SHA-256 mismatch` for one partition | File was modified after the manifest was written | Repackage; never edit `manifest.json` by hand |
| `Unsupported partition` | A key other than `boot`, `system`, `product`, `system_ext`, `vendor` | Move the data into one of the supported partitions |
| `Boot image rejected` | Not v3/v4, or kernel > 64 MiB / ramdisk > 32 MiB | Rebuild the boot image; inspect with `openwsa_ota.py inspect-boot-img` |
| ROM boots to bootloader or Recovery | Kernel missing Hyper-V/virtio/9p/binderfs/SELinux options, or system/vendor mismatch | Start from `kernel/openwsa_x86_64.fragment`; check the boot failure in `bootloader_state.json` |
| Desktop windows do not open | Missing `OpenWsaSystemUI` or `openwsa-system_server.jar` in the ported system | Include the guest components listed in the porting checklist |
| `/sdcard/Windows` missing | `openwsa_mount_shared` or VirtioFS support missing | Include `guest/tools/openwsa_mount_shared` and 9p/VirtioFS kernel options |
| Flash succeeds but apps crash on first boot | Data from a different Android version | Set `"wipe_data": true` and repackage, or factory reset through Recovery |
| Rollback does not restore boot | Only `userdata` was backed up outside Recovery | Use **Rollback last update** in Recovery; the rollback store is the authoritative snapshot |

**If the device will not boot at all:**

1. Launch Recovery directly: `.\OpenWsaRecovery.exe --mode recovery`.
2. Choose **Rollback last update**.
3. If the problem started with a boot image, choose **Restore stock boot.vhdx** or flash `stock_boot.img` from `Boot-Tools`:
   ```powershell
   fastboot -s tcp:127.0.0.1:5554 flash boot .\stock_boot.img
   ```
4. If the rollback store is unusable, reinstall the original v2.3.0 archive's boot image, then re-flash a known-good ROM package.

---

## Related guides

- [Flashing and recovery](FLASHING_AND_RECOVERY.md) — tools, lock state, boot menu, and rollback
- [Architecture](ARCHITECTURE.md) — the full guest component list and boot image contract
- [Building from source](BUILDING.md) — building the host, guest components, and kernel
- [Glossary](GLOSSARY.md) — `openwsa-rom-v1`, VHDX, sparse image, BCB, and more
- [Documentation components](DOCS_COMPONENTS.md) — the HTML and CSS kit used on this page
- [PTPDA](PTPDA.md) — the documentation architecture every project Markdown file follows
