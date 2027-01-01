# Building from source

**This guide takes you from a clean checkout to built host binaries, guest components, a kernel configuration, and a release package.** It covers the Windows host build, the Android 15 guest build, localization, code signing, and release verification.

> [!TIP]
> **Just want to use OpenWsa Next?** You do not need to build anything. Download a package from [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) and follow [Installation](INSTALLATION.md).

**At a glance:**

| Part | Toolchain | Output |
| :--- | :--- | :--- |
| Host | Visual Studio 2022 (`v143`), Windows 11 SDK `10.0.26100.0`, MSBuild | `OpenWsaSettings.exe`, `WsaClient.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaService.exe`, `OpenWsaRecovery.exe`, `OpenWsaMediaProxy.exe`, `WsaProxy.dll` |
| Guest | JDK 17, Android SDK build-tools, Android NDK, WSL2/Linux image tools | `SystemUIApp.apk`, `openwsa-system_server.jar`, `openwsa-notifications.jar`, HALs, init and mount tools |
| Kernel | Linux 6.6 LTS + [`kernel/openwsa_x86_64.fragment`](../kernel/openwsa_x86_64.fragment) | `bzImage` packed into a standard Android boot image |
| Release | Python + PowerShell scripts | Release archives and `SHA256SUMS.txt` |

---

## Host prerequisites

- **Windows 11 x64**
- **Visual Studio 2022** or **Visual Studio 2022 Build Tools** with **Desktop development with C++** (`v143` toolset)
- **Windows 11 SDK `10.0.26100.0`**
- **NuGet** access for MSBuild restore (`Microsoft.WindowsAppSDK.WinUI`, `Microsoft.Windows.CppWinRT`)
- **PowerShell 7** or Windows PowerShell 5.1
- **Git**

## Build host binaries

The root [`build.ps1`](../build.ps1) script locates MSBuild through `vswhere` or standard Visual Studio 2022 install paths, then builds the six host projects in `Release|x64`:

```powershell
.\build.ps1
```

Or build individual projects:

```powershell
MSBuild.exe src\App\OpenWsaSettings.vcxproj          /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Service\OpenWsaService.vcxproj       /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\DeviceHost\OpenWsaDeviceHost.vcxproj /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Client\OpenWsaClient.vcxproj         /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\MediaProxy\OpenWsaMediaProxy.vcxproj /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Recovery\OpenWsaRecovery.vcxproj     /restore /p:Configuration=Release /p:Platform=x64
```

The COM proxy/stub DLL is built separately:

```powershell
.\src\Proxy\build_proxy.ps1
```

**Build rules:**

- `OpenWsaClient` builds treat warnings as errors (`/WX`). Keep every project `/W4` clean.
- Do not commit `bin/`, `obj/`, `.pdb`, NuGet caches, or `third_party/` outputs.
- Sign release binaries after building with your own code-signing certificate; never commit private keys.

## Build guest components

Guest components target **Android 15 (API 35), `x86_64`**. A typical environment includes:

- **JDK 17**
- **Android SDK build-tools** (`aapt2`, `d8`, `apksigner`)
- **Android NDK** (clang toolchain) for C/C++ HALs and helper tools
- **Linux/WSL2 tools** (`qemu-img`, `e2fsck`, `debugfs`, `zip`, `unzip`) for image assembly

### System UI APK

Source: [`OpenWsaSystemUI/`](../OpenWsaSystemUI) → `SystemUIApp.apk`.

Build with `javac` against Android 15 framework stubs, D8 for DEX, `aapt2` for resources, then sign with the platform key. The APK is deployed to `system_ext`.

### System-server and notification JARs

| Source | Target |
| :--- | :--- |
| [`guest/framework/openwsa_system_server/`](../guest/framework/openwsa_system_server) | `/system/framework/openwsa-system_server.jar` |
| [`guest/framework/openwsa_notifications/`](../guest/framework/openwsa_notifications) | `/system_ext/framework/openwsa-notifications.jar` |

Compile with Java 11 bytecode compatibility and D8 (`--min-api 35`), matching the Android 15 toolchain.

### HALs and init tools

| Source | Contents |
| :--- | :--- |
| [`guest/hals/`](../guest/hals) | Camera, composer3, gralloc5, mapper5, audio, GNSS, health, input, GSK, vsock JNI |
| [`guest/init/`](../guest/init) | OpenWsa first-stage ramdisk init, guest init, bridge relay, block symlinks |
| [`guest/tools/`](../guest/tools) | Shared-folder mount helper (`openwsa_mount_shared`), suspend blocker, virtio port helper |

Build with the Android NDK clang target for `x86_64`. Helper scripts in `guest/hals/` and `guest/init/` show the expected compile flags for each component.

### SELinux policy

Source: [`sepolicy/`](../sepolicy). The modular policy includes:

- `system_ext_wsa.cil`
- `system_ext_wsa_mapping_33_0.cil` (vendor API 33 mappings)
- `modules/` for OpenWsa types, HAL rules, platform filesystem, boot/misc rules
- `contexts/vendor_mac_permissions.xml`

Regenerate compiled policy artifacts with `sepolicy/build_openwsa_sepolicy.py` before assembling images.

### Deploying integration patches

Tools under [`tools/`](../tools) document the Android 15 baseline integration:

```powershell
.\tools\deploy_to_wsa.ps1
```

Android 15-specific resource remapping and hardware-composer patching scripts live in `tools/a15/`. The bridge build helpers (`tools/build_bridge.sh`, `assemble_bridge.sh`, `deploy_bridge.sh`, `install_bridge_smali.sh`, `update_bridge_jar.sh`) require a Linux environment with Android SDK tools and `smali`/`baksmali`.

## Kernel configuration

[`kernel/openwsa_x86_64.fragment`](../kernel/openwsa_x86_64.fragment) is applied on top of the Linux 6.6 LTS WSA Android base configuration. It enables Hyper-V devices, virtio GPU/net/vsock/console/input, 9p/VirtioFS, binderfs, SELinux, EROFS/ext4, and other requirements for running Android 15 in the OpenWsa VM.

To build a kernel:

1. Check out Linux **6.6 LTS** (Android common kernel branch).
2. Merge `kernel/openwsa_x86_64.fragment` into your `x86_64` configuration.
3. Build `bzImage` for `x86_64`.
4. Package it into a standard Android boot image (v3/v4, kernel ≤ 64 MiB, ramdisk ≤ 32 MiB) — `tools/ota/openwsa_ota.py make-boot-img` can build one for you.

For custom ROM work, see the [Custom ROM guide](CUSTOM_ROM_GUIDE.md).

## Translation and UI strings

Host UI localization lives in two files:

- [`src/Common/OpenWsaI18n.h`](../src/Common/OpenWsaI18n.h)
- [`src/Common/OpenWsaI18n.cpp`](../src/Common/OpenWsaI18n.cpp)

v2.3.0 ships **243 UI strings × 8 languages = 1,944 translations** with **0 missing** (English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español) plus **Follow Windows**.

To add a language:

1. Add the language enum entry in `OpenWsaI18n.h`.
2. Register the BCP-47 code in `TryParseLangCode()`, `LangToCode()`, `DetectSystemLang()`, and `GetLanguageOptions()`.
3. Add translations for every entry in `kEntries[]` and save the file as **UTF-8 with BOM**.
4. Add the matching `<Resource Language="…" />` entry in [`packaging/AppxManifest.OpenWsa.xml`](../packaging/AppxManifest.OpenWsa.xml).
5. Validate:

```powershell
OpenWsaSettings.exe --i18n-selftest --lang=xx-XX
```

The self-test must report **zero missing strings**.

Documentation translations live in the repository root (`README.<lang>.md`). See the [translation policy](i18n/README.md) and [Contributing](../CONTRIBUTING.md#adding-a-new-ui-language).

## Signing and packaging

Release packaging is driven by [`scripts/build_release_matrix.py`](../scripts/build_release_matrix.py). It expects prepared runtime, GMS, boot, and output directories configured near the top of the script; update those paths for your build machine before running.

Official v2.3.0 host binaries are signed with:

- **Subject:** `CN=OpenWsa`
- **Algorithm:** RSA-4096 / SHA-256
- **Thumbprint:** `BA9CDD33F937F4DC41C05C72512557AAD21499E6`
- **Timestamp:** DigiCert RFC3161 SHA-256
- **Valid until:** 2031-11-29

For your own builds, use your own certificate and update installation and security documentation accordingly. Never reuse or publish another project's private signing key.

## Release verification

Before publishing a release:

- [ ] Build every host project in `Release|x64` with zero warnings.
- [ ] Build all guest components and verify their architecture (`x86_64`).
- [ ] Verify host Authenticode signatures and timestamps.
- [ ] Compute SHA-256 for every archive and publish `SHA256SUMS.txt`.
- [ ] Confirm no private keys, VHDX/IMG/ZIP artifacts, or proprietary binaries are tracked by Git.
- [ ] Optionally run `scripts/Audit-ZeroClosedSource.ps1` to check the source tree for unexpected binaries.
- [ ] Update the [changelog](../CHANGELOG.md) and release notes.

## Related guides

- [Architecture](ARCHITECTURE.md) — how the built components fit together
- [Flashing and recovery](FLASHING_AND_RECOVERY.md) — test your build safely with rollback
- [Custom ROM guide](CUSTOM_ROM_GUIDE.md) — package what you built
- [Source inventory](../SOURCE_INVENTORY.md) — modules, line counts, and build outputs
- [Contributing](../CONTRIBUTING.md) — coding rules and pull request expectations
