# OpenWsa Next documentation

Welcome to the official documentation for **OpenWsa Next** — an open-source **Android 15** subsystem for **Windows 11 x64** that runs Android apps in normal desktop windows.

## New here? Start with the plain-language guide

If you are not a developer, or you simply want to know what OpenWsa Next is and whether it is right for you, begin with:

- **[Start here: OpenWsa Next in plain language](START_HERE.md)** — what it is, what you need, which download to pick, daily tasks, safety, and a glossary of common words.

## Language policy

- **English is the default and source-of-truth language** for all documentation.
- Translated copies of the main README are available at the repository root:
  - [English](../README.md)
  - [हिन्दी](../README.hi.md)
  - [简体中文](../README.zh-CN.md)
  - [Español](../README.es.md)
- Translations are maintained on a best-effort basis. If a translated page conflicts with the English page, the English page is authoritative.
- See [i18n policy](i18n/README.md) for adding or maintaining translations.

## Documentation map

### For everyone

| Guide | What it covers |
| :--- | :--- |
| [Start here](START_HERE.md) | Plain-language introduction, download chooser, daily tasks, safety, glossary |
| [Installation](INSTALLATION.md) | Requirements, first install, updates, clean uninstall, first-run behavior |
| [FAQ and troubleshooting](FAQ.md) | Common startup, GPU, Magisk, Play Store, networking, and performance issues |
| [Flashing and recovery](FLASHING_AND_RECOVERY.md) | Bootloader, AOSP recovery, `fastbootd`, rollback, flashing boot images and add-ons |
| [Third-party licenses](../THIRD_PARTY_LICENSES.md) | License and trademark compliance |
| [Security policy](../SECURITY.md) | Code signing, default network isolation, private vulnerability reporting |

### For power users and ROM builders

| Guide | What it covers |
| :--- | :--- |
| [Custom ROM guide](CUSTOM_ROM_GUIDE.md) | `openwsa-rom-v1` manifest, partition images, packaging, and flashing |
| [GPU and display](GPU_AND_DISPLAY.md) | Rendering pipeline, multi-GPU selection, live resize, driver troubleshooting |
| [Networking and bridges](NETWORKING_AND_BRIDGES.md) | WFP isolation, LAN toggle, shared folders, Bluetooth and Wi-Fi host bridges |
| [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md) | Shipped Vulkan/D3D11 fixes, open GPU issues, validation checklist |
| [Bluetooth and Wi-Fi bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) | Shared Bluetooth proxy, Wi-Fi mirroring, bidirectional networking design |

### For developers and contributors

| Guide | What it covers |
| :--- | :--- |
| [Architecture](ARCHITECTURE.md) | Host and guest components, VM stack, storage, security model, repository layout |
| [Building from source](BUILDING.md) | Host MSBuild, guest tools, kernel configuration, signing, release packaging |
| [Source inventory](../SOURCE_INVENTORY.md) | Repository module and language statistics |
| [Contributing](../CONTRIBUTING.md) | Workflow, coding rules, localization, pull requests |
| [Code of conduct](../CODE_OF_CONDUCT.md) | Community standards |
| [Translation policy](i18n/README.md) | Language policy and adding documentation translations |

## Command conventions

- Commands are shown for **Windows PowerShell** unless noted otherwise.
- `OpenWsa*` in commands refers to the extracted release folder. Adjust the path if you extracted it elsewhere.
- The current source baseline and package version is **v2.3.0**.
