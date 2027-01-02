---
description: "Build Open WSA Next from source: Windows host with MSBuild, Android 15 guest with the NDK, Linux 6.6 kernel configuration, signing, and release packaging."
---

# Building from source

**This guide takes you from a clean checkout to built host binaries, guest components, a kernel configuration, and a release package.** It covers the Windows host build, the Android 15 guest build, localization, code signing, and release verification — with the real commands and the real build scripts quoted beside the explanation.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

> [!TIP]
> **Just want to use Open WSA Next?** You do not need to build anything. Download a package from [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) and follow [Installation](INSTALLATION.md).

**In this guide**

1. [At a glance](#at-a-glance)
2. [Host prerequisites](#host-prerequisites)
3. [Build host binaries](#build-host-binaries)
4. [Build guest components](#build-guest-components)
5. [SELinux policy](#selinux-policy)
6. [Kernel configuration](#kernel-configuration)
7. [Translation and UI strings](#translation-and-ui-strings)
8. [Signing and packaging](#signing-and-packaging)
9. [Release verification](#release-verification)
10. [HTML and CSS in this guide](#html-and-css-in-this-guide)
11. [Troubleshooting the build](#troubleshooting-the-build)

## At a glance

| Part | Toolchain | Output |
| :--- | :--- | :--- |
| **Host** | Visual Studio 2022 (`v143`), Windows 11 SDK `10.0.26100.0`, MSBuild | `OpenWsaSettings.exe`, `WsaClient.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaService.exe`, `OpenWsaRecovery.exe`, `OpenWsaMediaProxy.exe`, `WsaProxy.dll` |
| **Guest** | JDK 17, Android SDK build-tools, Android NDK, WSL2/Linux image tools | `SystemUIApp.apk`, `openwsa-system_server.jar`, `openwsa-notifications.jar`, HALs, init and mount tools |
| **Kernel** | Linux 6.6 LTS + [`kernel/openwsa_x86_64.fragment`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/kernel/openwsa_x86_64.fragment) | `bzImage` packed into a standard Android boot image |
| **Release** | Python + PowerShell scripts | Release archives, `SHA256SUMS.txt`, `RELEASE_MANIFEST.md` |

**TL;DR — build order**

```text
1. .\build.ps1                                  → six host executables (Release|x64)
2. .\src\Proxy\build_proxy.ps1                  → WsaProxy.dll (COM proxy/stub)
3. Guest components (JDK 17 + NDK + Linux)      → SystemUIApp.apk, JARs, HALs, init tools
4. sepolicy\build_openwsa_sepolicy.py           → compiled vendor SELinux policy
5. Linux 6.6 LTS + kernel\openwsa_x86_64.fragment → bzImage → boot.img (v3/v4)
6. scripts\build_release_matrix.py              → 7 archives + SHA256SUMS.txt
```

---

## Host prerequisites

- **Windows 11 x64** (the host stack is Windows 11 only; there is no Windows 10 or ARM64 host build).
- **Visual Studio 2022** or **Visual Studio 2022 Build Tools** with **Desktop development with C++** (`v143` toolset).
- **Windows 11 SDK `10.0.26100.0`**.
- **NuGet** access for MSBuild restore (`Microsoft.WindowsAppSDK.WinUI`, `Microsoft.Windows.CppWinRT`). The repository has a `NuGet.config` and a `Directory.Build.props` that hold the shared package versions and build settings.
- **PowerShell 7** or Windows PowerShell 5.1.
- **Git**.

**Check your toolchain before building:**

```powershell
# MSBuild discovery through vswhere (same logic as build.ps1)
& "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe" `
    -latest -products * -requires Microsoft.Component.MSBuild `
    -find 'MSBuild\**\Bin\MSBuild.exe' | Select-Object -First 1

# SDK and toolset sanity check
Get-ChildItem "C:\Program Files (x86)\Windows Kits\10\Include" | Select-Object -ExpandProperty Name
```

> [!IMPORTANT]
> `Directory.Build.props` and `NuGet.config` exist at the repository root. Keep them in place: they carry the shared C++ language standard flags, Windows App SDK version references, and package sources that every `vcxproj` expects.

---

## Build host binaries

The root [`build.ps1`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/build.ps1) script locates MSBuild through `vswhere` or standard Visual Studio 2022 install paths, then builds the six host projects in `Release|x64`:

```powershell
.\build.ps1
```

**How `build.ps1` finds MSBuild and which projects it builds:**

```powershell
# Auto-detect MSBuild via vswhere (supports Community / Professional / Enterprise / BuildTools)
$msbuild = $null
$vswhere = "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe"
if (Test-Path $vswhere) {
    $msbuild = & $vswhere -latest -products * -requires Microsoft.Component.MSBuild -find 'MSBuild\**\Bin\MSBuild.exe' | Select-Object -First 1
}
if (-not $msbuild -or -not (Test-Path $msbuild)) {
    $candidates = @(
        'C:\Program Files (x86)\Microsoft Visual Studio\2022\BuildTools\MSBuild\Current\Bin\MSBuild.exe',
        'C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe',
        'C:\Program Files\Microsoft Visual Studio\2022\Professional\MSBuild\Current\Bin\MSBuild.exe',
        'C:\Program Files\Microsoft Visual Studio\2022\Enterprise\MSBuild\Current\Bin\MSBuild.exe'
    )
    $msbuild = $candidates | Where-Object { Test-Path $_ } | Select-Object -First 1
}
if (-not $msbuild) {
    throw "MSBuild.exe (Visual Studio 2022) not found. Please install VS 2022 with Desktop Development with C++ & Windows 11 SDK."
}

$projects = @(
    'src\App\OpenWsaSettings.vcxproj',
    'src\Service\OpenWsaService.vcxproj',
    'src\DeviceHost\OpenWsaDeviceHost.vcxproj',
    'src\Client\OpenWsaClient.vcxproj',
    'src\MediaProxy\OpenWsaMediaProxy.vcxproj',
    'src\Recovery\OpenWsaRecovery.vcxproj'
)

foreach ($rel in $projects) {
    $full = Join-Path $PSScriptRoot $rel
    if (-not (Test-Path $full)) { throw "Project not found: $full" }
    & $msbuild $full /restore /p:Configuration=Release /p:Platform=x64 /m:2 /p:CL_MPCount=2 /v:m
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
```

*Excerpt from [`build.ps1`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/build.ps1).*

**Build one project at a time** when you are iterating on a single component (the other binaries stay as they are):

```powershell
MSBuild.exe src\App\OpenWsaSettings.vcxproj          /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Service\OpenWsaService.vcxproj       /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\DeviceHost\OpenWsaDeviceHost.vcxproj /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Client\OpenWsaClient.vcxproj         /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Recovery\OpenWsaRecovery.vcxproj     /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\MediaProxy\OpenWsaMediaProxy.vcxproj /restore /p:Configuration=Release /p:Platform=x64
```

**The COM proxy/stub DLL is built separately:**

```powershell
.\src\Proxy\build_proxy.ps1
```

`build_proxy.ps1` finds the Visual Studio C++ environment (`vcvars64.bat`), compiles `OpenWsaProxy.idl` with MIDL, and links the 100% open-source proxy DLL that replaces Microsoft's `WsaProxy.dll`. It outputs to `src\Proxy\bin\x64\Release`.

**Where the host binaries land:**

| Project | Output path | Release name |
| :--- | :--- | :--- |
| `OpenWsaSettings.vcxproj` | `src\App\bin\x64\Release\OpenWsaSettings.exe` | `OpenWsaSettings.exe` |
| `OpenWsaService.vcxproj` | `src\Service\bin\x64\Release\OpenWsaService.exe` | `WsaService\WsaService.exe` in the package |
| `OpenWsaDeviceHost.vcxproj` | `src\DeviceHost\bin\x64\Release\OpenWsaDeviceHost.exe` | `OpenWsaDeviceHost.exe` |
| `OpenWsaClient.vcxproj` | `src\Client\bin\x64\Release\OpenWsaClient.exe` | `WsaClient.exe` in the package |
| `OpenWsaMediaProxy.vcxproj` | `src\MediaProxy\bin\x64\Release\OpenWsaMediaProxy.exe` | `OpenWsaMediaProxy.exe` |
| `OpenWsaRecovery.vcxproj` | `src\Recovery\bin\x64\Release\OpenWsaRecovery.exe` | `OpenWsaRecovery.exe` |
| `src\Proxy\build_proxy.ps1` | `src\Proxy\bin\x64\Release\WsaProxy.dll` | `WsaProxy.dll` |

> [!NOTE]
> `build.ps1` prints `OpenWsaService.exe` and `OpenWsaClient.exe` because those are the MSBuild `TargetName`s. The release layout renames them to `WsaService.exe` and `WsaClient.exe` as declared in [`packaging/AppxManifest.OpenWsa.xml`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/packaging/AppxManifest.OpenWsa.xml). Both refer to the same binaries.

**Build rules:**

- `OpenWsaClient` builds treat warnings as errors (`/WX`). Keep every project `/W4` clean.
- Do not commit `bin/`, `obj/`, `.pdb`, NuGet caches, or `third_party/` outputs.
- Sign release binaries after building with your own code-signing certificate; never commit private keys.

**Build pipeline in one diagram:**

```mermaid
flowchart LR
    subgraph SRC["Source tree"]
        H["src/** (C++20)"]
        G["OpenWsaSystemUI, guest/** (Java, C)"]
        P["sepolicy/** (CIL)"]
        K["kernel/openwsa_x86_64.fragment"]
        T["scripts/, tools/, packaging/"]
    end
    H -->|build.ps1 + MSBuild v143| HB["Host binaries + WsaProxy.dll"]
    G -->|JDK 17 · NDK · d8 · aapt2| GB["SystemUIApp.apk, JARs, HALs, init tools"]
    P -->|build_openwsa_sepolicy.py + secilc| PB["Compiled vendor SELinux policy"]
    K -->|Linux 6.6 LTS build| KB["bzImage → boot.img (v3/v4)"]
    HB --> PK["build_release_matrix.py"]
    GB --> PK
    PB --> PK
    KB --> PK
    T --> PK
    PK --> R["7 release archives + SHA256SUMS.txt + RELEASE_MANIFEST.md"]
```

*Arrows are build dependencies, not runtime flows. The runtime architecture is in [ARCHITECTURE.md](ARCHITECTURE.md).*

---

## Build guest components

Guest components target **Android 15 (API 35), `x86_64`**. A typical environment includes:

- **JDK 17**
- **Android SDK build-tools** (`aapt2`, `d8`, `apksigner`)
- **Android NDK** (clang toolchain) for C/C++ HALs and helper tools
- **Linux/WSL2 tools** (`qemu-img`, `e2fsck`, `debugfs`, `zip`, `unzip`) for image assembly

> [!NOTE]
> The guest-side build helpers carry machine-specific paths (for example `/mnt/d/…`, `F:\OpenWsaBuild\…` as defaults in scripts). Read the top of each script and adjust the source, output, kernel, and image directories to your own build machine before running them.

### System UI APK

Source: [`OpenWsaSystemUI/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/OpenWsaSystemUI) → `SystemUIApp.apk`.

Build with `javac` against Android 15 framework stubs, D8 for DEX, `aapt2` for resources, then sign with the platform key. The APK is deployed to `system_ext`.

**What is inside the APK** (the Java sources you are compiling):

| Package / area | Representative files | Role |
| :--- | :--- | :--- |
| Host bridge | `OpenWsaSysUiBridge.java` | TCP `58532` channel: locale, theme, volume, SMTC, Hello, privacy |
| Shell window manager | `OpenWsaShellManager` classes | Freeform task windows, keyguard handling |
| Core channels | `OpenWsaCoreChannels.java` | Shared channel plumbing |
| Keyguard | `OpenWsaKeyguardActivity.java` | Lock screen behavior on desktop |

### System-server and notification JARs

| Source | Target |
| :--- | :--- |
| [`guest/framework/openwsa_system_server/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/guest/framework/openwsa_system_server) | `/system/framework/openwsa-system_server.jar` |
| [`guest/framework/openwsa_notifications/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/guest/framework/openwsa_notifications) | `/system_ext/framework/openwsa-notifications.jar` |

Compile with Java 11 bytecode compatibility and D8 (`--min-api 35`), matching the Android 15 toolchain.

Key classes in `openwsa_system_server`:

- `com.android.server.wm.WsaLaunchParamsModifier` — modifies launch parameters so new tasks start with desktop window bounds in Freeform mode.
- `com.android.server.wm.WsaDisplayAreaPolicyProvider` — display-area policy for desktop windows.
- `com.microsoft.windows.service.*` — the `IWsaSystemServer` interface and service wrapper.

### HALs and init tools

| Source | Contents |
| :--- | :--- |
| [`guest/hals/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/guest/hals) | Camera, composer3, gralloc5, mapper5, audio, GNSS, health, input, GSK, vsock JNI |
| [`guest/init/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/guest/init) | Open WSA Next first-stage ramdisk init, guest init, bridge relay, block symlinks |
| [`guest/tools/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/guest/tools) | Shared-folder mount helper (`openwsa_mount_shared`), suspend blocker, virtio port helper |

Build with the Android NDK clang target for `x86_64`. Helper scripts in `guest/hals/` and `guest/init/` show the expected compile flags for each component. The init tools are plain static C binaries; the `guest/init/build_guest_init.sh` script compiles them with `gcc -O2 -static` and packs a standard gzip newc ramdisk:

```bash
#!/usr/bin/env bash
set -euo pipefail

SRC_DIR=/mnt/d/WSABuilds/OpenWsaSettings/guest/init
OUT_DIR=/mnt/f/OpenWsaBuild/boot
KERNEL=/mnt/f/OpenWsaBuild/kernel/bzImage-6.6.162-openwsa

mkdir -p "$OUT_DIR"
WORK=/tmp/openwsa_guest_init
rm -rf "$WORK"
mkdir -p "$WORK/ramdisk"

echo "[1/4] Compiling static x86_64 guest binaries..."
gcc -O2 -static -Wall -Wextra -Werror "$SRC_DIR/openwsa_ramdisk_init.c" -o "$WORK/openwsa_ramdisk_init"
strip --strip-unneeded "$WORK/openwsa_ramdisk_init"

gcc -O2 -static -Wall -Wextra -Werror "$SRC_DIR/openwsa_init.c" -lz -o "$WORK/openwsa_init"
strip --strip-unneeded "$WORK/openwsa_init"

gcc -O2 -static -Wall -Wextra -Werror "$SRC_DIR/openwsa_block_symlinks.c" -o "$WORK/openwsa_block_symlinks"
strip --strip-unneeded "$WORK/openwsa_block_symlinks"
```

*Excerpt from [`guest/init/build_guest_init.sh`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/guest/init/build_guest_init.sh). The script then builds `stock_ramdisk.cpio.gz` (step 2), combines the ramdisk and kernel into a boot image (step 3), and copies the results to the output folder (step 4). The paths at the top are the author's machine paths — replace them with yours.*

**HAL and overlay helper scripts:**

| Script | Purpose |
| :--- | :--- |
| `guest/hals/build_composer3.sh` | Builds the composer3 / HWC service |
| `guest/hals/build_gralloc5.sh` | Builds the gralloc5 allocator and mapper |
| `guest/overlays/build_and_deploy_m3a.sh` | Builds and deploys Android 15 resource overlays (RROs) |

### Deploying integration patches

Tools under [`tools/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/tools) document the Android 15 baseline integration:

```powershell
.\tools\deploy_to_wsa.ps1
```

Android 15-specific resource remapping and hardware-composer patching scripts live in `tools/a15/` (see [`tools/a15/README.md`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/tools/a15/README.md) for what each script patches). The bridge build helpers (`tools/build_bridge.sh`, `assemble_bridge.sh`, `deploy_bridge.sh`, `install_bridge_smali.sh`, `update_bridge_jar.sh`) require a Linux environment with Android SDK tools and `smali`/`baksmali`.

> [!IMPORTANT]
> `tools/deploy_to_wsa.ps1` and the `tools/a15/` scripts modify a running or extracted Android image in place. Always work on a copy you can re-flash, and keep the `Boot-Tools` package nearby so you can restore the stock boot image.

---

## SELinux policy

Source: [`sepolicy/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/sepolicy). The modular policy includes:

- `system_ext_wsa.cil`
- `system_ext_wsa_mapping_33_0.cil` (vendor API 33 mappings)
- `modules/` for Open WSA Next types, HAL rules, platform filesystem, boot/misc rules
- `contexts/vendor_mac_permissions.xml`

Regenerate compiled policy artifacts with `sepolicy/build_openwsa_sepolicy.py` before assembling images. The script takes the target platform policy version, the directory containing the extracted original SELinux rules, an output directory, and an optional vendor VHDX repack path:

```python
ap = argparse.ArgumentParser(prog="build_openwsa_sepolicy")
ap.add_argument("--plat-ver", default="33.0", help="Target platform sepolicy version (e.g. 33.0, 34.0, 202404)")
ap.add_argument("--orig-dir", default=r"F:\OpenWsaBuild\sepolicy\orig", help="Extracted system/system_ext/product/vendor selinux root")
ap.add_argument("--out-dir", default=r"F:\OpenWsaBuild\sepolicy\out", help="Output directory for assembled & validated vendor selinux")
ap.add_argument("--repack-vendor-vhdx", default="", help="Optional output path for repacked dynamic vendor.vhdx")
```

*Argument definitions from [`sepolicy/build_openwsa_sepolicy.py`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/sepolicy/build_openwsa_sepolicy.py).*

```powershell
python .\sepolicy\build_openwsa_sepolicy.py `
  --plat-ver 202404 `
  --orig-dir F:\OpenWsaBuild\sepolicy\orig `
  --out-dir  F:\OpenWsaBuild\sepolicy\out
```

>The script assembles the CIL modules, substitutes the `@VER@` placeholder for the target Android version, and validates the result with `secilc` before writing the output directory. See [Architecture § SELinux policy: reading CIL](ARCHITECTURE.md#selinux-policy-reading-cil) for the module layout.

---

## Kernel configuration

[`kernel/openwsa_x86_64.fragment`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/kernel/openwsa_x86_64.fragment) is applied on top of the Linux 6.6 LTS WSA Android base configuration. It enables Hyper-V devices, virtio GPU/net/vsock/console/input, 9p/VirtioFS, binderfs, SELinux, EROFS/ext4, and other requirements for running Android 15 in the Open WSA Next VM:

```text
# OpenWSA x86_64 Kernel Fragment (applied on top of wsa_orig.config migrated to android15-6.6-lts)
CONFIG_LOCALVERSION="-openwsa"
CONFIG_LOCALVERSION_AUTO=n
CONFIG_WERROR=n
CONFIG_SECTION_MISMATCH_WARN_ONLY=y
CONFIG_LTO_NONE=y

# Hyper-V / WSLCore virtualization stack (built-in =y)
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

*Excerpt from [`kernel/openwsa_x86_64.fragment`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/kernel/openwsa_x86_64.fragment). The quoted comments keep the historical `OpenWSA` spelling.*

To build a kernel:

1. Check out Linux **6.6 LTS** (Android common kernel branch, `android15-6.6-lts`).
2. Merge `kernel/openwsa_x86_64.fragment` into your `x86_64` configuration (for example with `scripts/kconfig/merge_config.sh`).
3. Build `bzImage` for `x86_64`.
4. Package it into a standard Android boot image (v3/v4, kernel ≤ 64 MiB, ramdisk ≤ 32 MiB) — `tools/ota/openwsa_ota.py make-boot-img` can build one for you.

```bash
# Example Linux-side sequence (paths are illustrative; use your own tree)
export ARCH=x86_64
make defconfig
scripts/kconfig/merge_config.sh .config /path/to/Open-WSA-Next/kernel/openwsa_x86_64.fragment
make -j"$(nproc)" bzImage
```

```powershell
# Package the kernel + ramdisk into an Android Boot Image v3
python .\tools\ota\openwsa_ota.py make-boot-img --help
python .\tools\ota\openwsa_ota.py inspect-boot-img .\boot.img
```

> [!WARNING]
> The boot-image limits are enforced by the virtual bootloader: **kernel ≤ 64 MiB**, **ramdisk ≤ 32 MiB**, magic `ANDROID!`, header v3 or v4. An image that exceeds either limit or uses an older header is rejected before it is written. For custom ROM work, see the [Custom ROM guide](CUSTOM_ROM_GUIDE.md).

---

## Translation and UI strings

Host UI localization lives in two files:

- [`src/Common/OpenWsaI18n.h`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Common/OpenWsaI18n.h)
- [`src/Common/OpenWsaI18n.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Common/OpenWsaI18n.cpp)

v2.3.0 ships **243 UI strings × 8 languages = 1,944 translations** with **0 missing** (English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español) plus **Follow Windows**.

**The language enum and configuration model:**

```cpp
enum class Lang : int
{
    ZhCN = 0,
    ZhTW = 1,
    EnUS = 2,
    JaJP = 3,
    KoKR = 4,
    DeDE = 5,
    FrFR = 6,
    EsES = 7,
    Count = 8
};

struct LanguageOption
{
    const wchar_t* code;       // "auto", "zh-CN", "zh-TW", "en-US", "ja-JP", "ko-KR", "de-DE", "fr-FR", "es-ES"
    const wchar_t* nativeName; // Shown verbatim in picker (for "auto", passed through Tr())
    bool isAuto;
};

// Initializes active language from registry (HKCU\Software\Microsoft\WSA\UiLanguage)
// and optional command-line override (--lang=<code>). Safe to call multiple times.
void Initialize(const wchar_t* cmdLine = nullptr);
```

*Excerpt from [`src/Common/OpenWsaI18n.h`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Common/OpenWsaI18n.h).*

**The dictionary and self-test:** every user-visible string is an entry in `kEntries[]` in `OpenWsaI18n.cpp`, keyed by its English (or Simplified Chinese, the historical source language) text. `Tr()` looks up the active language and falls back to `en-US`, then `zh-CN`, if a translation is missing. `RunSelfTest()` (`--i18n-selftest`) walks the whole dictionary and reports missing or empty translations.

To add a language:

1. Add the language enum entry in `OpenWsaI18n.h`.
2. Register the BCP-47 code in `TryParseLangCode()`, `LangToCode()`, `DetectSystemLang()`, and `GetLanguageOptions()`.
3. Add translations for every entry in `kEntries[]` and save the file as **UTF-8 with BOM**.
4. Add the matching `<Resource Language="…" />` entry in [`packaging/AppxManifest.OpenWsa.xml`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/packaging/AppxManifest.OpenWsa.xml).
5. Validate:

```powershell
OpenWsaSettings.exe --i18n-selftest --lang=xx-XX
```

The self-test must report **zero missing strings**.

**How the language is chosen at runtime:**

| Source | Priority | Notes |
| :--- | :---: | :--- |
| `--lang=<code>` command-line override | 1 | Used by the self-test and developer runs; overrides the registry |
| `HKCU\Software\Microsoft\WSA\UiLanguage` | 2 | Persisted by the Display Language picker; `"auto"` or a BCP-47 code |
| `DetectSystemLang()` when the value is `"auto"` | 3 | Maps the Windows user UI language to the closest supported language, falling back to English |
| Built-in default | 4 | `zh-CN` / `en-US` fallback chain inside `Tr()` |

Documentation translations live in the repository root (`README.hi.md`, `README.zh-CN.md`, `README.es.md`). See the [translation policy](i18n/README.md) and [Contributing § Adding a new UI language](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md#adding-a-new-ui-language).

---

## Signing and packaging

Release packaging is driven by [`scripts/build_release_matrix.py`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/scripts/build_release_matrix.py). It expects prepared runtime, GMS, boot, and output directories configured near the top of the script; update those paths for your build machine before running.

**What the release matrix builds:**

| Archive | Variant | Approx. size |
| :--- | :--- | ---: |
| `OpenWSA-v2.3.0-Stock-x64.zip` | Stock boot, no GMS | 1304.6 MB |
| `OpenWSA-v2.3.0-GMS-x64.zip` | Stock boot + Minimal GMS | 1304.7 MB |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | Magisk v31.1 boot, no GMS | 1304.8 MB |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | Magisk v31.1 boot + Minimal GMS | 1304.9 MB |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | Boot images, VHDX files, kernel | 100.9 MB |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | Recovery add-on | 529.2 MB |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | Recovery add-on | 529.2 MB |

Each full archive contains the generated `Run-Install.cmd` and `Install.ps1` (see [Installation § What the installer does](INSTALLATION.md#what-the-installer-does)), the signed host binaries, the manifest and certificate, the seed `userdata.vhdx` and `metadata.vhdx`, and the partition VHDX files. The script also writes **`SHA256SUMS.txt`** and a human-readable **`RELEASE_MANIFEST.md`** next to the archives.

Official v2.3.0 host binaries are signed with:

| Property | Value |
| :--- | :--- |
| **Subject** | `CN=OpenWsa` |
| **Algorithm** | RSA-4096 / SHA-256 |
| **Thumbprint** | `BA9CDD33F937F4DC41C05C72512557AAD21499E6` |
| **Timestamp** | DigiCert RFC3161 SHA-256 |
| **Valid until** | 2031-11-29 |

For your own builds, use your own certificate and update installation and security documentation accordingly. Never reuse or publish another project's private signing key.

**Signing a local build with your own certificate (example):**

```powershell
# Create a self-signed code-signing certificate for local testing only
$cert = New-SelfSignedCertificate -Type CodeSigningCert `
    -Subject "CN=OpenWsa Local Test" `
    -CertStoreLocation "Cert:\CurrentUser\My"

# Sign a built host binary
Set-AuthenticodeSignature -FilePath .\src\App\bin\x64\Release\OpenWsaSettings.exe `
    -Certificate $cert -TimestampServer "http://timestamp.digicert.com"

Get-AuthenticodeSignature .\src\App\bin\x64\Release\OpenWsaSettings.exe |
    Format-List Status, SignerCertificate
```

> [!NOTE]
> A self-signed development certificate is **not** trusted by Windows out of the box and will never match the official thumbprint. Export the public certificate (`.cer`) and import it into `LocalMachine\Root` / `TrustedPeople` only on machines where you are testing your own build.

---

## Release verification

Before publishing a release:

- [ ] Build every host project in `Release|x64` with zero warnings.
- [ ] Build all guest components and verify their architecture (`x86_64`).
- [ ] Verify host Authenticode signatures and timestamps.
- [ ] Compute SHA-256 for every archive and publish `SHA256SUMS.txt`.
- [ ] Confirm no private keys, VHDX/IMG/ZIP artifacts, or proprietary binaries are tracked by Git.
- [ ] Optionally run `scripts/Audit-ZeroClosedSource.ps1` to check the source tree for unexpected binaries.
- [ ] Update the [changelog](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CHANGELOG.md) and release notes.

**Verify a freshly built release folder before uploading:**

```powershell
$root = "D:\OpenWSA-release"

# 1. Every host binary must be signed
Get-ChildItem -Path $root -Recurse -Include *.exe, *.dll | ForEach-Object {
    $s = Get-AuthenticodeSignature $_.FullName
    if ($s.Status -ne "Valid") { Write-Warning "$($_.Name): $($s.Status)" }
}

# 2. Every archive hash must match SHA256SUMS.txt
Get-Content (Join-Path $root "SHA256SUMS.txt") | ForEach-Object {
    if ($_ -match '^([0-9A-Fa-f]{64})\s+\*?(.+)$') {
        $expected = $Matches[1].ToUpperInvariant()
        $file = Join-Path $root $Matches[2].Trim()
        $actual = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash
        "{0,-48} {1}" -f $Matches[2].Trim(), $(if ($actual -eq $expected) { "OK" } else { "MISMATCH" })
    }
}
```

> [!IMPORTANT]
> The v2.3.0 archives are not yet uploaded to the new repository's Releases page. When publishing, upload the archives, `SHA256SUMS.txt`, `RELEASE_MANIFEST.md`, and `OpenWsa.cer` together so the checksum and signature instructions in [Installation](INSTALLATION.md) and [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md) work as written.

---

## HTML and CSS in this guide

Build documentation is the kind of page where a compact status table saves the reader time. This HTML card is rendered by GitHub without any stylesheet. It is built from semantic table markup, so it survives plain Markdown renderers too:

<table>
  <tr>
    <th align="left" width="34%">Build target</th>
    <th align="left">Command</th>
    <th align="left" width="18%">Time</th>
  </tr>
  <tr>
    <td><strong>Host (all six projects)</strong></td>
    <td><code>.\build.ps1</code></td>
    <td>several minutes</td>
  </tr>
  <tr>
    <td><strong>COM proxy DLL</strong></td>
    <td><code>.\src\Proxy\build_proxy.ps1</code></td>
    <td>under a minute</td>
  </tr>
  <tr>
    <td><strong>Host self-test</strong></td>
    <td><code>WsaClient.exe --self-test</code></td>
    <td>seconds</td>
  </tr>
  <tr>
    <td><strong>Release matrix</strong></td>
    <td><code>python .\scripts\build_release_matrix.py</code></td>
    <td>depends on inputs</td>
  </tr>
</table>

**The HTML source of that table:**

```html
<table>
  <tr>
    <th align="left" width="34%">Build target</th>
    <th align="left">Command</th>
    <th align="left" width="18%">Time</th>
  </tr>
  <tr>
    <td><strong>Host (all six projects)</strong></td>
    <td><code>.\build.ps1</code></td>
    <td>several minutes</td>
  </tr>
  <tr>
    <td><strong>COM proxy DLL</strong></td>
    <td><code>.\src\Proxy\build_proxy.ps1</code></td>
    <td>under a minute</td>
  </tr>
  <tr>
    <td><strong>Host self-test</strong></td>
    <td><code>WsaClient.exe --self-test</code></td>
    <td>seconds</td>
  </tr>
  <tr>
    <td><strong>Release matrix</strong></td>
    <td><code>python .\scripts\build_release_matrix.py</code></td>
    <td>depends on inputs</td>
  </tr>
</table>
```

**Optional CSS that gives the same structure a themed look** (it is shown here as a fenced `css` example because GitHub strips `<style>` blocks and `style="…"` attributes, and the docs website uses only its Jekyll theme):

```css
.ow-build-table {
  width: 100%;
  margin: 22px 0;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  background: var(--grad-card-soft);
  font-size: 0.9rem;
}

.ow-build-table th {
  padding: 12px 14px;
  background: rgba(125, 211, 252, 0.06);
  color: var(--text-strong);
  font-size: 0.76rem;
  letter-spacing: 0.05em;
  text-align: left;
  text-transform: uppercase;
}

.ow-build-table td {
  padding: 11px 14px;
  border-top: 1px solid var(--divider);
  color: var(--muted);
  vertical-align: top;
}

.ow-build-table tr:hover td {
  background: var(--row-hover);
}

.ow-build-table code {
  color: var(--accent-bright);
  font-family: var(--font-mono);
  font-size: 0.86em;
}

@media (max-width: 640px) {
  .ow-build-table th,
  .ow-build-table td { padding: 9px 10px; }
}
```

> [!NOTE]
> **GitHub renders:** the `<table>`, `<th>`, `<td>`, `align`, `width`, `strong`, and `code` elements — the table is readable and correctly aligned. **GitHub strips:** `<style>`, `<script>`, and every inline `style="…"` attribute, so the rounded container, hover rows, and custom colors only appear where the stylesheet is loaded. The full catalogue is in [DOCS_COMPONENTS.md](DOCS_COMPONENTS.md).

---

## Troubleshooting the build

| Symptom | Likely cause | Fix |
| :--- | :--- | :--- |
| `MSBuild.exe (Visual Studio 2022) not found` | Visual Studio 2022 or the C++ workload is not installed | Install **Desktop development with C++** with the `v143` toolset and Windows 11 SDK `10.0.26100.0` |
| MSBuild restore fails for `Microsoft.WindowsAppSDK.WinUI` | No access to NuGet, or `NuGet.config` was removed | Restore the repository's `NuGet.config` and check your network/proxy settings |
| `OpenWsaClient` fails on a warning | `/WX` is enabled for that project | Fix the warning; do not disable `/WX` in a pull request |
| `vswhere.exe` is missing | Visual Studio Installer was removed | Install Visual Studio 2022 or the Build Tools; the script also checks the four standard install paths |
| `build_proxy.ps1` cannot find `midl.exe` | No C++ environment | Install the Windows SDK and Visual Studio C++ workload; the script locates `vcvars64.bat` |
| `build_openwsa_sepolicy.py` fails in `secilc` | Wrong `--plat-ver`, or a mix of policy versions | Use the platform policy version that matches your extracted image (`33.0`, `34.0`, or `202404` for Android 15) |
| Kernel does not boot the guest | Missing Hyper-V, virtio, 9p, binderfs, or SELinux options | Start from `kernel/openwsa_x86_64.fragment`; see [Custom ROM guide](CUSTOM_ROM_GUIDE.md#requirements-for-a-bootable-custom-rom) |
| Boot image rejected by the bootloader | Kernel > 64 MiB, ramdisk > 32 MiB, or not header v3/v4 | Rebuild with a smaller kernel/ramdisk and validate with `openwsa_ota.py inspect-boot-img` |
| `--i18n-selftest` reports missing strings | A new entry has no translation in one or more languages | Add the missing `kEntries[]` translations, save as UTF-8 with BOM, rerun |
| `build_release_matrix.py` fails on a path | Default paths point at the author's machine | Update the runtime, GMS, boot, and output directories near the top of the script |

**Still stuck?** Open an issue at [github.com/Open-Source-WSA/Open-WSA-Next/issues](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) with the exact command, the full error output, your Visual Studio and SDK versions, and your Windows build. For security issues, follow [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md).

---

## Related guides

- [Architecture](ARCHITECTURE.md) — how the built components fit together
- [Flashing and recovery](FLASHING_AND_RECOVERY.md) — test your build safely with rollback
- [Custom ROM guide](CUSTOM_ROM_GUIDE.md) — package what you built
- [Source inventory](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SOURCE_INVENTORY.md) — modules, line counts, and build outputs
- [Documentation components](DOCS_COMPONENTS.md) — the HTML and CSS kit used on this page
- [PTPDA](PTPDA.md) — the documentation architecture every project Markdown file follows
- [Contributing](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) — coding rules and pull request expectations
