# Contributing to OpenWsa Next

**Thank you for wanting to make OpenWsa Next better.** Bug fixes, new UI languages, graphics and windowing improvements, documentation updates, translations, and testing reports are all welcome — and you do not need to write C++ to make a real difference.

> [!TIP]
> **New contributor?** Pick something small first: fix a confusing sentence in the docs, add a hardware report to an existing issue, or run the [self-test and resize checklist](docs/GPU_COMPATIBILITY_PLAN.md#validation-checklist) on your GPU. Then read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and dive into the code.

---

## Ways to contribute

| I can… | Start here |
| :--- | :--- |
| **Report a bug** | Open an [issue](https://github.com/Open-Source-WSA/OpenWsa-Next/issues) with the bug report template (version, Windows build, GPU, steps, logs) |
| **Suggest a feature** | Open an [issue](https://github.com/Open-Source-WSA/OpenWsa-Next/issues) with the feature request template |
| **Test hardware** | Run OpenWsa Next on your GPU/CPU and report results in the relevant issue, especially AMD Radeon, Intel Arc, and mixed-DPI multi-monitor |
| **Improve documentation** | Edit Markdown under `docs/` or the READMEs; English is the source of truth — see [docs/i18n/README.md](docs/i18n/README.md) |
| **Translate** | Add or refresh a README translation, or help review one |
| **Write code** | Follow the build guide in [docs/BUILDING.md](docs/BUILDING.md) and the rules below |
| **Report a vulnerability** | Privately, per [SECURITY.md](SECURITY.md) — never in a public issue |

## Repository layout

| Directory | Language / stack | Responsibility |
| :--- | :--- | :--- |
| `src/App`, `src/UI`, `src/Backend` | C++20 / WinUI 3 (Windows App SDK 2.7) | `OpenWsaSettings.exe` — Settings UI, Desktop Widget, Control Center, APK Installer |
| `src/Client` | C++20 / D3D11 / DirectComposition | `WsaClient.exe` — DisplayHost live resize, boot splash and boot menu, TSF IME, SystemUI bridge, Bluetooth/Wi-Fi bridges |
| `src/DeviceHost` | C++20 / VirtioGPU / VirtioFS | `OpenWsaDeviceHost.exe` — virtual display manager, gfxstream host, IPC server |
| `src/Service` | C++20 / Hyper-V HCS / WFP | `WsaService.exe` — VM lifecycle, VirtualBootloader, HCN networking and WFP isolation |
| `src/Recovery` | C++20 / D2D1 / fastbootd TCP | `OpenWsaRecovery.exe` — bootloader, AOSP recovery, GUI/CLI flasher, rollback |
| `src/MediaProxy`, `src/Proxy` | C++20 / COM | `OpenWsaMediaProxy.exe`, `WsaProxy.dll` |
| `src/Common` | C++20 / Win32 | Shared `OpenWsaI18n` (8 languages), brand icons, IPC protocol, ROM flasher, bootloader state |
| `OpenWsaSystemUI/` | Java (Android 15 API 35) | `SystemUIApp.apk` — Freeform shell WM and host bridge (`:58532`) |
| `guest/framework/` | Java (Android 15 API 35) | `openwsa-system_server.jar`, notification classes — desktop windowing launch params |
| `guest/hals/`, `guest/tools/`, `guest/init/` | C / Android NDK | Hardware abstraction layers and `openwsa_mount_shared` (VirtioFS mounter) |
| `sepolicy/` | SELinux TE / CIL | Android 15 custom SELinux policies |
| `tools/`, `scripts/`, `packaging/`, `kernel/` | PowerShell, Python, XML, config | ROM/OTA tooling, installer and release matrix, MSIX manifest, kernel fragment |

For detailed per-module file and line counts, see [SOURCE_INVENTORY.md](SOURCE_INVENTORY.md).

## Building host binaries (Windows 11 x64)

**Prerequisites:**

- Visual Studio 2022 (or Build Tools 2022) with **Desktop development with C++** (`v143` toolset)
- Windows 11 SDK `10.0.26100.0`
- NuGet packages restored automatically via MSBuild (`Microsoft.WindowsAppSDK.WinUI`, `Microsoft.Windows.CppWinRT`)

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

See [docs/BUILDING.md](docs/BUILDING.md) for guest components, kernel configuration, localization, signing, and release packaging.

## Coding conventions

- **C++20**, `/W4` clean, zero warnings. `OpenWsaClient` builds with `/WX` — treat warnings as errors everywhere.
- Follow the style of the file you are editing: naming, error handling (`HRESULT` checks), logging via the existing loggers, and comment density.
- UI strings go through `OpenWsaI18n` — never hard-code user-facing English.
- New behavior that affects boot, flashing, or partitions must keep the rollback path working.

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

The v2.3.0 baseline is 243 UI strings × 8 languages = 1,944 verified translations.

## Documentation contributions

- **English is the source of truth** for all documentation. See [docs/README.md](docs/README.md) and [docs/i18n/README.md](docs/i18n/README.md).
- Update the English source **first**, then update affected translations in the same pull request when practical.
- Keep commands, paths, file names, and flags unchanged in translations.
- Verify every relative link resolves, and that facts match the source (ports, file names, package names, limits).
- Do not add upstream individual developer names to docs. See the attribution rules in [NOTICE](NOTICE).

## Pull request guidelines

- **Keep pull requests focused** and well tested. One topic per pull request is easier to review and revert.
- **Build cleanly** on Windows 11 x64 (`Release|x64`) with zero errors or warnings.
- **Test live** on OpenWsa Next when the change touches UI, rendering, input, audio, networking, or VM lifecycle — attach a screenshot or log snippet.
- **UI text changes** must update `src/Common/OpenWsaI18n.cpp` across all supported languages and pass `--i18n-selftest`.
- **Never commit** private signing keys (`.pfx`, `.key`), large binary images (`.vhdx`, `.img`, `.apk`, `.pdb`), or build outputs (`bin/`, `obj/`, `local_nuget/`).
- **Include diagnostics** (`%TEMP%\OpenWsaClient.log`, `%TEMP%\OpenWsaDeviceHost.log`, `C:\ProgramData\OpenWsaService\OpenWsaService.log`) when fixing startup, rendering, or VM lifecycle issues.

By contributing, you agree that your contributions are licensed under the **Apache License 2.0** ([LICENSE](LICENSE)), and you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

> [!WARNING]
> **Found a security vulnerability?** Do not open a public pull request or issue. Follow [SECURITY.md](SECURITY.md) instead.
