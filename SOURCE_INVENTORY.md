# Source code inventory

**How big is OpenWsa Next, and what is it made of?** This page is the factual inventory of the repository's original source code: modules, languages, build targets, and the content policy.

| | |
| :--- | :--- |
| **Repository** | https://github.com/Open-Source-WSA/OpenWsa-Next (`Apache-2.0`) |
| **Scope** | Host C++20/WinUI 3 stack and Android guest source, excluding `bin/`, `obj/`, `third_party/`, `local_nuget/`, and `backups/` |
| **Total original source** | **258 source files · 103,818 lines of code (LOC) · 4.28 MB plain text** |

## Module breakdown

| Module | Files | LOC | Responsibility | Representative files |
| :--- | ---: | ---: | :--- | :--- |
| Host · App (`src/App`) | 16 | 4,825 | `OpenWsaSettings.exe` entry, multi-tab shell, tray, single-instance, restart handoff, diagnostics | `App.cpp` (4,125) |
| Host · UI (`src/UI`) | 10 | 7,323 | WinUI 3 settings pages (Home/Apps/Widgets/System/Advanced/About), desktop App Box/floating launcher, Control Center | `DesktopWidgetWindow.cpp` (3,863), `UiTheme.h` (748), `AdvancedPage.cpp` (622) |
| Host · Backend (`src/Backend`) | 15 | 6,002 | Configuration, app list sync, silent APK install, SystemUI host bridge, COM communication | `CompatWsaBackend.cpp` (1,657), `SystemUiHostBridge.cpp` (1,345), `WsaAppsStore.cpp` (1,157) |
| Host · Client (`src/Client`) | 42 | 34,052 | `WsaClient.exe`: D3D11/DComp zero-rebuild live resize, boot splash and boot menu, TSF IME, Bluetooth/Wi-Fi/SystemUI bridges | `DisplayHost.cpp` (9,523), `RcmServer.cpp` (4,750), `BootSplashWindow.cpp` (4,402) |
| Host · DeviceHost (`src/DeviceHost`) | 7 | 3,660 | `OpenWsaDeviceHost.exe`: virtual display manager, gfxstream bridge, VirtioInput/Audio/Camera/Clipboard servers | `VirtualDisplayManager.cpp` (1,400), `DeviceHostIpcServer.cpp` (1,320), `DeviceHostMain.cpp` (353) |
| Host · Service (`src/Service`) | 28 | 10,976 | `WsaService.exe`: Hyper-V HCS VM lifecycle, VirtualBootloader, BCB, pause/resume | `VirtioFsEngine.cpp` (2,027), `HcsVmHost.cpp` (1,670), `VirtioPciTransport.cpp` (1,275) |
| Host · Recovery (`src/Recovery`) | 5 | 2,700 | `OpenWsaRecovery.exe`: Pixel-style bootloader, AOSP Recovery, fastbootd TCP flashing, one-click rollback | `RecoveryMain.cpp` (1,940), `RecoveryNetServer.cpp` (566) |
| Host · MediaProxy (`src/MediaProxy`) | 2 | 614 | `OpenWsaMediaProxy.exe`: host media codec proxy | `OpenWsaMediaProxy.cpp` (531) |
| Host · Proxy (`src/Proxy`) | 3 | 158 | `WsaProxy.dll`: COM interface proxy/stub | — |
| Host · Common (`src/Common`) | 18 | 5,109 | `OpenWsaI18n` (8 languages), dynamic brand icon, path resolution, IPC protocol, timezone sync | `RomFlasher.cpp` (1,259), `BootloaderState.cpp` (1,075), `OpenWsaBrandIcon.cpp` (953) |
| Host · GuestInit & T8Shim (`src/GuestInit`, `src/T8Shim`) | 8 | 1,347 | Host helper initialization and compatibility shims | `openwsa_init.c` (724), `WsaProxyShim.cpp` (194), `WSACodecsShim.cpp` (192) |
| Guest · OpenWsaSystemUI (`OpenWsaSystemUI`) | 21 | 6,748 | `SystemUIApp.apk`: Freeform shell window manager, theme/language/volume/SMTC/biometrics/privacy bridges | `OpenWsaSysUiBridge.java` (1,426), `OpenWsaKeyguardActivity.java` (1,249), `OpenWsaCoreChannels.java` (653) |
| Guest · SystemServer (`guest/framework`) | 12 | 921 | `openwsa-system_server.jar`: window launch size and freeform mode handling | `WsaLaunchParamsModifier.java` (268), `IWsaNotifications.java` (175) |
| Guest · HALs (`guest/hals`) | 16 | 10,585 | Android 15 custom hardware abstraction layers | `openwsa_camera_hal.c` (2,372), `openwsa_hwc2.c` (1,693), `openwsa_composer3_service.c` (1,292) |
| Guest · Init & Overlays (`guest/init`, `guest/overlays`) | 7 | 1,857 | Android boot scripts and system resource overlays | `openwsa_init.c` (660), `openwsa_ramdisk_init.c` (333), `openwsa_bridge_relay.c` (194) |
| Guest · Tools (`guest/tools`) | 4 | 233 | `openwsa_mount_shared` (VirtioFS `/sdcard/Windows` mounter) and native Android tools | — |
| Guest · Android Apps (`android`) | 1 | 1,784 | Android-side custom components such as `OpenWsaImeService` | `WsaBridge.java` (1,784) |
| Guest · SELinux Policy (`sepolicy`) | 10 | 2,216 | Android 15 custom SELinux policy rules | — |
| Kernel & Packaging (`kernel`, `packaging`, `scripts`, `tools`) | 33 | 2,708 | Linux 6.6 kernel configuration, MSIX packaging, build/deploy and operations scripts | — |
| **Total** | **258** | **103,818** | **Complete OpenWsa Next host + Android 15 guest stack** | — |

## Language breakdown

| Language / file type | Files | LOC | Share |
| :--- | ---: | ---: | ---: |
| C++ | 64 | 66,845 | 64.4% |
| C | 20 | 11,733 | 11.3% |
| Java | 34 | 9,453 | 9.1% |
| C/C++ Header | 67 | 8,221 | 7.9% |
| SELinux Policy | 8 | 2,032 | 2.0% |
| Python | 12 | 1,661 | 1.6% |
| Shell | 21 | 1,324 | 1.3% |
| PowerShell | 7 | 950 | 0.9% |
| MSBuild | 6 | 742 | 0.7% |
| XML / XAML | 6 | 486 | 0.5% |
| Win32 / Android RC | 5 | 151 | 0.1% |
| IDL | 3 | 142 | 0.1% |
| Markdown | 2 | 66 | 0.1% |
| Win32 DEF | 3 | 12 | 0.0% |

## Build targets and signed outputs

| Output | Source directory | Build tool | Signing (`CN=OpenWsa`, RSA-4096 / SHA-256) |
| :--- | :--- | :--- | :--- |
| `OpenWsaSettings.exe` | `src/App`, `src/UI`, `src/Backend`, `src/Common` | MSBuild v143 / WinUI 3 (Windows App SDK 2.7) | Signed + DigiCert RFC3161 timestamp |
| `WsaClient.exe` | `src/Client`, `src/Common` | MSBuild v143 / C++20 / D3D11 + DComp | Signed + DigiCert RFC3161 timestamp |
| `OpenWsaDeviceHost.exe` | `src/DeviceHost`, `src/Common` | MSBuild v143 / C++20 | Signed + DigiCert RFC3161 timestamp |
| `WsaService.exe` | `src/Service`, `src/Common` | MSBuild v143 / C++20 / HCS API | Signed + DigiCert RFC3161 timestamp |
| `OpenWsaRecovery.exe` | `src/Recovery`, `src/Common` | MSBuild v143 / C++20 / D2D1 + fastbootd | Signed + DigiCert RFC3161 timestamp |
| `OpenWsaMediaProxy.exe` | `src/MediaProxy` | MSBuild v143 / C++20 | Signed + DigiCert RFC3161 timestamp |
| `gfxstream_backend.dll` | `third_party/gfxstream` + custom patches | CMake / MSVC x64 | Signed + DigiCert RFC3161 timestamp |
| `WsaProxy.dll` | `src/Proxy` | MSBuild v143 / MIDL | Signed + DigiCert RFC3161 timestamp |
| `SystemUIApp.apk` | `OpenWsaSystemUI/` | javac / d8 / aapt2 / apksigner | Android 15 platform signature, deployed to `system_ext.vhdx` |
| `openwsa-system_server.jar` | `guest/framework/openwsa_system_server/` | javac / d8 | Deployed to `system.vhdx` (`/system/framework/`) |
| `openwsa_mount_shared` | `guest/tools/openwsa_mount_shared.c` | Android NDK / Clang x86_64 | Deployed to `system_ext.vhdx` (`/bin/`) |

## Repository content policy

- **Committed to Git:** source files and documentation only (no `.vhdx`, `.img`, `.pfx`, `.pdb`, `bin/`, `obj/`, `local_nuget/`).
- **Published as GitHub Releases:** release archives, `SHA256SUMS.txt`, and `OpenWsa.cer`.
- **Never committed or published:** self-signed code-signing private keys (`*.pfx`) and private key notes; these are listed in `.gitignore`.

## Related documents

- [Architecture](docs/ARCHITECTURE.md) — how these modules fit together
- [Building from source](docs/BUILDING.md) — build targets and toolchains
- [Contributing](CONTRIBUTING.md) — repository layout and coding rules
