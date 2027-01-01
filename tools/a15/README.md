# Android 15 QPR2 (`BP1A.250405.005.C1`, API 35) upgrade tooling

<p align="center">
  <img src="../../docs/assets/logo-animated.svg" width="112" height="112" alt="Animated Open WSA Next logo" />
</p>

**Milestone M4 tooling for the Android 15 QPR2 guest baseline.** This folder contains the deterministic framework resource remapper and the hardware-composer video patch used while bridging the OpenWSA guest from Android 14 WSA to Android 15 QPR2. Both scripts modify Android images in place and are intended for maintainers working on a disposable image copy.

> [!WARNING]
> Both scripts patch APKs, `framework-res.apk` resource IDs, or native binaries inside an Android image. Work only on a copy you can re-flash or roll back. Keep the `Boot-Tools` package and a rollback snapshot available before running them.

## In this guide

- [Target baseline](#target-baseline)
- [Architecture of the Android 14 → 15 bridge](#architecture-of-the-android-14--15-bridge)
- [Feature breakdown: key engineering bridges](#feature-breakdown-key-engineering-bridges)
- [Tooling reference](#tooling-reference)
- [Developer workflow](#developer-workflow)
- [OTA package verification](#ota-package-verification)
- [Related documentation](#related-documentation)

---

## Target baseline

| Component | Target |
| :--- | :--- |
| **Android version** | Android 15 QPR2 Stable (`BP1A.250405.005.C1`, API 35, `gsi_gms_x86_64`) |
| **Kernel** | `6.6.162-openwsa+` (`CONFIG_ANDROID_BINDERFS`, VirtIO-GPU/Net/VSOCK/Console/Input) |
| **SELinux** | Open-source modular `openwsa-sepolicy` (`Enforcing`, 0 AVC denials) |
| **SELinux files** | `sepolicy/system_ext_wsa.cil`, `sepolicy/system_ext_wsa_mapping_33_0.cil` (typeattribute mappings for vendor `33.0` HALs and daemons) |
| **Bootloader and root** | OpenWSA Virtual Bootloader (`UNLOCKED` / `LOCKED` verified) and official unmodified Magisk v31.1 (`31.1:MAGISKSU`) |
| **Host client** | `OpenWsaClient` (`DisplayHost` dedicated D3D11 device, 100% `directBlit`, sub-millisecond present latency, RawInput and MMCSS Games boost) |

---

## Architecture of the Android 14 → 15 bridge

```mermaid
flowchart TD
    A14["Android 14 WSA framework resources<br/>0x01xxxxxx resource IDs"]
    A15["Android 15 QPR2 system image<br/>BP1A.250405.005.C1 · API 35"]
    REMAP["tools/a15/remap_wsa_apks_a15.py<br/>DEX + binary XML + resources.arsc remap<br/>zipalign + apksigner (OpenWSA platform cert)"]
    APKS["Remapped system_ext APKs<br/>SystemUIApp · UserApp · SystemApp"]
    HWC["tools/a15/patch_hwc_yuv_client.py<br/>patch vendor hwcomposer.windows.so"]
    HWC_FIX["YV12/YUV420 SurfaceView layers<br/>forced through RGBA_8888 validation"]
    HOST["OpenWsaClient DisplayHost<br/>per-task Composition::Present"]

    A14 --> REMAP
    A15 --> REMAP
    REMAP --> APKS
    APKS --> A15
    A15 --> HWC
    HWC --> HWC_FIX
    HWC_FIX --> A15
    A15 --> HOST
```

*The remapper aligns Android 14 WSA APK resource IDs and framework shims with the Android 15 QPR2 image; the HWC patch fixes planar video layers so the Windows display host receives frames.*

---

## Feature breakdown: key engineering bridges

| Status | Bridge | Implementation | What it fixes |
| :--- | :--- | :--- | :--- |
| **Available in v2.3.0** | Vendor `init` and SELinux modular mapping | Removed stale `/vendor/etc/init/init.windows_x86_64.rc.backup`; added `system_ext/etc/selinux/mapping/33.0.cil` (`gskserver_33_0`, `rcmsvc_33_0`, and related types) and `system_ext_mac_permissions.xml` (`seinfo="platform"` for WSA and OpenWSA platform certificates) | Prevented a duplicate `mount_all` `EBUSY` reboot at 3 seconds and mapped vendor 33.0 HALs and daemons to Android 15 policy |
| **Available in v2.3.0** | WSA framework resource remapping | `tools/a15/remap_wsa_apks_a15.py`: deterministic `0x01xxxxxx` (`framework-res.apk`) ID remapper supporting Android 15 `FLAG_COMPACT = 0x0008` in `resources.arsc`; remaps DEX, binary XML, and `resources.arsc` (1,076 IDs in `SystemUIApp`, 110 in `UserApp`) | Makes WSA system_ext APKs resolve framework resources correctly on Android 15 |
| **Available in v2.3.0** | Android 15 framework and system-server compatibility | `framework.jar`: Android 14→15 compatibility shims for WSA `SystemUIApp` / `UserApp` (37 compatibility classes plus `InsetsState`/`InsetsSource`/`TaskInfo`/`WindowConfiguration`/`IDisplayWindowInsetsController.setImeInputTargetRequestedVisibility` default no-op). `services.jar`: `WindowStateAnimator`, keyguard delegates, and `AdbService` WSA hooks | Allows stock Android 15 `SurfaceFlinger` to receive task identity and allows desktop windowing without a lock screen |
| **Available in v2.3.0** | Hardware composer generic metadata fix | 5-byte patch at virtual address `0x19690` (`GetLayerGenericMetadataKey` hook): `jmp 0x1b580` (`android::Device::getLayerGenericMetadataKey`) | Lets stock Android 15 `SurfaceFlinger` discover `org.chromium.arc.V1_0.TaskId` and deliver per-task `Composition::Present` frames directly to `OpenWsaClient` `DisplayHost` |
| **Available in v2.3.0** | Video SurfaceView composition fix | `tools/a15/patch_hwc_yuv_client.py`: in-place two-spot patch in `hwcomposer.windows.so` at `0x271f0..0x271ff` and cave `0x29640..0x2965f` | Forces planar YV12 (`0x32315659`) video SurfaceView layers through the `RGBA_8888` client fallback instead of failing in `Gralloc::AcquireHostResource` with `HWC2::Error::NoResources` |

### `services.jar` detail

- `WindowStateAnimator`: attaches `SurfaceControl.METADATA_TASK_ID (3)` directly to window BLAST layers so stock unmodified Android 15 `SurfaceFlinger` forwards `org.chromium.arc.V1_0.TaskId` via `setLayerGenericMetadata`.
- `KeyguardServiceDelegate` / `KeyguardStateMonitor`: return `isShowing() = false` for desktop windowing.
- `AdbService.bootCompleted()` calls `WsaBridge.start()`; `PackageManagerServiceUtils` and `PermissionManagerServiceImpl` carry the WSA hooks.

---

## Tooling reference

| Script | Language | Purpose | Key details |
| :--- | :--- | :--- | :--- |
| `tools/a15/remap_wsa_apks_a15.py` | Python 3 | Deterministic Android 14 → Android 15 `framework-res.apk` (`0x01xxxxxx`) ID remapper for WSA `system_ext` APKs (`SystemUIApp`, `UserApp`, `SystemApp`) | Remaps DEX bytecode literals with `baksmali`/`smali -a 35`, binary XML (`AndroidManifest.xml` and `res/**/*.xml`) `Res_value` and `ResXmlResourceMap`, and `resources.arsc` `Res_value` / `ResTable_map_entry` parent and key IDs; then runs `zipalign -p -f 4` and `apksigner` v1/v2/v3 with the OpenWSA platform certificate |
| `tools/a15/patch_hwc_yuv_client.py` | Python 3 | Patches vendor `hwcomposer.windows.so` (x86_64) so SurfaceView or orphan layers with `taskId <= 0` (for example ExoPlayer / MediaCodec YV12/YUV420 video SurfaceViews) do not bypass `GuestComposer::validateDisplay()`'s `PixelFormat == RGBA_8888` check | Root cause: in `GuestComposer::validateDisplay` (VMA `0x2726b`), layers with `taskId <= 0` jump to `0x271f0` → `markValidForComposition(al)` → `0x27200`, skipping the `GraphicBufferMapper::getPixelFormatRequested != RGBA_8888` → `CLIENT` fallback at `0x272e5..0x27456`. Planar YV12 layers stayed `DEVICE (2)` and present failed with `HWC2::Error::NoResources (6)`, making video invisible and collapsing display FPS to about 4 FPS. The two-spot in-place patch changes no ELF layout, is idempotent, inlines `markValidForComposition(al)` at `0x271f0..0x271ff`, jumps to unused `Layer::setWindowType` cave `0x29640`, preserves `prevTaskId` in `%r12d`, and branches to `0x272e5` when `layer->mBuffer` (`0x8(%rdi)`) is non-null, otherwise to `0x27200` |

**Work paths hard-coded in `remap_wsa_apks_a15.py`:**

```python
WORK = pathlib.Path("/home/user/openwsa-a15-work")
A14_RES = WORK / "a14_framework-res.apk"
A15_RES = WORK / "a15_mnt/system/framework/framework-res.apk"
KEY_DIR = pathlib.Path("/mnt/f/OpenWsaBuild/a15/keys")
OUT_APKS = WORK / "a15_remapped_apks"
```

Update these constants (and the signing key paths) before running the remapper in a different build environment.

---

## Developer workflow

1. **Work on a copy.** Keep a rollback snapshot and the `Boot-Tools` package; these scripts modify images and APKs in place.
2. **Prepare the inputs.** Mount or extract the Android 15 system image, then place `a14_framework-res.apk`, the extracted `a15_mnt/system/framework/framework-res.apk`, and the OpenWSA platform signing keys at the paths above.
3. **Run the resource remapper.** Execute `python3 tools/a15/remap_wsa_apks_a15.py` and confirm remapped APKs land in `a15_remapped_apks/`.
4. **Patch the composer.** Execute `python3 tools/a15/patch_hwc_yuv_client.py` against the extracted vendor `hwcomposer.windows.so`; the script checks the existing bytes so repeated runs are safe.
5. **Deploy and verify.** Redeploy the patched APKs and library to the image, boot the guest, confirm Perfetto/video playback no longer drops to `HWC2::Error::NoResources`, and re-check that `boot_completed` and the desktop windows are healthy.

For the full host/guest build, see [Building from source](../../docs/BUILDING.md). For the display contract, see [GPU and display](../../docs/GPU_AND_DISPLAY.md).

---

## OTA package verification

The Android 15 image was packed and verified with `tools/ota/openwsa_ota.py`:

- **Version:** `15.0-BP1A.250405.005.C1` (`api=35`)
- **Watchdog state:** `COMMITTED` (`sys.boot_completed=1 & sys.wsa.boot_completed=true`)
- **User data:** `userdata.2.vhdx` and `metadata.2.vhdx` 100% preserved

---

## Related documentation

- [Architecture](../../docs/ARCHITECTURE.md) — host/guest contract, display pipeline, and boot sequence
- [GPU and display](../../docs/GPU_AND_DISPLAY.md) — rendering pipeline, live resize, and diagnostics
- [Custom ROM guide](../../docs/CUSTOM_ROM_GUIDE.md) — `openwsa-rom-v1` packaging and OTA helper CLI
- [Flashing and recovery](../../docs/FLASHING_AND_RECOVERY.md) — rollback snapshots and recovery procedures
- [Building from source](../../docs/BUILDING.md) — host, guest, kernel, and signing steps
- [PTPDA](../../docs/PTPDA.md) — the documentation architecture every project Markdown file follows
