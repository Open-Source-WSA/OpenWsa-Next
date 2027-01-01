# Changelog

**Every user-visible change to OpenWsa Next, newest first.** For the full announcement with download sizes and the startup hotfix, see the [v2.3.0 release notes](RELEASE_NOTES_v2.3.0.md).

## v2.3.0 (2026-11-29)

**Baseline:** Android 15 QPR2 (API 35, `x86_64`), Linux 6.6 LTS, C++20 / WinUI 3 host, 8 UI languages plus Follow Windows, signed host binaries, 7-package release matrix.

### Highlights

#### Smooth zero-rebuild live window resize

- Fixed per-app virtual displays (`EMU_display_N`) at full monitor resolution (`maxWidth × maxHeight`) on creation and eliminated display hot-plugs during resize (`0` hot-plugs across rapid resize stress tests).
- Upgraded `DisplayHost` to a monitor-ceiling DirectComposition swap chain (`IDCompositionVisual::SetClip`) with no `ResizeBuffers` allocation churn during drag and 40 Hz live reflow.
- Updated `OpenWsaShellManager` (`SystemUIApp.apk`) and `WsaLaunchParamsModifier` (`openwsa-system_server.jar`) to launch and resize per-app tasks cleanly in Android 15 Freeform mode from frame 0.
- Fixed the cold-boot single-HWND morph bounds mismatch that caused a bottom black strip or crop on first launch.

#### Multi-language support (8 languages + Follow Windows)

- Added the shared `OpenWsaI18n` engine with **243 UI strings across 8 languages (1,944 verified translations, 0 missing)** for `OpenWsaSettings.exe` and `WsaClient.exe`: 简体中文, 繁體中文, English, 日本語, 한국어, Deutsch, Français, Español, plus **Follow Windows (auto)**.
- Added a **Display Language** picker card to the **System** page with relaunch to the System tab and global search indexing.
- Added a WFP isolation allow rule for the internal SystemUI bridge port `58532`, so first-boot Windows → Android locale, Material You theme, volume, and bridge sync work under strict firewall isolation.

#### Release packaging, code signing, and clean-install polish

- Signed all host binaries (`WsaClient.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaMediaProxy.exe`, `WsaService.exe`, `OpenWsaSettings.exe`, `OpenWsaRecovery.exe`, `gfxstream_backend.dll`, `WsaProxy.dll`) with `CN=OpenWsa` (RSA-4096 / SHA-256) and DigiCert RFC3161 timestamps; PE `FileVersion = 2.3.0.0`.
- Added the one-click **`Run-Install.cmd` / `Install.ps1`** installer: trusts `OpenWsa.cer`, cleans stale HKCU COM overrides, enables sideloading, registers `AppxManifest.xml`, launches OpenWsa Settings, and boots Android Settings for zero-touch first-run app and icon sync.
- Built the **7-package release matrix** (`Stock`, `GMS`, `Magisk v31.1`, `GMS+Magisk v31.1`, standalone `Boot-Tools`, and Recovery-flashable `MinimalGMS` / `RemoveGMS` add-ons) with `SHA256SUMS.txt`.
- Added automatic first-boot **Magisk Manager v31.1** user-app installation on Magisk builds, preserving Hide/Repackage and self-update support.
- Renamed the Android device model from `GMS on x86_64` to **`OpenWsa`** across `system_ext`, `product`, and `vendor`.
- Replaced UI glyphs with native Windows 11 **`Segoe Fluent Icons`**.
- Added **GitHub Repository (Star)** and **Contribute / Feedback (Issues & PRs)** cards to the **About** page and a **Start OpenWsa** action button on the empty Apps state.

#### Stability and bug fixes

- Fixed `WsaService.exe` `0xc0000005` shutdown use-after-free by joining the post-exit BCB scan thread and unloading `hcsHost` before `CoUninitialize()`.
- Fixed dual-window concurrent resize crash and cross-window texture bleed via deferred ring-texture retirement (`retiredRingTextures_`) and per-display client target caches.
- Fixed VirtioFS `/sdcard/Windows` mount (`openwsa_mount_shared` now properly quotes comma-containing SELinux MLS contexts).
- Fixed Mouse4/Mouse5 double-fire, custom titlebar right/middle-click leak, FPS raw mouse capture cleanup and 360° edge recentering, `Alt+F4` / `Alt+Space` forwarding, and `Alt+Tab` stuck keys.
- Fixed portable desktop shortcut path resolution (`GetModuleFileNameW` fallback) and removed the legacy WSA Uninstall registry fallback on fresh installs.
- Added startup **Hotfix Patch 1** scripts: auto-seed missing `LocalCache` VHDXs, remove Intel-only `EnablePerfmonPmu` / `EnablePerfmonLbr` flags, and collect diagnostics.

### Upgrading

See [Installation § Updating](docs/INSTALLATION.md#updating). If you have an initial v2.3.0 archive, apply **Hotfix Patch 1** as described in the [v2.3.0 release notes](RELEASE_NOTES_v2.3.0.md) or download the current archive.

## Earlier versions

Earlier release history is available on the [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) page. The [GPU compatibility plan](docs/GPU_COMPATIBILITY_PLAN.md) records graphics fixes from the v1.9.x series.
