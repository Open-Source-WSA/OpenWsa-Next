# OpenWsa Next documentation

This directory contains the official documentation for **OpenWsa Next**.

## Language policy

- **English is the default and source-of-truth language** for all documentation.
- Translated copies of the main README are available at the repository root:
  - [English](../README.md)
  - [हिन्दी](../README.hi.md)
  - [简体中文](../README.zh-CN.md)
  - [Español](../README.es.md)
- Translations are maintained on a best-effort basis. If a translated page conflicts with the English page, the English page is authoritative.
- See [i18n policy](i18n/README.md) for adding or maintaining translations.

## Getting started

| Guide | Audience | What it covers |
| :--- | :--- | :--- |
| [Installation](INSTALLATION.md) | Users | Requirements, first install, updates, uninstall, first-run behavior |
| [FAQ and troubleshooting](FAQ.md) | Users | Common startup, GPU, Magisk, Play Store, and performance issues |

## Using OpenWsa Next

| Guide | Audience | What it covers |
| :--- | :--- | :--- |
| [Flashing and recovery](FLASHING_AND_RECOVERY.md) | Users, ROM builders | Bootloader, AOSP recovery, `fastbootd`, rollback, flashing boot/add-ons |
| [Custom ROM guide](CUSTOM_ROM_GUIDE.md) | ROM builders | `openwsa-rom-v1` manifest, partition images, packaging, flashing |
| [GPU and display](GPU_AND_DISPLAY.md) | Users, graphics developers | Rendering pipeline, multi-GPU selection, live resize, driver troubleshooting |
| [Networking and bridges](NETWORKING_AND_BRIDGES.md) | Users, integrators | WFP isolation, LAN toggle, shared folders, Bluetooth and Wi-Fi host bridges |

## Development and reference

| Guide | Audience | What it covers |
| :--- | :--- | :--- |
| [Architecture](ARCHITECTURE.md) | Developers | Host and guest components, VM stack, storage, security, repository layout |
| [Building from source](BUILDING.md) | Developers | Host MSBuild, guest tools, translation, kernel, signing, release packaging |
| [Source inventory](../SOURCE_INVENTORY.md) | Developers | Repository module and language statistics |
| [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md) | Graphics developers | Shipped Vulkan/D3D11 fixes, open GPU issues, validation checklist |
| [Bluetooth and Wi-Fi bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) | Integrators | Shared Bluetooth proxy, Wi-Fi mirroring, bidirectional networking design |
| [Contributing](../CONTRIBUTING.md) | Contributors | Workflow, coding rules, localization, pull requests |
| [Security policy](../SECURITY.md) | Everyone | Code signing, default network isolation, vulnerability reporting |
| [Third-party licenses](../THIRD_PARTY_LICENSES.md) | Everyone | License and trademark compliance |
| [Translation policy](i18n/README.md) | Translators | Language policy and adding documentation translations |

## Command conventions

- Commands are shown for **Windows PowerShell** unless noted otherwise.
- `OpenWsa*` in commands refers to the extracted release folder. Adjust the path if you extracted it elsewhere.
- The current source baseline and package version is **v2.3.0**.
