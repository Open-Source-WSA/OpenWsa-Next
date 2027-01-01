# Custom ROM guide

OpenWsa Next can flash custom Android system images through its built-in bootloader, Recovery, and `fastbootd`. This guide describes the flashable package format (`openwsa-rom-v1`), required image properties, packaging tools, and installation.

## What you can flash

1. **OpenWsa ROM packages (`.zip`)** created with the `openwsa-rom-v1` schema.
2. **Partition images (`.vhdx`)** such as `system.vhdx`, `vendor.vhdx`, `system_ext.vhdx`, `product.vhdx`, and `boot.vhdx`.
3. **Android images (`.img`)**
   - `boot.img` in Android Boot Image v3 or v4 format (`ANDROID!` magic).
   - Raw ext4/erofs images or Android sparse images (`0xED26FF3A`) for `system`, `vendor`, `system_ext`, and `product`.
   - Recovery converts raw or sparse `.img` files to dynamic-expanding MS-VHDX automatically.

## Requirements for a bootable custom ROM

The guest runs on OpenWsa virtual hardware. A ported Android system must:

- Target **x86_64**.
- Provide a kernel compatible with the OpenWsa VM:
  - Hyper-V storage, networking, vsock, and console
  - `virtio-gpu`, `virtio-net`, `virtio-vsock`, `virtio-input`
  - 9p or virtiofs support
  - binderfs, SELinux, ext4/EROFS, Android 15 requirements
  - The supplied configuration fragment is in `kernel/openwsa_x86_64.fragment`.
- Use an Android Boot Image v3/v4 `boot.img` (kernel ≤ 64 MiB, ramdisk ≤ 32 MiB).
- Preserve the mount contract for the fixed VHDX disk set: `system`, `vendor`, `system_ext`, `product`, `userdata`, `metadata`, `boot`, `misc`.
- Keep the stock WSA/OpenWsa vendor partition unless your port includes compatible Windows HALs and framework bridges.
- Satisfy OpenWsa system integration points for desktop windowing, display composition, input, audio, and the host bridge.

## Package manifest: `openwsa-rom-v1`

A package is a `.zip` archive containing `manifest.json` at the root plus the referenced partition files.

### Manifest fields

| Field | Type | Description |
| :--- | :--- | :--- |
| `schema` | string | Must be `"openwsa-rom-v1"` |
| `name` | string | Human-readable ROM name |
| `version` | string | ROM version string |
| `android_api` | integer | Android API level (for example `35`) |
| `created_utc` | string | ISO-8601 UTC creation timestamp |
| `wipe_data` | boolean | If `true`, flashing wipes userdata |
| `partitions` | object | Map of partition name to `{ file, size, sha256 }` |

Supported partition keys: `boot`, `system`, `product`, `system_ext`, `vendor`.

### Example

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
      "sha256": "64-CHARACTER-UPPERCASE-SHA256"
    },
    "product": {
      "file": "product.vhdx",
      "size": 536870912,
      "sha256": "64-CHARACTER-UPPERCASE-SHA256"
    },
    "boot": {
      "file": "boot.img",
      "size": 67108864,
      "sha256": "64-CHARACTER-UPPERCASE-SHA256"
    }
  }
}
```

## Packaging with `tools/New-OpenWsaRomZip.ps1`

The repository includes a PowerShell packager that stages partition files, computes hashes and sizes, writes `manifest.json`, and creates the zip archive.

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

Parameters:

| Parameter | Required | Description |
| :--- | :---: | :--- |
| `-OutZip` | Yes | Output zip path |
| `-Name` | No | Manifest display name |
| `-Version` | No | Manifest version string |
| `-AndroidApi` | No | Android API level (default `35`) |
| `-WipeData` | No | Sets `wipe_data: true` |
| `-Boot`, `-System`, `-Product`, `-SystemExt`, `-Vendor` | At least one | Partition image paths |

The script uses Windows `tar.exe` to create the archive and prints the resulting SHA-256.

## OTA and helper CLI

`tools/ota/openwsa_ota.py` provides lower-level operations for ROM and boot-image work:

| Command | Purpose |
| :--- | :--- |
| `pack` | Pack partition files into an OTA bundle with manifest |
| `apply` | Verify, stage, switch atomically, and boot-verify with automatic rollback |
| `rollback` | Restore the last rollback transaction |
| `status` | Show OTA state and active partition hashes |
| `make-dynamic-vhdx` | Convert raw/ext4/erofs/VHDX image to dynamic VHDX via WSL2 `qemu-img` |
| `make-boot-img` | Build an Android Boot Image v3 from kernel + ramdisk |
| `inspect-boot-img` | Inspect and validate boot image header and layout |
| `make-misc-bcb` | Create a `misc.vhdx` with a clean AOSP Bootloader Control Block |

Adjust the default `WSA_DIR` and build paths at the top of the script for your environment before use.

## Flashing a custom ROM

1. Boot OpenWsa Next and enable ADB if needed.
2. Reboot to Recovery:

```powershell
adb -s 127.0.0.1:58526 reboot recovery
```

Or launch the mode directly:

```powershell
.\OpenWsaRecovery.exe --mode recovery
```

3. Unlock the bootloader if it is locked (this wipes user data).
4. Select **Apply update from local file (.zip / .vhdx / .img)** and choose your ROM package, or use ADB sideload:

```powershell
adb -s 127.0.0.1:58526 sideload .\MyCustomROM.zip
```

5. Recovery verifies all SHA-256 hashes, snapshots the existing partitions to `C:\ProgramData\OpenWsaService\rollback\latest\`, converts images as needed, and flashes them.
6. Reboot. If the ROM fails to boot, use **Rollback last update** in Recovery or **Restore stock boot.vhdx** as appropriate.

## Porting checklist

- [ ] Android version and API level match the framework/shim contract.
- [ ] Kernel includes OpenWsa VM requirements and boots with the supplied initrd.
- [ ] System image is x86_64 and mounts with the existing vendor/system_ext/product layout.
- [ ] Desktop windowing, display composer, input, audio, and bridge components are present.
- [ ] SELinux policy and vendor API compatibility mappings are adapted.
- [ ] Package manifest hashes and sizes validate on a test flash.
- [ ] Recovery rollback restores a bootable previous system.
