<div align="center">

<img src="docs/assets/openwsa-logo.png" width="128" height="128" alt="OpenWsa Next logo" />

# OpenWsa Next

**面向 Windows 11 的开源 Android 15 子系统**  
OpenWsa 项目的社区维护延续版本。

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Android](https://img.shields.io/badge/Android-15%20QPR2%20(API%2035)-3DDC84.svg)](#)
[![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)](#)
[![Platform](https://img.shields.io/badge/Windows-11%20x64%20(WinUI%203)-0078D4.svg)](#)
[![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Auto-8A2BE2.svg)](#)
[![Status](https://img.shields.io/badge/Status-Active-2ea44f.svg)](https://github.com/Open-Source-WSA/OpenWsa-Next/pulls)

**语言：** [English](README.md) · [हिन्दी](README.hi.md) · **简体中文** · [Español](README.es.md)

</div>

---

## 概览

**OpenWsa Next** 让你在 Windows 11 电脑上以普通、可调整大小的桌面窗口运行 Android 应用，与你的 Windows 应用并排使用。

从技术上讲，它是一个独立、开源的 **Android 15 QPR2（API 35）** 子系统，面向 **Windows 11 x64**。它基于轻量级 Hyper-V 虚拟机运行 Android，并将 Android 应用以原生 Windows 桌面窗口的形式呈现。

**初次使用？** 请阅读[简明指南](docs/START_HERE.md) —— 用通俗语言说明 OpenWsa Next 是什么、该选哪个下载包、日常操作、安全事项和常见术语，无需开发背景也能看懂。

项目由以下部分组成：

- 从零构建的 **C++20 / WinUI 3** 宿主机程序栈
- 直接调用 **Hyper-V HCS** 管理虚拟机
- **Linux 6.6 LTS** 客户机内核
- 通过 Direct3D 11、ANGLE 与 Vulkan 实现零拷贝、多 GPU 渲染
- 内置 Bootloader、Recovery 与 `fastbootd`
- 深度集成 Windows 11 的输入、音频、显示、存储、通知、生物识别与剪贴板

OpenWsa Next 由 **[ITS Engineer](https://github.com/itsengineer)** 在 **[Open-Source-WSA](https://github.com/Open-Source-WSA)** 组织下开发与维护。

## 核心特性

- **丝滑的实时窗口缩放** — 每个应用的显示画面按显示器上限创建，并通过 DirectComposition 裁剪；缩放窗口不会热插拔显示器，也不会重启 Android Activity。缩放过程中 Android Freeform 会实时重排。
- **多 GPU 选择** — 可选择高性能（独显）、节能（核显）或指定 GPU。渲染在 D3D11、ANGLE 与 Vulkan 之间使用 WDDM 2.0+ NT 句柄零拷贝路径。
- **灵活的虚拟机生命周期** — *按需运行*（空闲时自动关闭）、*部分运行*（HCS 暂停并即时恢复）以及*持续运行*。
- **多语言界面** — 支持八种语言（English、简体中文、繁體中文、日本語、한국어、Deutsch、Français、Español）以及**跟随 Windows**，首次启动时同步 Android 区域设置。
- **内置 Bootloader、AOSP Recovery 与 `fastbootd`** — 可通过图形界面、`fastboot` 或 ADB sideload 刷入 `boot.img`、恢复备份或安装可在 Recovery 中刷入的附加组件。
- **Windows 集成**
  - 桌面小组件、应用盒子与悬浮边缘启动器，支持拖入 APK 安装
  - VirtioFS 共享文件夹（`/sdcard/Windows` ↔ Windows 用户文件夹）
  - Windows Hello 生物识别桥接（指纹、人脸、PIN）
  - 系统媒体传输控件（SMTC）、任务栏音量同步、飞行模式同步、Material You 强调色与主题同步
  - 实时隐私指示器与原生 Windows TSF 输入法（`OpenWsaImeService`）
  - 默认启用严格的 Windows Filtering Platform（WFP）网络隔离，可按需开启局域网访问
- **内置 OTA/ROM 工具链** — 动态 VHDX 转换、启动镜像检查/创建，以及 `openwsa-rom-v1` 自定义 ROM 打包。

## 发布包

当前基线版本为 **v2.3.0**。发布包位于仓库的 [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) 页面。

| 发布包 | 说明 |
| :--- | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | 无 GMS，原厂启动镜像 —— 最纯净的 AOSP 风格配置 |
| `OpenWSA-v2.3.0-GMS-x64.zip` | 最小化 GMS（Play Store、Play 服务、GSF）与原厂启动镜像 |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | 无 GMS，预修补 Magisk v31.1 启动镜像；首次启动时安装 Magisk Manager |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | 最小化 GMS 与预修补 Magisk v31.1 |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | 独立的 `stock_boot.img`、`magisk_v31.1_patched_boot.img`、VHDX 文件与 Linux 6.6 内核 |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | 可在 Recovery 中刷入的附加组件，为原厂配置添加最小化 GMS |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | 可在 Recovery 中刷入的附加组件，恢复无 GMS 配置 |

请使用对应的 `SHA256SUMS.txt` 校验每个下载文件。

## 系统要求

| 组件 | 最低配置 | 推荐配置 |
| :--- | :--- | :--- |
| **操作系统** | Windows 11 x64，内部版本 22000（22H2）或更高 | Windows 11 23H2、24H2 或 26H2 x64 |
| **CPU** | 支持 Intel VT-x 或 AMD-V 的 64 位 x86_64 | 支持硬件虚拟化的 4 核 8 线程及以上 |
| **虚拟化** | 已启用虚拟机平台 / Hyper-V | 在固件与 Windows 中启用虚拟机平台和 Hyper-V |
| **内存** | 8 GB（分配 2–4 GB 给 OpenWsa Next） | 16 GB 或以上（分配 4–6 GB） |
| **GPU** | 支持 Direct3D 11 / WDDM 2.0+ | 配备最新驱动的 NVIDIA/AMD 独立显卡或现代 Intel 核显 |
| **存储** | 6 GB 可用空间（强烈建议 SSD） | NVMe 或 SATA SSD 上 15 GB 或更多 |

> **平台支持：** 当前宿主机程序仅支持 **Windows 11 x64**。暂不支持 ARM64 Windows、32 位 Windows 和 Windows 10。

## 快速开始

1. 从 [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) 下载所需发布包，并校验其 SHA-256。
2. 将压缩包解压到**固定文件夹**（例如 `D:\OpenWSA`）。安装后不要移动或重命名。
3. 运行 **`Run-Install.cmd`** 并同意管理员权限提示。安装程序会信任内置签名证书、启用旁加载、注册应用包、初始化可写 VHDX 文件，并启动 OpenWsa Next 与 Android 设置以完成首次设置。
4. 有关首次使用建议、更新和彻底卸载，请参阅[安装指南](docs/INSTALLATION.md)。

> **Magisk 版本：** 安装 Magisk 修补的启动镜像时，请勿重新锁定 Bootloader。Zygisk 默认关闭；请在 Magisk → 设置 → Zygisk 中启用，然后重启子系统。

## 兼容性说明

- **仅支持 x64 宿主机** — ARM 应用（`arm64-v8a` 与 `armeabi-v7a`）在发布包中通过二进制翻译运行。带有严格反模拟器、反作弊或 ARM 内核检测的应用可能无法运行。
- **GPU 覆盖范围** — 多 GPU 零拷贝渲染已在 Intel UHD + NVIDIA GeForce 硬件上验证。AMD Radeon、Intel Arc 及较旧的 WDDM 驱动测试较少；如果 Vulkan 渲染出现异常，请在 **高级 → 桥接与共享 → Vulkan 驱动 → 无** 切换为 OpenGL ES，并附日志反馈问题。
- **内存与 WSL2** — 在 8–12 GB 内存的设备上，运行 Android 时请避免同时运行占用较高的 WSL2 负载；两者共享 Hyper-V 内存。
- **Play Integrity 与 DRM** — 最小化 GMS 提供 Play Store 与 Play 服务，但虚拟机中无法保证硬件级 Play Integrity 与 Widevine L1。
- **代码签名** — 宿主机二进制使用项目证书签名并带有时间戳。首次下载时 Windows SmartScreen 可能提示警告；安装程序会信任内置证书。
- **固定安装路径** — 安装后移动解压目录可能破坏应用包注册与快捷方式。如需移动，请在新位置重新运行 `Run-Install.cmd`。

## 文档

| 文档 | 内容 |
| :--- | :--- |
| [从这里开始](docs/START_HERE.md) | 简明指南：这是什么、如何选择下载包、日常操作、安全说明、术语表 |
| [文档索引](docs/README.md) | 完整指南地图与语言政策 |
| [安装](docs/INSTALLATION.md) | 系统要求、安装、更新与卸载 |
| [架构](docs/ARCHITECTURE.md) | 宿主机与客户机组件、虚拟机栈与数据流 |
| [从源码构建](docs/BUILDING.md) | 宿主机、客户机、内核、签名与发布构建 |
| [刷机与 Recovery](docs/FLASHING_AND_RECOVERY.md) | Bootloader、Recovery、`fastbootd` 与回滚 |
| [自定义 ROM 指南](docs/CUSTOM_ROM_GUIDE.md) | `openwsa-rom-v1` 包格式与工具 |
| [GPU 与显示](docs/GPU_AND_DISPLAY.md) | 渲染管线、多 GPU 与故障排查 |
| [网络与桥接](docs/NETWORKING_AND_BRIDGES.md) | WFP 隔离、共享文件夹、蓝牙与 Wi-Fi 桥接 |
| [常见问题与故障排查](docs/FAQ.md) | 常见问题与解决方法 |

## 路线图

- 将 **LineageOS**（Android 17 与 18）移植到 OpenWsa 虚拟硬件约定，并通过 GitHub Actions 发布构建。
- 改进 AMD Radeon 与 Intel Arc 兼容性，测试多显示器混合 DPI 配置。
- 扩展蓝牙、摄像头、手柄与按键映射支持。
- 增加自动化 CI 与发布构建。
- 在未来的主要版本中评估 **ARM64 Windows** 宿主机支持。

## 贡献与安全

欢迎贡献。提交 Pull Request 前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，并遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。安全问题请按照 [SECURITY.md](SECURITY.md) 中的私下报告流程处理。

## 维护者

**ITS Engineer**（[@itsengineer](https://github.com/itsengineer)）  
组织：[Open-Source-WSA](https://github.com/Open-Source-WSA)

## 免责声明与许可证

OpenWsa Next 是一个独立的开源项目，**与 Microsoft Corporation、Google LLC 或 Intel Corporation 无附属、认可或赞助关系**。Windows、Android、Google Play、Linux、Intel、Magisk 等商标归其各自所有者所有。

本仓库中的原创源代码采用 **Apache License 2.0** 授权（见 [LICENSE](LICENSE)）。第三方组件，包括 Linux 6.6 LTS 内核（GPL-2.0-only）、Magisk（GPL-3.0-only，仅包含在 Magisk 发布包中）以及发布存档中的可选专有二进制文件，仍受其各自许可证约束。详见 [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) 与 [NOTICE](NOTICE)。
