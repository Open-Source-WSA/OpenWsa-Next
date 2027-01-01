# Changelog

**Every user-visible change to Open WSA Next, newest first.** For the full announcement with download sizes and the startup hotfix, see the [v2.3.0 release notes](RELEASE_NOTES_v2.3.0.md).

<p align="center">
  <img src="docs/assets/logo-animated.svg" width="104" height="104" alt="Animated Open WSA Next logo" />
</p>

**Jump to:** [v2.3.0](#v230-2026-11-29) · [Upgrading](#upgrading) · [Earlier versions](#earlier-versions)

| Version | Date | Headline |
| :--- | :--- | :--- |
| **v2.3.0** | 2026-11-29 | Smooth zero-rebuild live resize, 8-language UI + Follow Windows, one-click signed installer, 7-package release matrix |

---

## v2.3.0 (2026-11-29)

**Baseline:** Android 15 QPR2 (API 35, `x86_64`), Linux 6.6 LTS, C++20 / WinUI 3 host, 8 UI languages plus Follow Windows, signed host binaries, 7-package release matrix.

**At a glance:**

<table>
  <tr>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>current baseline</sub></td>
    <td align="center" width="25%"><h3>API 35</h3><sub>Android 15 QPR2 · x86_64</sub></td>
    <td align="center" width="25%"><h3>8 + 1</h3><sub>UI languages + Follow Windows</sub></td>
    <td align="center" width="25%"><h3>7</h3><sub>release packages</sub></td>
  </tr>
</table>

### Highlights

#### Smooth zero-rebuild live window resize

- Fixed per-app virtual displays (`EMU_display_N`) at full monitor resolution (`maxWidth × maxHeight`) on creation and eliminated display hot-plugs during resize (`0` hot-plugs across rapid resize stress tests).
- Upgraded `DisplayHost` to a monitor-ceiling DirectComposition swap chain (`IDCompositionVisual::SetClip`) with no `ResizeBuffers` allocation churn during drag and 40 Hz live reflow.
- Updated `OpenWsaShellManager` (`SystemUIApp.apk`) and `WsaLaunchParamsModifier` (`openwsa-system_server.jar`) to launch and resize per-app tasks cleanly in Android 15 Freeform mode from frame 0.
- Fixed the cold-boot single-HWND morph bounds mismatch that caused a bottom black strip or crop on first launch.

*Why it matters:* resizing an app window no longer hot-plugs a virtual display, so apps reflow in place instead of restarting. The technical walkthrough is in [docs/GPU_AND_DISPLAY.md § Why resizing never restarts the app](docs/GPU_AND_DISPLAY.md#why-resizing-never-restarts-the-app).

#### Multi-language support (8 languages + Follow Windows)

- Added the shared `OpenWsaI18n` engine with **243 UI strings across 8 languages (1,944 verified translations, 0 missing)** for `OpenWsaSettings.exe` and `WsaClient.exe`: 简体中文, 繁體中文, English, 日本語, 한국어, Deutsch, Français, Español, plus **Follow Windows (auto)**.
- Added a **Display Language** picker card to the **System** page with relaunch to the System tab and global search indexing.
- Added a WFP isolation allow rule for the internal SystemUI bridge port `58532`, so first-boot Windows → Android locale, Material You theme, volume, and bridge sync work under strict firewall isolation.

*Languages at a glance:*

| Code | Language | Picker name |
| :--- | :--- | :--- |
| `auto` | Follow Windows | Follow Windows (auto) |
| `zh-CN` | Simplified Chinese | 简体中文 |
| `zh-TW` | Traditional Chinese | 繁體中文 |
| `en-US` | English | English |
| `ja-JP` | Japanese | 日本語 |
| `ko-KR` | Korean | 한국어 |
| `de-DE` | German | Deutsch |
| `fr-FR` | French | Français |
| `es-ES` | Spanish | Español |

#### Release packaging, code signing, and clean-install polish

- Signed all host binaries (`WsaClient.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaMediaProxy.exe`, `WsaService.exe`, `OpenWsaSettings.exe`, `OpenWsaRecovery.exe`, `gfxstream_backend.dll`, `WsaProxy.dll`) with `CN=OpenWsa` (RSA-4096 / SHA-256) and DigiCert RFC3161 timestamps; PE `FileVersion = 2.3.0.0`.
- Added the one-click **`Run-Install.cmd` / `Install.ps1`** installer: trusts `OpenWsa.cer`, cleans stale HKCU COM overrides, enables sideloading, registers `AppxManifest.xml`, launches OpenWsa Settings, and boots Android Settings for zero-touch first-run app and icon sync.
- Built the **7-package release matrix** (`Stock`, `GMS`, `Magisk v31.1`, `GMS+Magisk v31.1`, standalone `Boot-Tools`, and Recovery-flashable `MinimalGMS` / `RemoveGMS` add-ons) with `SHA256SUMS.txt`.
- Added automatic first-boot **Magisk Manager v31.1** user-app installation on Magisk builds, preserving Hide/Repackage and self-update support.
- Renamed the Android device model from `GMS on x86_64` to **`OpenWsa`** across `system_ext`, `product`, and `vendor`.
- Replaced UI glyphs with native Windows 11 **`Segoe Fluent Icons`**.
- Added **GitHub Repository (Star)** and **Contribute / Feedback (Issues & PRs)** cards to the **About** page and a **Start OpenWsa** action button on the empty Apps state.

> [!NOTE]
> The device model name `OpenWsa`, the button label "Start OpenWsa", and the package identity `OpenWsa.AndroidSubsystem` are product identifiers from v2.3.0. The product's display name in documentation is **Open WSA Next**.

#### Stability and bug fixes

- Fixed `WsaService.exe` `0xc0000005` shutdown use-after-free by joining the post-exit BCB scan thread and unloading `hcsHost` before `CoUninitialize()`.
- Fixed dual-window concurrent resize crash and cross-window texture bleed via deferred ring-texture retirement (`retiredRingTextures_`) and per-display client target caches.
- Fixed VirtioFS `/sdcard/Windows` mount (`openwsa_mount_shared` now properly quotes comma-containing SELinux MLS contexts).
- Fixed Mouse4/Mouse5 double-fire, custom titlebar right/middle-click leak, FPS raw mouse capture cleanup and 360° edge recentering, `Alt+F4` / `Alt+Space` forwarding, and `Alt+Tab` stuck keys.
- Fixed portable desktop shortcut path resolution (`GetModuleFileNameW` fallback) and removed the legacy WSA Uninstall registry fallback on fresh installs.
- Added startup **Hotfix Patch 1** scripts: auto-seed missing `LocalCache` VHDXs, remove Intel-only `EnablePerfmonPmu` / `EnablePerfmonLbr` flags, and collect diagnostics.

**Bug fixes by symptom — quick index:**

| Symptom before v2.3.0 | Fix in v2.3.0 |
| :--- | :--- |
| Service crash (`0xc0000005`) on shutdown | Join the BCB scan thread; unload `hcsHost` before `CoUninitialize()` |
| Crash or texture bleed when resizing two windows at once | Deferred ring-texture retirement + per-display target caches |
| `/sdcard/Windows` missing | Quote comma-containing SELinux MLS contexts in `openwsa_mount_shared` |
| Mouse side buttons fire twice | Single-dispatch fix for Mouse4 / Mouse5 |
| Titlebar right/middle-click leaks to the app | Consume the click in the custom titlebar |
| `Alt+F4` / `Alt+Space` / `Alt+Tab` misbehave in Android apps | Forward the keys; release stuck Alt/Tab state |
| Desktop shortcut breaks in a moved folder | `GetModuleFileNameW` fallback for path resolution |
| Startup error `0x80070002` on fresh machines | `Install.ps1` seeds `LocalCache` VHDX files (plus Hotfix Patch 1) |
| Startup error `0xC0350005` on AMD / some Intel CPUs | Service omits Intel-only `EnablePerfmonPmu` / `EnablePerfmonLbr` (plus Hotfix Patch 1) |

### Packaging and files

| File | Size | Contents |
| :--- | ---: | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | 1304.6 MB | Host binaries, Android 15 QPR2, stock boot, no GMS, no Magisk |
| `OpenWSA-v2.3.0-GMS-x64.zip` | 1304.7 MB | Same + Minimal GMS, stock boot |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | 1304.8 MB | Same + pre-patched Magisk v31.1 boot, no GMS |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | 1304.9 MB | Minimal GMS + Magisk v31.1 boot |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | 100.9 MB | `stock_boot.img`, `magisk_v31.1_patched_boot.img`, boot VHDX files, kernel |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | 529.2 MB | Recovery add-on: add Minimal GMS to Stock |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | 529.2 MB | Recovery add-on: remove GMS, restore clean no-GMS |

> [!IMPORTANT]
> **Release status:** the v2.3.0 archives are being prepared for upload to the [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page of the new repository. Package names, sizes, and hotfix hashes are published in the [v2.3.0 release notes](RELEASE_NOTES_v2.3.0.md).

### Upgrading

See [Installation § Updating](docs/INSTALLATION.md#updating). If you have an initial v2.3.0 archive, apply **Hotfix Patch 1** as described in the [v2.3.0 release notes](RELEASE_NOTES_v2.3.0.md) or download the current archive.

**Hotfix Patch 1 hashes** (from the release notes):

| File | SHA-256 |
| :--- | :--- |
| `OpenWSA-v2.3.0-Hotfix-Patch1.zip` | `2C8D9E8A61B5375767390E25CCAB35C5F6A8E7B5D67993587FE154FE51C0365A` |
| `Fix-OpenWsa-Startup.ps1` | `7CD999BF003624054E297D3A233E671DF5C00824A242B521874573B95A05F8CC` |

---

## Earlier versions

Earlier release history is available on the [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page. The [GPU compatibility plan](docs/GPU_COMPATIBILITY_PLAN.md) records graphics fixes from the v1.9.x series:

| Version | Graphics / stability highlight |
| :--- | :--- |
| `v1.9.4` | Synchronized Vulkan submit/free with a `shared_mutex` |
| `v1.9.5` | Fixed GOB padding and KMT external-memory handling for allocations under 512 px |
| `v1.9.6` | Fixed an NVIDIA `nvoglv64.dll` use-after-free by retiring fences before device teardown |
| `v1.9.7` | Enabled D3D11 multithread protection; fixed Key 0 handling and added `ReleaseAllGlKey0ForVulkan` |
| `v1.9.8` | Fixed Chrome `SurfaceView` blank frames, scoped keyed-mutex handling, and display key alignment |

For the detailed tracking of those older graphics fixes, see [docs/GPU_COMPATIBILITY_PLAN.md](docs/GPU_COMPATIBILITY_PLAN.md).

---

## How this changelog is written

- **Newest first.** Each released version gets a heading `## vX.Y.Z (YYYY-MM-DD)`.
- **User-visible changes only.** Internal refactors that do not change behavior are noted only when they fix a crash or a measurable performance problem.
- **Every fix names the symptom.** A reader should be able to search for the error code or the behavior they saw.
- **Release notes carry the download details.** Sizes, hashes, and hotfix instructions live in the matching `RELEASE_NOTES_vX.Y.Z.md` file.
- **Planned work is not listed here.** Roadmap items are marked as planned in the [README](README.md#roadmap) and in the relevant guide.

**Related:** [Release notes v2.3.0](RELEASE_NOTES_v2.3.0.md) · [Documentation hub](docs/README.md) · [Contributing](CONTRIBUTING.md) · [PTPDA](docs/PTPDA.md)
