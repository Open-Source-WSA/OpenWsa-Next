---
description: "Open WSA Next flashing and recovery: built-in bootloader, AOSP Recovery, fastbootd, boot images, Recovery add-ons, rollback snapshots, and safety checks."
---

# Flashing and recovery

**Open WSA Next ships with its own bootloader, recovery environment, and `fastbootd`.** You can use them to flash a boot image, install a Recovery add-on, write individual partitions, or replace the whole system with a custom ROM — without any external flashing tools, and with automatic rollback snapshots before anything is written.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

*The full flashing path, including the rollback loop, is drawn in Markdown: see the [add-on install flow](#install-recovery-add-ons) and the [rollback state diagram](#rollback-and-restore) below.*

> [!WARNING]
> **Flashing changes the Android system on your PC.** Read this guide fully before your first flash, keep a copy of the `Boot-Tools` package handy, and never interrupt the VM while partitions are being written.

**In this guide**

| Section | What you will find |
| :--- | :--- |
| [The tools, in one sentence each](#the-tools-in-one-sentence-each) | Bootloader, Recovery, `fastbootd`, rollback store |
| [Entering bootloader, recovery, or fastbootd](#entering-bootloader-recovery-or-fastbootd) | Boot menu, command line, ADB |
| [Bootloader lock state](#bootloader-lock-state) | Locked vs unlocked, what unlocking wipes, how to check |
| [Flash a boot image](#flash-a-boot-image) | Stock, Magisk, custom kernel |
| [Install Recovery add-ons](#install-recovery-add-ons) | MinimalGMS and RemoveGMS through Recovery or sideload |
| [Flash individual partitions](#flash-individual-partitions) | `fastbootd` commands and allowed partition names |
| [Recommended custom ROM workflow](#recommended-custom-rom-workflow) | The verified whole-package path |
| [Rollback and restore](#rollback-and-restore) | What the snapshot stores and how to use it |
| [Safety checklist](#safety-checklist) | Before and during a flash |
| [HTML and CSS in this guide](#html-and-css-in-this-guide) | The warning card as reusable HTML/CSS |
| [Troubleshooting](#troubleshooting) | When fastboot, sideload, or verification fails |

---

## The tools, in one sentence each

| Tool | What it is | How you reach it |
| :--- | :--- | :--- |
| **Virtual bootloader** | A Pixel-style boot menu with a Start / Bootloader / Recovery / Power off choice, a locked/unlocked state, and Bootloader Control Block (BCB) handling. | Hold <kbd>Shift</kbd> during the cold-boot splash, or `OpenWsaRecovery.exe --mode bootloader` |
| **Recovery** | An AOSP-style recovery environment that applies updates from local files or ADB sideload, runs rollbacks, and restores the stock boot image. | Boot menu → Recovery, or `OpenWsaRecovery.exe --mode recovery` |
| **`fastbootd`** | Standard fastboot protocol over TCP on port `5554`, for writing partition images. | Boot menu → Bootloader, or `OpenWsaRecovery.exe --mode fastbootd` |
| **Rollback store** | Automatic snapshots of the affected partitions, taken before every flash. | `C:\ProgramData\OpenWsaService\rollback\latest\` |

**Supported flashable inputs:**

- **`openwsa-rom-v1` `.zip` packages** containing `manifest.json` plus partition files — see the [Custom ROM guide](CUSTOM_ROM_GUIDE.md).
- **`.vhdx` partition images** such as `system.vhdx`, `vendor.vhdx`, `system_ext.vhdx`, `product.vhdx`, and `boot.vhdx`.
- **Raw `.img` and Android sparse `.img`** — converted to dynamic-expanding VHDX automatically.
- **`boot.img` in Android Boot Image v3/v4 format** (magic `ANDROID!`, kernel ≤ 64 MiB, ramdisk ≤ 32 MiB).
- **Recovery add-ons** such as `Addon-MinimalGMS` and `Addon-RemoveGMS`.

**What happens under the hood when a package is flashed** (from [`src/Common/RomFlasher.h`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Common/RomFlasher.h)):

```cpp
// Returns canonical partition name ("boot", "system", "product", "system_ext", "vendor") or empty if unsupported.
std::wstring NormalizePartitionName(const std::wstring& name);

// Flashes a single partition ("boot", "system", "product", "system_ext", "vendor") from
// a .vhdx, raw .img, Android sparse .img, or ANDROID! boot.img, creating a rollback backup first.
bool FlashSinglePartition(
    const std::wstring& wsaDir,
    const std::wstring& partitionName,
    const std::wstring& srcFilePath,
    BootloaderState& ioState,
    bool createBackup = true,
    const FlashLogCallback& logCb = nullptr,
    const FlashProgressCallback& progressCb = nullptr,
    std::wstring* errorOut = nullptr);

// Extracts and validates an OpenWSA ROM .zip package (with or without manifest.json),
// backs up all affected partitions for 1-click rollback, and atomically flashes every partition.
RomZipFlashResult FlashRomZipPackage(
    const std::wstring& wsaDir,
    const std::wstring& zipPath,
    BootloaderState& ioState,
    const FlashLogCallback& logCb = nullptr,
    const FlashProgressCallback& progressCb = nullptr,
    std::wstring* errorOut = nullptr);
```

*The comment keeps the historical "OpenWSA" spelling; the product is **Open WSA Next**.*

---

## Entering bootloader, recovery, or fastbootd

### Boot menu

Hold **<kbd>Shift</kbd>** (or press a key) during the cold-boot splash screen to open the four-option menu:

| Option | What it does |
| :--- | :--- |
| **Start** | Boot Android normally |
| **Bootloader** | Stay in the bootloader, with `fastbootd` available on TCP `5554` |
| **Recovery** | Start the AOSP recovery environment |
| **Power off** | Shut the virtual machine down |

### Command line

```powershell
.\OpenWsaRecovery.exe --mode bootloader
.\OpenWsaRecovery.exe --mode recovery
.\OpenWsaRecovery.exe --mode fastbootd
```

### ADB

If Android is already running and ADB is enabled:

```powershell
adb -s 127.0.0.1:58526 reboot bootloader
adb -s 127.0.0.1:58526 reboot recovery
adb -s 127.0.0.1:58526 reboot fastboot
```

> [!TIP]
> If the <kbd>Shift</kbd> timing is unreliable on a fast machine, launch the mode directly with `OpenWsaRecovery.exe --mode recovery` (or `bootloader` / `fastbootd`). The command-line path uses the same bootloader state and the same Recovery binary.

**Where the boot mode is stored:** the bootloader keeps its state in `C:\ProgramData\OpenWsaService\bootloader_state.json`, and one-shot boot commands travel through the Bootloader Control Block (BCB) in `misc.vhdx`. From [`src/Common/BootloaderState.h`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Common/BootloaderState.h):

```cpp
inline constexpr const wchar_t* kBootloaderDataDir = L"C:\\ProgramData\\OpenWsaService";
inline constexpr const wchar_t* kBootloaderStatePath = L"C:\\ProgramData\\OpenWsaService\\bootloader_state.json";
inline constexpr const wchar_t* kBootCacheDir = L"C:\\ProgramData\\OpenWsaService\\boot_cache";
inline constexpr const wchar_t* kTemplatesDir = L"C:\\ProgramData\\OpenWsaService\\templates";

struct BootloaderState {
    bool locked = true;
    bool oemUnlockAllowed = true;
    std::wstring stockBootSha256;
    std::wstring activeBootSha256;
    std::wstring activeKernelSha256;
    std::wstring activeKernelPath;
    std::wstring stockBootBackupPath;
    std::wstring lastGoodBootBackupPath;
    std::wstring nextBootMode;   // "", "normal", "recovery", "bootloader", "bl-error"
    std::wstring lastBootError;
    uint32_t consecutiveFailures = 0;
    bool hasMagiskRamdisk = false;
    uint32_t bootHeaderVersion = 0;
    uint32_t bootKernelSize = 0;
    uint32_t bootRamdiskSize = 0;
};
```

And the BCB structure that Recovery reads from and writes to `misc.vhdx`:

```cpp
struct MiscBcb {
    std::string command;   // e.g. "boot-recovery", "bootonce-bootloader", "boot-fastboot"
    std::string status;
    std::string recovery;  // e.g. "recovery\n--wipe_data\n"
    bool HasCommand() const noexcept { return !command.empty(); }
    bool IsWipeData() const noexcept {
        return command == "boot-recovery" && recovery.find("--wipe_data") != std::string::npos;
    }
    bool IsRecovery() const noexcept {
        return command == "boot-recovery" || command == "boot-recovery-ui";
    }
    bool IsBootloader() const noexcept {
        return command == "bootonce-bootloader" || command == "boot-fastboot" || command == "bootloader";
    }
};
```

> [!NOTE]
> `consecutiveFailures` and `lastGoodBootBackupPath` are how the bootloader notices that the last boot did not reach a healthy state. A failure loop can switch `nextBootMode` to `recovery` or `bl-error` instead of retrying forever — which is why Recovery is always reachable even after a bad flash.

---

## Bootloader lock state

The virtual bootloader must be **unlocked** before it will write partitions or boot images.

- **Unlocking performs a factory data reset**, matching Android device requirements. Back up anything important first.
- Check the state and unlock over fastboot:

```powershell
fastboot -s tcp:127.0.0.1:5554 getvar all
fastboot -s tcp:127.0.0.1:5554 flashing unlock
```

> [!WARNING]
> **Never re-lock the bootloader while a custom, rooted, or Magisk-patched boot image is installed.** Re-lock only after restoring a verified stock boot image and system. Re-locking with a modified boot image can leave the system unable to boot.

**What the lock state controls:**

| Action | Locked (default) | Unlocked |
| :--- | :---: | :---: |
| Normal boot of the installed system | Allowed | Allowed |
| Boot into Recovery and roll back | Allowed | Allowed |
| `flashing unlock` / `oem unlock` | Allowed (wipes data) | Already unlocked |
| Flash boot / system / vendor / product / system_ext | **Refused** | Allowed |
| Flash an `openwsa-rom-v1` package | **Refused** | Allowed |
| Re-lock (`flashing lock`) | Already locked | Allowed (restore stock boot first) |

When a flash is attempted while the bootloader is locked, the fastboot server returns the standard failure string from [`src/Recovery/RecoveryNetServer.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Recovery/RecoveryNetServer.cpp):

```cpp
FastbootSendPacket(s, "FAILFlashing is not allowed in Lock State");
```

and for an OEM unlock that is not permitted:

```cpp
if (cmd == "flashing unlock" || cmd == "oem unlock") {
    // ...
    FastbootSendPacket(s, "FAILOEM unlocking is not allowed");
```

**Typical output of `getvar all`** (fields include the bootloader lock state, partition type and sizes, and current slot; exact values depend on your disks):

```text
(bootloader) unlocked: yes
(bootloader) partition-type:boot: raw
(bootloader) partition-size:boot: ...
(bootloader) partition-type:system: ext4
(bootloader) partition-size:system: ...
(bootloader) finished. total time: 0.001s
```

---

## Flash a boot image

Use this to install a Magisk-patched image, restore the stock boot image, or test a custom kernel.

1. Enter **Bootloader** or **fastbootd** and confirm the bootloader is unlocked (`getvar all`).
2. Flash using the Recovery GUI option **Flash boot.img**, or from PowerShell:

```powershell
fastboot -s tcp:127.0.0.1:5554 flash boot .\magisk_v31.1_patched_boot.img
fastboot -s tcp:127.0.0.1:5554 reboot
```

3. Restore the stock boot image at any time:

```powershell
fastboot -s tcp:127.0.0.1:5554 flash boot .\stock_boot.img
```

Both `stock_boot.img` and `magisk_v31.1_patched_boot.img` are included in the `Boot-Tools` package, together with `boot.stock.vhdx` and `boot.magisk.vhdx` for one-click VHDX replacement.

**Before flashing a boot image, validate it:**

```powershell
python .\tools\ota\openwsa_ota.py inspect-boot-img .\magisk_v31.1_patched_boot.img
```

The bootloader inspects the image header and rejects anything that is not a v3/v4 `ANDROID!` boot image or that exceeds the kernel/ramdisk limits:

```cpp
// Parse ANDROID! v3/v4 boot.img either from a raw .img file or directly from boot.vhdx
bool InspectBootImageFile(const std::wstring& rawImgPath, BootImageInfo& outInfo, std::vector<uint8_t>* outKernel = nullptr);
bool InspectBootVhdx(const std::wstring& bootVhdxPath, BootImageInfo& outInfo, std::vector<uint8_t>* outKernel = nullptr);

// Flash a raw ANDROID! boot.img file into boot.vhdx (validates header first)
bool FlashBootImageToVhdx(const std::wstring& rawImgPath, const std::wstring& bootVhdxPath, BootImageInfo* outInfo = nullptr, std::wstring* errorOut = nullptr);
```

`BootImageInfo` records the header version, kernel and ramdisk sizes, cmdline, payload SHA-256, kernel SHA-256, whether the ramdisk is stock, and whether Magisk markers are present — which is how the bootloader knows whether re-locking is safe.

> [!TIP]
> The "never re-lock with Magisk" rule is easier to follow if you keep both images in one folder. If you are unsure which image is currently installed, flash `stock_boot.img` before changing the lock state.

---

## Install Recovery add-ons

Use the Recovery GUI or ADB sideload for add-ons such as `Addon-MinimalGMS` (adds Play Store and Play Services to a Stock install) and `Addon-RemoveGMS` (returns a GMS install to a clean no-GMS state).

1. Enter **Recovery** (boot menu, `--mode recovery`, or `adb reboot recovery`).
2. Choose **Apply update from local file (.zip / .vhdx / .img)** and select the archive.
3. Or sideload it over ADB:

```powershell
adb connect 127.0.0.1:58526
adb -s 127.0.0.1:58526 sideload .\OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip
```

4. Wait for the integrity check and the write to complete, then reboot.

The add-on decides which partitions it touches; your apps and data in `userdata` are kept unless the package manifest sets `wipe_data: true`.

**Which add-on do I need?**

| You have… | You want… | Flash |
| :--- | :--- | :--- |
| Stock (no GMS) | Play Store and Play Services | `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` |
| GMS | No Google services, keep apps | `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` |
| Any install | Reinstall the system from scratch | `openwsa-rom-v1` package or `Boot-Tools` + the original archive |

> [!NOTE]
> Add-ons are Recovery-flashable archives of about 529.2 MB each. They are not installers: running `Run-Install.cmd` from an add-on archive does nothing useful. Boot into Recovery first.

**Add-on install flow:**

```mermaid
flowchart TD
    A["Reboot into Recovery"] --> B{"Bootloader unlocked?"}
    B -->|No| C["Unlock with fastboot flashing unlock (wipes data)"]
    B -->|Yes| D["Select Apply update from local file"]
    C --> D
    D --> E["Choose Addon-MinimalGMS or Addon-RemoveGMS"]
    E --> F["Verify manifest and SHA-256 of listed files"]
    F -->|Fail| G["Nothing written; re-download the add-on"]
    F -->|Pass| H["Snapshot affected partitions to rollback/latest"]
    H --> I["Write the add-on partitions"]
    I --> J["Reboot; first boot optimizes apps"]
    J -->|Will not boot| K["Recovery → Rollback last update"]
```

*Text alternative: boot into Recovery - unlocking the bootloader first if needed - select the add-on archive, let the flasher verify the manifest and SHA-256 of the listed files, snapshot the affected partitions to `rollback/latest`, write only the add-on's partitions, and reboot. If the system will not boot, choose Rollback last update.*

---

## Flash individual partitions

Use `fastbootd` or the Recovery GUI to write single partition images:

```powershell
fastboot -s tcp:127.0.0.1:5554 getvar all
fastboot -s tcp:127.0.0.1:5554 flash system .\system.img
fastboot -s tcp:127.0.0.1:5554 flash boot .\boot.img
fastboot -s tcp:127.0.0.1:5554 reboot
```

Allowed partition names are **`boot`**, **`system`**, **`vendor`**, **`system_ext`**, and **`product`** (plus supported add-on targets). `_a` / `_b` suffixes are normalized by the flasher, so `system_a` is treated as `system`.

**How raw or sparse images become VHDX:** `ConvertImageToDynamicVhdx` in `src/Common/RomFlasher.cpp` writes a native MS-VHDX dynamic disk without WSL or administrator privileges. It recognizes the Android sparse magic (`0xED26FF3A`) and skips all-zero 2 MB blocks so the resulting VHDX stays compact:

```cpp
// Pure native C++ MS-VHDX Dynamic Expanding creator (zero WSL / zero Admin required).
// Supports BOTH raw ext4/erofs/raw .img files AND Android sparse .img files (0xED26FF3A),
// automatically skipping all-zero 2MB blocks so output VHDX stays compact & dynamic.
bool ConvertImageToDynamicVhdx(
    const std::wstring& srcImgPath,
    const std::wstring& dstVhdxPath,
    const FlashLogCallback& logCb = nullptr,
    const FlashProgressCallback& progressCb = nullptr,
    std::wstring* errorOut = nullptr);
```

> [!IMPORTANT]
> Flashing **`vendor`** or **`system_ext`** from an arbitrary source can remove Open WSA Next's hardware HALs and host bridges. Only use vendor images built for the Open WSA Next virtual hardware. See [Custom ROM guide § Requirements for a bootable custom ROM](CUSTOM_ROM_GUIDE.md#requirements-for-a-bootable-custom-rom).

---

## Recommended custom ROM workflow

For a complete system replacement, prefer an `openwsa-rom-v1` package over flashing partitions one by one — the package carries hashes for every file, so it is verified as a whole.

1. Build and validate the package as described in the [Custom ROM guide](CUSTOM_ROM_GUIDE.md).
2. Boot into **Recovery** or **fastbootd** with an unlocked bootloader.
3. Choose **Flash ROM package (.zip)** or **Apply update**, and select the archive.
4. Keep data unless the package explicitly sets `wipe_data: true` or you want a clean install.
5. Reboot and wait for the first boot to finish.

**Why whole-package flashing is safer than partition-by-partition:**

| Property | `openwsa-rom-v1` package | Individual `fastboot flash` calls |
| :--- | :--- | :--- |
| Hash verification before any write | Every listed partition, from `manifest.json` | Per image (if you check it yourself) |
| Rollback snapshot of all affected partitions | Automatic, as one transaction | Snapshot per flash; easy to mix versions |
| `wipe_data` intent recorded in the package | Yes | Manual |
| Partial-flash protection | A failed verification writes nothing | A failed second flash leaves a mixed system |

---

## Rollback and restore

Before flashing, the flasher snapshots the affected partitions into:

```text
C:\ProgramData\OpenWsaService\rollback\latest\
```

SHA-256 values in the package manifest are verified **before** the snapshot is used and **before** any partition is written. If a package fails verification, nothing is changed and nothing needs to be rolled back.

If an update fails to boot or an image turns out to be corrupt:

| Situation | What to do |
| :--- | :--- |
| **The new system does not boot** | Enter **Recovery** and choose **Rollback last update**. The snapshot in `rollback\latest\` is restored. |
| **Only the boot image changed** | Choose **Restore stock boot.vhdx**, or flash `stock_boot.img` from the Boot-Tools package. |
| **Hash mismatch during flashing** | Nothing was written. Check `SHA256SUMS.txt`, re-download the package, and try again. |
| **Flashed a wrong or incompatible image** | Roll back the last update, then restore stock boot if needed. |
| **Boot loop after rollback** | Restore stock boot from `Boot-Tools`, then boot Recovery and roll back again. |

> [!NOTE]
> Do not edit files inside the rollback directory by hand — Recovery owns it, and manual changes can make a rollback unbootable.

**The rollback paths in the flasher header:** [`src/Common/RomFlasher.h`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Common/RomFlasher.h) defines `kRollbackRootDir` as `C:\ProgramData\OpenWsaService\rollback` and `kRollbackLatestDir` as `C:\ProgramData\OpenWsaService\rollback\latest`. Both are fixed by the service; the rollback directory is not configurable from the GUI.

```mermaid
stateDiagram-v2
    [*] --> Verifying: Package selected
    Verifying --> Aborted: Hash or size mismatch (nothing written)
    Verifying --> Snapshotting: All listed files match manifest
    Snapshotting --> Writing: rollback/latest populated
    Writing --> Booting: Reboot
    Booting --> Ready: Boot completes
    Booting --> Recovery: Boot failure detected
    Recovery --> Restoring: Rollback last update
    Restoring --> Booting: Snapshot restored
    Recovery --> StockBoot: Restore stock boot.vhdx
    StockBoot --> Booting
    Aborted --> [*]
    Ready --> [*]
```

*Text alternative: a selected package moves from verifying to aborted on a hash or size mismatch, with nothing written; a verified package is snapshotted to `rollback/latest`, written, and rebooted. A completed boot ends ready. A boot failure returns to Recovery, where Rollback last update restores the snapshot or Restore stock boot.vhdx replaces the boot image, and the system boots again.*

---

## Safety checklist

Before you press flash:

- [ ] The bootloader is **unlocked** (unlocking wipes user data, so do it before you set up apps).
- [ ] You verified the archive's SHA-256 against `SHA256SUMS.txt`.
- [ ] You have a backup of anything important (copy `LocalCache\userdata.vhdx` while Open WSA Next is stopped, or use app-level backup).
- [ ] You are not going to re-lock the bootloader while any custom or Magisk-patched boot image is installed.
- [ ] Your boot image matches the Open WSA Next kernel contract — arbitrary boot images may not boot without the required kernel options (see the [Custom ROM guide](CUSTOM_ROM_GUIDE.md#requirements-for-a-bootable-custom-rom)).

During a flash:

- Do not close the VM, stop the service, or interrupt power.
- Do not run two flashes at the same time.
- Do not unplug or eject the drive that holds the extracted folder.

**Quick pre-flight commands (copy-paste):**

```powershell
# 1. Is fastbootd reachable, and is the bootloader unlocked?
fastboot -s tcp:127.0.0.1:5554 getvar all

# 2. Verify the archive you are about to flash
Get-FileHash .\OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "Addon-MinimalGMS"

# 3. Back up user data while the VM is stopped
$pkg = Get-AppxPackage OpenWsa.AndroidSubsystem
$cache = Join-Path $env:LOCALAPPDATA "Packages\$($pkg.PackageFamilyName)\LocalCache"
Copy-Item (Join-Path $cache "userdata.vhdx") "D:\Backups\userdata.vhdx" -Force
Copy-Item (Join-Path $cache "metadata.vhdx") "D:\Backups\metadata.vhdx" -Force
```

---

## HTML and CSS in this guide

The warning at the top of this page is a GitHub alert. Here is the same warning as a pure-HTML card that renders on GitHub without any stylesheet — a `<table>` with one cell, a heading, and a bold lead-in:

<table>
  <tr>
    <td>
      <h3>Flashing changes the Android system on your PC</h3>
      <p><strong>Read this guide fully before your first flash</strong>, keep a copy of the Boot-Tools package handy, and never interrupt the virtual machine while partitions are being written.</p>
      <p>Recovery snapshots the affected partitions before writing, and <strong>Rollback last update</strong> restores them if the new system does not boot.</p>
    </td>
  </tr>
</table>

**The HTML source of that card:**

```html
<table>
  <tr>
    <td>
      <h3>Flashing changes the Android system on your PC</h3>
      <p><strong>Read this guide fully before your first flash</strong>, keep a copy of the Boot-Tools package handy, and never interrupt the virtual machine while partitions are being written.</p>
      <p>Recovery snapshots the affected partitions before writing, and <strong>Rollback last update</strong> restores them if the new system does not boot.</p>
    </td>
  </tr>
</table>
```

**Optional CSS for a reusable warning callout** (fenced `css` example; GitHub strips `<style>` blocks and inline styles, and the docs website uses only its Jekyll theme):

```css
.ow-warning-card {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  margin: 20px 0;
  padding: 16px 18px;
  border: 1px solid var(--warn-border);
  border-radius: var(--radius-md);
  background: var(--warn-bg);
}

.ow-warning-card__icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: rgba(251, 191, 36, 0.16);
  color: var(--warn);
  font-weight: 700;
}

.ow-warning-card h3 {
  margin: 0 0 6px;
  color: var(--warn);
  font-size: 0.9rem;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.ow-warning-card p {
  margin: 0;
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.65;
}

.ow-warning-card p + p {
  margin-top: 8px;
}
```

> [!NOTE]
> **What GitHub renders:** the table card, heading, bold text, paragraphs, and links. **What GitHub strips:** the `.ow-warning-card` styling, icon tile, amber background, and rounded border. The full component library is in [DOCS_COMPONENTS.md](DOCS_COMPONENTS.md).

---

## Troubleshooting

| Symptom | What to try |
| :--- | :--- |
| **`fastboot` does not see the device** | Make sure you are in Bootloader or `fastbootd` mode and pass `-s tcp:127.0.0.1:5554` to every command. Run `getvar all` first. |
| **"Flashing is not allowed" / lock error** | The bootloader is locked. Unlock with `flashing unlock` — this wipes user data. |
| **ADB sideload never starts** | Confirm you are in Recovery, not normal Android. Run `adb devices`; if the device is missing, reconnect with `adb connect 127.0.0.1:58526`. |
| **The package is rejected** | The SHA-256 check failed or the manifest is invalid. Re-download the package, verify it against `SHA256SUMS.txt`, and check that the zip has `manifest.json` at its root. |
| **Boot image rejected** | Confirm the image uses Android Boot Image v3/v4 (`ANDROID!` magic), the kernel is ≤ 64 MiB, and the ramdisk is ≤ 32 MiB. Inspect it with `tools/ota/openwsa_ota.py inspect-boot-img`. |
| **System will not boot after flashing** | Recovery → **Rollback last update**, or **Restore stock boot.vhdx**. |
| **Entering the boot menu is unreliable** | Launch the mode directly: `.\OpenWsaRecovery.exe --mode recovery`. |
| **Rollback directory is missing** | The snapshot is created on the first flash. If it is missing, nothing has been flashed yet, or the service data folder was deleted. |
| **`adb sideload` stops at 47%** | On AOSP recovery, the progress bar often jumps to 47% and stays there until verification finishes. Wait for "Install completed" or an error message. |

**Collect logs before reporting a flashing problem:**

- Recovery/flash log shown on screen (take a screenshot)
- `C:\ProgramData\OpenWsaService\OpenWsaService.log`
- `%TEMP%\OpenWsaClient.log`
- Contents of `C:\ProgramData\OpenWsaService\rollback\` (file names and sizes only, not the images)
- Output of `fastboot -s tcp:127.0.0.1:5554 getvar all`

---

## Related guides

- [Custom ROM guide](CUSTOM_ROM_GUIDE.md) — package format, tooling, and porting requirements
- [Installation](INSTALLATION.md) — clean install, updates, and uninstall
- [Architecture § Boot sequence](ARCHITECTURE.md#boot-sequence) — what the bootloader does before Android starts
- [FAQ](FAQ.md) — Magisk, root, and general troubleshooting
- [Documentation components](DOCS_COMPONENTS.md) — the HTML and CSS kit used on this page
- [PTPDA](PTPDA.md) — the documentation architecture every project Markdown file follows
