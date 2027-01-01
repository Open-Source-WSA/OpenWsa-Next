# Third-party licenses and compliance notice

**OpenWsa Next's own code is Apache-2.0. The open-source and optional proprietary components distributed with it keep their own licenses.** This page explains exactly what is covered by Apache-2.0 and what is not.

## 1. Scope of Apache-2.0

The **Apache License, Version 2.0** ([LICENSE](LICENSE)) applies to **all original source code, build scripts, documentation, and configurations authored in this repository** (`src/`, `guest/`, `OpenWsaSystemUI/`, `android/`, `sepolicy/`, `kernel/openwsa_x86_64.fragment`, `packaging/`, `scripts/`, `tools/`, `docs/`).

The Apache-2.0 license does **not** relicense third-party open-source components or optional preinstalled components bundled in release archives. Those components remain governed by their own licenses or copyright holders.

## 2. Permissive open-source components (release bundles)

Full license texts for host graphics/runtime dependencies are also bundled in the `Licenses/` directory of every release archive.

| Component | License | Upstream source |
| :--- | :--- | :--- |
| **Android Open Source Project (AOSP 15 QPR2)** | Apache-2.0 (with BSD/MIT/GPL submodules) | https://source.android.com/ |
| **gfxstream / vulkan-cereal** | Apache-2.0 | https://android.googlesource.com/platform/hardware/google/gfxstream |
| **ANGLE (Almost Native Graphics Layer Engine)** | BSD-3-Clause | https://chromium.googlesource.com/angle/angle |
| **Vulkan-Loader / Vulkan-Headers** | Apache-2.0 | https://github.com/KhronosGroup/Vulkan-Loader |
| **Windows App SDK / WinUI 3 / C++/WinRT** | MIT | https://github.com/microsoft/WindowsAppSDK |
| **Android Platform Tools (`adb` / `fastboot`)** | Apache-2.0 | https://developer.android.com/tools/releases/platform-tools |
| **Abseil / Protobuf / LZ4 / zlib / libpng / libjpeg-turbo / RapidJSON / jsoncpp / astc-encoder / stb** | Apache-2.0 / BSD / MIT / Zlib | See `Licenses/` inside release archives |

## 3. Copyleft (GPL) components shipped in release bundles

The following independent open-source components are distributed in prebuilt release archives as separate guest kernel/partition binaries isolated across VM/process boundaries. They remain licensed strictly under their respective **GPL** licenses (not Apache-2.0):

| Component | License | Upstream source |
| :--- | :--- | :--- |
| **Linux 6.6 LTS Kernel** (`Tools/kernel`, built with [`kernel/openwsa_x86_64.fragment`](kernel/openwsa_x86_64.fragment)) | **GPL-2.0-only** | https://www.kernel.org/ and https://android.googlesource.com/kernel/common |
| **Magisk v31.1** (included only in `Magisk`, `GMS-Magisk`, and `Boot-Tools` archives) | **GPL-3.0-only** | https://github.com/topjohnwu/Magisk |

- **Source availability:** our kernel configuration fragment is published in [`kernel/openwsa_x86_64.fragment`](kernel/openwsa_x86_64.fragment). Magisk v31.1 is used unmodified from official upstream releases.
- **No relicensing:** nothing in this repository restricts any rights granted to you under GPLv2 or GPLv3 for those components.

## 4. Optional proprietary binaries and trademarks

- **Zero proprietary blobs in the Git source:** this Git source repository contains **0 proprietary binaries** (no Google Play/GMS APKs, no Intel Houdini libraries, no Microsoft WSA closed-source binaries).
- **Optional third-party binaries in specific release archives:**
  - **Minimal GMS / Google Play Services** (present only in `GMS`, `GMS-Magisk`, and `Addon-MinimalGMS` archives) is proprietary software owned by **Google LLC**.
  - **Intel Houdini** (ARM-to-x86_64 binary translation libraries inside guest images) is proprietary software owned by **Intel Corporation**.
- **Educational and interoperability use:** these optional components are provided strictly for personal educational, testing, and interoperability research, without warranty or endorsement.

**Trademarks:** Android and Google Play are trademarks of Google LLC. Linux is the registered trademark of Linus Torvalds. Windows and WinUI 3 are trademarks of Microsoft Corporation. Intel is a trademark of Intel Corporation. Magisk and other marks belong to their respective owners.

If any rights holder objects to the inclusion of a proprietary binary in a release archive, please open an issue and the affected archive will be removed promptly.

## Related documents

- [NOTICE](NOTICE) — required copyright and attribution notices
- [LICENSE](LICENSE) — the Apache License 2.0 text
- [SOURCE_INVENTORY.md](SOURCE_INVENTORY.md) — what is in the source tree
- [SECURITY.md](SECURITY.md) — signing and reporting policy
