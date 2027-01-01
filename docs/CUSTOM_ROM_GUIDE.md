# Custom ROM guide

**OpenWsa Next can run Android systems you build yourself.** Its built-in bootloader, Recovery, and `fastbootd` understand a small, documented flashing contract: the `openwsa-rom-v1` package format, standard Android boot images, and raw or sparse partition images.

This guide covers what you can flash, the manifest format, the packaging tools, the flashing steps, and what a ported Android system must provide.

<img src="assets/recovery-flow.svg" alt="Flashing flow: choose a package, verify SHA-256, snapshot rollback, prepare images, write partitions, reboot and verify, with an automatic rollback loop" width="100%" />

> [!TIP]
> **First time flashing?** Read [Flashing and recovery](FLASHING_AND_RECOVERY.md) for the boot menu, lock state, and safety checklist. This page focuses on building and packaging the custom system itself.

---

## What you can flash

| Format | Examples | Notes |
| :--- | :--- | :--- |
| **`openwsa-rom-v1` `.zip`** | `MyCustomROM.zip` | `manifest.json` at the archive root plus the partition files it lists. Hash-checked as a whole. |
| **`.vhdx` partition images** | `system.vhdx`, `vendor.vhdx`, `system_ext.vhdx`, `product.vhdx`, `boot.vhdx` | Written directly. |
| **Raw or sparse `.img` images** | `system.img`, `product.img` | Raw ext4/EROFS or Android sparse (`0xED26FF3A`). Recovery converts them to dynamic-expanding MS-VHDX automatically. |
| **`boot.img`** | A kernel + ramdisk built for the OpenWsa VM | Must be Android Boot Image v3 or v4 (`ANDROID!` magic), kernel ≤ 64 MiB, ramdisk ≤ 32 MiB. |

## Requirements for a bootable custom ROM

The guest runs on **OpenWsa virtual hardware**. A ported Android system must:

- Target **`x86_64`**.
- Provide a kernel built with the OpenWsa guest requirements:
  - Hyper-V storage, networking, vsock, and console
  - `virtio-gpu`, `virtio-net`, `virtio-vsock`, `virtio-input`
  - 9p or VirtioFS support
  - binderfs, SELinux, ext4/EROFS, and the Android 15 requirements
  - Start from the supplied [`kernel/openwsa_x86_64.fragment`](../kernel/openwsa_x86_64.fragment).
- Ship an Android Boot Image **v3/v4** (kernel ≤ 64 MiB, ramdisk ≤ 32 MiB).
- Preserve the fixed disk contract: `system`, `vendor`, `system_ext`, `product`, `userdata`, `metadata`, `boot`, `misc`.
- Keep a compatible **vendor** partition unless your port also provides OpenWsa-compatible hardware HALs and framework bridges.
- Satisfy the OpenWsa integration points for desktop windowing, display composition, input, audio, and the host bridge.

> [!IMPORTANT]
> The OpenWsa integration is more than "Android that boots". Desktop windows, live resize, the shared folder, notifications, input, and audio depend on custom components in `vendor`, `system_ext`, and `system`. A generic GSI will boot only as far as those interfaces allow. See [Architecture](ARCHITECTURE.md#guest-components) for the full list.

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
| `-Name` | No | Manifest display name |
| `-Version` | No | Manifest version string |
| `-AndroidApi` | No | Android API level (default `35`) |
| `-WipeData` | No | Sets `wipe_data: true` |
| `-Boot`, `-System`, `-Product`, `-SystemExt`, `-Vendor` | At least one | Partition image paths |

The script prints the SHA-256 of the resulting archive so you can record it in release notes.

## OTA and helper CLI: `tools/ota/openwsa_ota.py`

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

> [!NOTE]
> Adjust the default `WSA_DIR` and build paths at the top of the script for your environment before use.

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

## Porting checklist

Use this list when bringing a new Android system to the OpenWsa virtual-hardware contract:

- [ ] Android version and API level match the framework/shim expectations (the v2.3.0 baseline is Android 15 QPR2, API 35).
- [ ] Kernel includes the OpenWsa VM requirements and boots with the supplied initrd (`Tools\openwsa-initrd.img`, falling back to `Tools\initrd.img`).
- [ ] System image is `x86_64` and mounts with the existing `vendor` / `system_ext` / `product` layout.
- [ ] Desktop windowing, display composer, input, audio, and bridge components are present.
- [ ] SELinux policy and vendor API compatibility mappings are adapted (`sepolicy/`).
- [ ] The manifest's hashes and sizes validate on a test flash.
- [ ] `Rollback last update` restores a bootable previous system.
- [ ] `fastboot -s tcp:127.0.0.1:5554 getvar all` reports expected partition sizes and lock state.

## Related guides

- [Flashing and recovery](FLASHING_AND_RECOVERY.md) — tools, lock state, boot menu, and rollback
- [Architecture](ARCHITECTURE.md) — the full guest component list and boot image contract
- [Building from source](BUILDING.md) — building the host, guest components, and kernel
- [Glossary](GLOSSARY.md) — `openwsa-rom-v1`, VHDX, sparse image, BCB, and more
