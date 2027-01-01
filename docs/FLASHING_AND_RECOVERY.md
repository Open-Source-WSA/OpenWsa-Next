# Flashing and recovery

**OpenWsa Next ships with its own bootloader, recovery environment, and `fastbootd`.** You can use them to flash a boot image, install a Recovery add-on, write individual partitions, or replace the whole system with a custom ROM — without any external flashing tools, and with automatic rollback snapshots before anything is written.

<img src="assets/recovery-flow.svg" alt="Six-step flashing flow: choose a package, verify SHA-256, snapshot rollback, prepare images, write partitions, reboot and verify, with a rollback loop on failure" width="100%" />

*The full flashing path, including the rollback loop. Prefer the details? Keep reading.*

> [!WARNING]
> **Flashing changes the Android system on your PC.** Read this guide fully before your first flash, keep a copy of the `Boot-Tools` package handy, and never interrupt the VM while partitions are being written.

---

## The tools, in one sentence each

| Tool | What it is | How you reach it |
| :--- | :--- | :--- |
| **Virtual bootloader** | A Pixel-style boot menu with a Start / Bootloader / Recovery / Power off choice, a locked/unlocked state, and Bootloader Control Block (BCB) handling. | Hold **Shift** during the cold-boot splash, or `OpenWsaRecovery.exe --mode bootloader` |
| **Recovery** | An AOSP-style recovery environment that applies updates from local files or ADB sideload, runs rollbacks, and restores the stock boot image. | Boot menu → Recovery, or `OpenWsaRecovery.exe --mode recovery` |
| **`fastbootd`** | Standard fastboot protocol over TCP on port `5554`, for writing partition images. | Boot menu → Bootloader, or `OpenWsaRecovery.exe --mode fastbootd` |
| **Rollback store** | Automatic snapshots of the affected partitions, taken before every flash. | `C:\ProgramData\OpenWsaService\rollback\latest\` |

**Supported flashable inputs:**

- **`openwsa-rom-v1` `.zip` packages** containing `manifest.json` plus partition files — see the [Custom ROM guide](CUSTOM_ROM_GUIDE.md).
- **`.vhdx` partition images** such as `system.vhdx`, `vendor.vhdx`, `system_ext.vhdx`, `product.vhdx`, and `boot.vhdx`.
- **Raw `.img` and Android sparse `.img`** — converted to dynamic-expanding VHDX automatically.
- **`boot.img` in Android Boot Image v3/v4 format** (magic `ANDROID!`, kernel ≤ 64 MiB, ramdisk ≤ 32 MiB).
- **Recovery add-ons** such as `Addon-MinimalGMS` and `Addon-RemoveGMS`.

## Entering bootloader, recovery, or fastbootd

### Boot menu

Hold **Shift** (or press a key) during the cold-boot splash screen to open the four-option menu:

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

> [!TIP]
> The "never re-lock with Magisk" rule is easier to follow if you keep both images in one folder. If you are unsure which image is currently installed, flash `stock_boot.img` before changing the lock state.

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

## Flash individual partitions

Use `fastbootd` or the Recovery GUI to write single partition images:

```powershell
fastboot -s tcp:127.0.0.1:5554 getvar all
fastboot -s tcp:127.0.0.1:5554 flash system .\system.img
fastboot -s tcp:127.0.0.1:5554 flash boot .\boot.img
fastboot -s tcp:127.0.0.1:5554 reboot
```

Allowed partition names are **`boot`**, **`system`**, **`vendor`**, **`system_ext`**, and **`product`** (plus supported add-on targets). `_a` / `_b` suffixes are normalized by the flasher, so `system_a` is treated as `system`.

## Recommended custom ROM workflow

For a complete system replacement, prefer an `openwsa-rom-v1` package over flashing partitions one by one — the package carries hashes for every file, so it is verified as a whole.

1. Build and validate the package as described in the [Custom ROM guide](CUSTOM_ROM_GUIDE.md).
2. Boot into **Recovery** or **fastbootd** with an unlocked bootloader.
3. Choose **Flash ROM package (.zip)** or **Apply update**, and select the archive.
4. Keep data unless the package explicitly sets `wipe_data: true` or you want a clean install.
5. Reboot and wait for the first boot to finish.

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

> [!NOTE]
> Do not edit files inside the rollback directory by hand — Recovery owns it, and manual changes can make a rollback unbootable.

## Safety checklist

Before you press flash:

- [ ] The bootloader is **unlocked** (unlocking wipes user data, so do it before you set up apps).
- [ ] You verified the archive's SHA-256 against `SHA256SUMS.txt`.
- [ ] You have a backup of anything important (copy `LocalCache\userdata.vhdx` while OpenWsa Next is stopped, or use app-level backup).
- [ ] You are not going to re-lock the bootloader while any custom or Magisk-patched boot image is installed.
- [ ] Your boot image matches the OpenWsa kernel contract — arbitrary boot images may not boot without the required kernel options (see the [Custom ROM guide](CUSTOM_ROM_GUIDE.md#requirements-for-a-bootable-custom-rom)).

During a flash:

- Do not close the VM, stop the service, or interrupt power.
- Do not run two flashes at the same time.
- Do not unplug or eject the drive that holds the extracted folder.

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

## Related guides

- [Custom ROM guide](CUSTOM_ROM_GUIDE.md) — package format, tooling, and porting requirements
- [Installation](INSTALLATION.md) — clean install, updates, and uninstall
- [Architecture § Boot sequence](ARCHITECTURE.md#boot-sequence) — what the bootloader does before Android starts
- [FAQ](FAQ.md) — Magisk, root, and general troubleshooting
