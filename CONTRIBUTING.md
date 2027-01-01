# Contributing to OpenWsa Next

Thank you for your interest in contributing to **OpenWsa Next**. Bug fixes, new UI languages, graphics and windowing improvements, documentation updates, and testing reports are all welcome.

## Repository layout

| Directory | Language / stack | Responsibility |
| :--- | :--- | :--- |
| `src/App`, `src/UI`, `src/Backend` | C++20 / WinUI 3 (Windows App SDK 2.7) | `OpenWsaSettings.exe` — Settings UI, Desktop Widget, Control Center, APK Installer |
| `src/Client` | C++20 / D3D11 / DirectComposition | `WsaClient.exe` — DisplayHost live resize, BootSplash, TSF IME, SystemUI bridge |
| `src/DeviceHost` | C++20 / VirtioGPU / VirtioFS | `OpenWsaDeviceHost.exe` — Virtual display manager, gfxstream host, IPC server |
| `src/Service` | C++20 / Hyper-V HCS / WFP | `WsaService.exe` — VM lifecycle, VirtualBootloader, HCN networking and WFP isolation |
| `src/Recovery` | C++20 / D2D1 / fastbootd TCP | `OpenWsaRecovery.exe` — Bootloader, AOSP Recovery, GUI/CLI flasher and rollback |
| `src/Common` | C++20 / Win32 | Shared `OpenWsaI18n` (8 languages), brand icons, IPC protocol, ROM flasher |
| `OpenWsaSystemUI/` | Java (Android 15 API 35) | `SystemUIApp.apk` — Freeform shell WM and host bridge (`:58532`) |
| `guest/framework/` | Java (Android 15 API 35) | `openwsa-system_server.jar` — desktop windowing launch params |
| `guest/hals/`, `guest/tools/`, `guest/init/` | C / Android NDK | Hardware abstraction layers and `openwsa_mount_shared` (VirtioFS mounter) |
| `sepolicy/` | SELinux TE / CIL | Android 15 custom SELinux policies |

For detailed per-module file and line counts, see [SOURCE_INVENTORY.md](SOURCE_INVENTORY.md).

## Building host binaries (Windows 11 x64)

### Prerequisites

- Visual Studio 2022 (or Build Tools 2022) with **Desktop development with C++** (`v143` toolset)
- Windows 11 SDK `10.0.26100.0`
- NuGet packages restored automatically via MSBuild (`Microsoft.WindowsAppSDK.WinUI`, `Microsoft.Windows.CppWinRT`)

### Build commands

```powershell
# Build all host projects (Release|x64)
.\build.ps1

# Or build individual projects
MSBuild.exe src\App\OpenWsaSettings.vcxproj      /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Client\OpenWsaClient.vcxproj     /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Service\OpenWsaService.vcxproj   /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\DeviceHost\OpenWsaDeviceHost.vcxproj /restore /p:Configuration=Release /p:Platform=x64
MSBuild.exe src\Recovery\OpenWsaRecovery.vcxproj /restore /p:Configuration=Release /p:Platform=x64
```

See [docs/BUILDING.md](docs/BUILDING.md) for guest components, kernel configuration, and release packaging.

## Adding a new UI language

All Windows host UI localization lives in two files:

- `src/Common/OpenWsaI18n.h`
- `src/Common/OpenWsaI18n.cpp`

Steps to add a language (for example `pt-BR`, `ru-RU`, `vi-VN`):

1. Add the enum value to `openwsa::i18n::Lang` in `OpenWsaI18n.h`.
2. Add the BCP-47 parser rule in `TryParseLangCode()`, `LangToCode()`, `DetectSystemLang()`, and the picker entry in `GetLanguageOptions()` in `OpenWsaI18n.cpp`.
3. Add translations for all entries in `kEntries[]` and save `OpenWsaI18n.cpp` as **UTF-8 with BOM**.
4. Add `<Resource Language="xx-xx" />` to `packaging/AppxManifest.OpenWsa.xml`.
5. Run the built-in self-test and verify zero missing translations:

   ```powershell
   OpenWsaSettings.exe --i18n-selftest --lang=xx-XX
   ```

## Documentation contributions

- English is the source-of-truth language for all documentation. See [docs/README.md](docs/README.md) and [docs/i18n/README.md](docs/i18n/README.md).
- Update the English source first, then update affected translations in the same pull request when practical.
- Keep commands, paths, and flags unchanged in translations.

## Pull request guidelines

- Keep pull requests focused and well tested. Compile with `/W4` clean and zero warnings; `OpenWsaClient` builds with `/WX`.
- Never commit private signing keys (`.pfx`, `.key`), large binary images (`.vhdx`, `.img`, `.apk`, `.pdb`), or build caches (`bin/`, `obj/`).
- Include screenshots or logs when fixing UI, rendering, or VM lifecycle issues.
- Follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- All contributions are licensed under the **Apache License 2.0**.
- For security vulnerabilities, follow [SECURITY.md](SECURITY.md) instead of opening a public pull request or issue.
