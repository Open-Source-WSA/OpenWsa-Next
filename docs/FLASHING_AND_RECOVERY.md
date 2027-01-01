# Flashing and recovery

OpenWsa Next includes a built-in virtual bootloader, AOSP recovery environment, and userspace `fastbootd` service in `OpenWsaRecovery.exe`. Together they let you flash boot images, install add-ons, restore stock boot, and roll back updates without external tools.

## Components

| Component | Purpose |
| :--- | :--- |
| Bootloader | Pixel-style boot menu, locked/unlocked state, BCB handling, boot selection |
| Recovery | Apply updates and images from local storage or ADB sideload, rollback, restore stock boot |
| `fastbootd` | Standard fastboot protocol over TCP on port `5554` for partitions |
| Rollback store | Automatic snapshots under `C:\ProgramData\OpenWsaService\rollback\latest\` |

Supported flashable inputs:

- `openwsa-rom-v1` `.zip` packages containing `manifest.json` and partitions
- `.vhdx` partition images
- Raw `.img` and Android sparse `.img` (auto-converted to dynamic-expanding VHDX)
- `boot.img` in Android Boot Image v3/v4 format (`ANDROID!`, kernel ≤ 64 MiB, ramdisk ≤ 32 MiB)

## Entering bootloader, recovery, or fastbootd

### Boot menu

Hold **Shift** or press a key during the cold-boot splash screen to open the four-option boot menu:

- Start
- Bootloader
- Recovery
- Power off

### Command line

```powershell
.\OpenWsaRecovery.exe --mode bootloader
.\OpenWsaRecovery.exe --mode recovery
.\OpenWsaRecovery.exe --mode fastbootd
```

### ADB

```powershell
adb -s 127.0.0.1:58526 reboot bootloader
adb -s 127.0.0.1:58526 reboot recovery
adb -s 127.0.0.1:58526 reboot fastboot
```

## Bootloader lock state

To flash partitions or boot images, the virtual bootloader must be **unlocked**.

- Unlocking through the bootloader / fastboot performs a factory data reset, matching Android device requirements.
- Check state and unlock over fastboot:

```powershell
fastboot -s tcp:127.0.0.1:5554 getvar all
fastboot -s tcp:127.0.0.1:5554 flashing unlock
```

> **Warning:** Never re-lock the bootloader while a custom, rooted, or Magisk-patched boot image is installed. Re-lock only after restoring a verified stock boot image and system.

## Flash a boot image

1. Enter **Bootloader** or **fastbootd** and confirm the bootloader is unlocked.
2. Flash using the Recovery GUI option **Flash boot.img**, or use fastboot:

```powershell
fastboot -s tcp:127.0.0.1:5554 flash boot .\magisk_v31.1_patched_boot.img
fastboot -s tcp:127.0.0.1:5554 reboot
```

3. Restore stock boot at any time:

```powershell
fastboot -s tcp:127.0.0.1:5554 flash boot .\stock_boot.img
```

Both `stock_boot.img` and the Magisk-patched image are included in the `Boot-Tools` package.

## Install Recovery add-ons

Use the GUI or ADB sideload for add-ons such as `Addon-MinimalGMS` and `Addon-RemoveGMS`:

1. Enter **Recovery**.
2. Choose **Apply update from local file (.zip / .vhdx / .img)** and select the archive.
3. Alternatively, side-load over ADB:

```powershell
adb connect 127.0.0.1:58526
adb -s 127.0.0.1:58526 sideload .\OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip
```

4. Wait for the integrity check and flashing to complete, then reboot.

## Flash individual partitions

Use `fastbootd` or the Recovery GUI to flash partition images:

```powershell
fastboot -s tcp:127.0.0.1:5554 getvar all
fastboot -s tcp:127.0.0.1:5554 flash system .\system.img
fastboot -s tcp:127.0.0.1:5554 flash boot .\boot.img
fastboot -s tcp:127.0.0.1:5554 reboot
```

Allowed partition names are `boot`, `system`, `vendor`, `system_ext`, and `product` (plus supported add-on targets). `_a` / `_b` suffixes are normalized by the flasher.

## Recommended custom ROM workflow

For a complete system replacement, prefer `openwsa-rom-v1` packages over flashing partitions one by one:

1. Build and validate the package as described in [Custom ROM guide](CUSTOM_ROM_GUIDE.md).
2. Boot into **Recovery** or **fastbootd** with an unlocked bootloader.
3. Choose **Flash ROM package (.zip)** or **Apply update** and select the archive.
4. Keep data unless the package explicitly sets `wipe_data: true` or you need a clean install.
5. Reboot and wait for first boot to finish.

## Rollback and restore

Before flashing, the flasher snapshots the affected partitions into:

```text
C:\ProgramData\OpenWsaService\rollback\latest\
```

SHA-256 values in the package manifest are verified before flashing. If an update fails to boot or an image is corrupt:

- Open **Recovery** and choose **Rollback last update**, or
- Choose **Restore stock boot.vhdx** if only the boot image changed.

Avoid manually editing files in the rollback directory; let Recovery restore them.

## Safety checklist

- Verify the package SHA-256 and every partition hash before flashing.
- Back up important app data before a factory reset or unlock.
- Do not interrupt power or close the VM while partitions are being written.
- Do not re-lock the bootloader with custom or Magisk-patched boot images.
- Use a matching boot image and kernel contract; arbitrary boot images may not boot without OpenWsa kernel support.
