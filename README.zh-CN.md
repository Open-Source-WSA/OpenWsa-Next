<div align="center">

<img src="docs/assets/openwsa-logo.png" width="112" height="112" alt="OpenWsa Next logo" />

# OpenWsa Next

**Android 应用，原生 Windows 窗口。**

一个面向 **Windows 11 x64** 的独立开源 **Android 15 QPR2 (API 35)** 子系统 —— 在可自由调整大小的桌面窗口中运行 Android 应用，与你的 Windows 应用并排使用。

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Android](https://img.shields.io/badge/Android-15%20QPR2%20(API%2035)-3DDC84.svg)](#)
[![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)](#)
[![Platform](https://img.shields.io/badge/Windows-11%20x64%20(WinUI%203)-0078D4.svg)](#)
[![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Follow%20Windows-8A2BE2.svg)](#)
[![Baseline](https://img.shields.io/badge/Baseline-v2.3.0-22c55e.svg)](RELEASE_NOTES_v2.3.0.md)

**语言：** [English](README.md) · [हिन्दी](README.hi.md) · **简体中文** · [Español](README.es.md)

<img src="docs/assets/docs-hero.svg" alt="OpenWsa Next —— 基于 Android 15 QPR2、Linux 6.6 LTS 与 C++20 / WinUI 3 宿主，在原生可调整大小的 Windows 桌面窗口中运行 Android 应用" width="100%" />

</div>

> [!TIP]
> **第一次使用？请先阅读[通俗指南](docs/START_HERE.md)。** 它用不要求开发者背景的语言说明 OpenWsa Next 是什么、该下载哪个安装包、如何安装、日常怎么用、安全注意事项，以及所有你可能不熟悉的术语。

---

## OpenWsa Next 是什么？

**OpenWsa Next 让你在 Windows 11 电脑上，以普通、可调整大小的桌面窗口运行 Android 应用。**

每个 Android 应用都拥有自己的 Windows 窗口：带标题栏、任务栏按钮，支持 Alt+Tab。你可以把窗口拖到任意大小、移到不同显示器、用 Windows 键盘复制粘贴，同时继续使用 Windows 桌面。

在底层，一台轻量的 **Hyper-V 虚拟机**在 **Linux 6.6 LTS** 内核上运行 **Android 15 QPR2**。从零编写的 **C++20 / WinUI 3** 宿主栈负责窗口、图形、音频、设备、网络策略以及虚拟机本身，并把 Android 融入 Windows，让它更像你桌面的一部分，而不是窗口里的手机屏幕。

> [!NOTE]
> OpenWsa Next 是一个独立的社区项目，**与 Microsoft Corporation、Google LLC 或 Intel Corporation 没有关联、也未获其认可或赞助**。参见[许可证与免责声明](README.md#license-and-disclaimer)。

## 为什么选择 OpenWsa Next？

| 不同之处 | 对你意味着什么 |
| :--- | :--- |
| **真正的 Windows 窗口，实时调整大小** | 每个应用的显示区域按显示器最大尺寸创建，并通过 DirectComposition 裁剪到窗口边界。拖动窗口边缘时，Android 会原地重新排布应用内容 —— 没有显示器热插拔，没有 Activity 重启，也没有黑屏闪烁。 |
| **开放的宿主栈** | Windows 端二进制、Android 集成代码、引导加载器、恢复环境以及发布工具链全部以 Apache-2.0 在公开环境下开发，不依赖专有的 Microsoft 宿主。 |
| **你的 GPU，你做主** | 可选择高性能（独立显卡）、节能（集成显卡）或指定适配器。渲染通过 WDDM 2.0+ NT 句柄在 Direct3D 11、ANGLE 与 Vulkan 之间走零拷贝路径；驱动出问题时还可回退到 OpenGL ES。 |
| **Windows 原生集成** | 共享文件夹、剪贴板、通知、系统媒体控制、任务栏音量、Windows Hello 生物识别、原生 TSF 输入法，以及跟随 Windows 的 Material You 主题。 |
| **默认保护隐私** | 严格的 Windows Filtering Platform 隔离让 Android 无法访问宿主或局域网，除非你主动开启“本地网络访问”。Google 服务和 Root 都是可选的独立安装包。 |
| **内置恢复与 ROM 刷写** | 虚拟引导加载器、AOSP 恢复环境和 `fastbootd` 都是产品的一部分 —— 刷入启动镜像、安装恢复模式附加包，甚至写入完整的自定义 ROM，并自动保留回滚快照。 |
| **你的设备，你做主** | 内置 OTA 与 ROM 工具（`openwsa-rom-v1`）、动态 VHDX 转换、启动镜像检查，以及为移植其他 Android 系统而记录的虚拟硬件约定。 |

## 功能亮点

### 像 Windows 应用一样的桌面体验
- **每个应用独立成窗**：自由窗口缩放、贴靠、Alt+Tab，以及每个窗口各自的任务栏按钮。
- **零重建实时缩放**：窗口大小变化时显示区域保持不变，Android Freeform 持续重新排布内容。
- **桌面小组件、App Box 与悬浮边缘启动器**，支持拖放安装 APK。
- **内置 APK 安装器**：双击 APK、拖到窗口上，或在 OpenWsa 设置中安装。
- **VirtioFS 共享文件夹**：Android 在 `/sdcard/Windows` 看到你的 Windows 用户文件夹，无需复制磁盘镜像。
- **原生 Windows TSF 文本输入**、输入法组合与硬件键盘支持。

### 真正用上你硬件的图形栈
- **多 GPU 选择**：高性能、节能或指定适配器。
- **Direct3D 11 + ANGLE + Vulkan** 渲染，通过 `virtio-gpu` 使用 **gfxstream**。
- **显示器上限交换链**：用 DirectComposition 与 `IDCompositionVisual::SetClip` 呈现 —— 流畅实时缩放的核心。
- 当 Vulkan 设为 **None** 时，通过 ANGLE 回退到 **OpenGL ES**。
- **多显示器支持**，包括混合 DPI 配置（取决于硬件，欢迎反馈）。

### Windows 集成
- **Windows Hello 生物识别桥**：指纹、人脸与 PIN。
- **通知与系统媒体传输控制 (SMTC)**、任务栏音量同步、飞行模式同步，以及 Material You 强调色与主题同步。
- **实时隐私指示器**、剪贴板共享、摄像头与音频桥接，以及运行在 vsock（`22510` 与 `22511`）上的宿主蓝牙与 Wi-Fi 桥。
- **默认严格 WFP 网络隔离**，并提供可选的**本地网络访问**开关。

### 生命周期与控制
- **三种虚拟机生命周期模式**：*按需*（空闲时关闭）、*部分运行*（HCS 暂停并可即时恢复）与*持续运行*。
- **八种界面语言加“跟随 Windows”**：English、简体中文、繁體中文、日本語、한국어、Deutsch、Français、Español，首次启动时同步到 Android 区域设置。
- **OpenWsa 设置**：包含应用、小组件、系统、高级与关于页面，以及全局搜索。

### 恢复、ROM 与高级工具
- **虚拟引导加载器**：Pixel 风格启动菜单与锁定/解锁状态。
- **AOSP 恢复环境**：本地更新、ADB sideload、回滚与恢复原厂启动镜像。
- **`fastbootd`**：通过 TCP 端口 `5554` 刷写分区。
- 写入任何分区之前自动生成**回滚快照**。
- **`openwsa-rom-v1`** 自定义 ROM 包、动态 VHDX 转换、启动镜像检查与制作，以及干净的 Bootloader Control Block 镜像。
- **七包发布矩阵**：Stock、GMS、Magisk、GMS + Magisk、Boot-Tools，以及两个恢复模式附加包。

## 适合谁？

| 你是…… | OpenWsa Next 提供…… |
| :--- | :--- |
| **只想在电脑上用 Android 应用的人** | 有向导的 Windows 安装程序、安装包选择建议，以及像普通 Windows 程序一样工作的应用。从[从这里开始](docs/START_HERE.md)读起。 |
| **高级用户或折腾爱好者** | GPU 选择、网络隔离控制、虚拟机生命周期模式、`127.0.0.1:58526` 上的 ADB、共享文件夹以及内置恢复环境。 |
| **ROM 构建者** | 有文档的虚拟硬件约定、`openwsa-rom-v1` 安装包、启动镜像与 VHDX 工具，以及带回滚保护的刷写流程。参见[自定义 ROM 指南](docs/CUSTOM_ROM_GUIDE.md)。 |
| **开发者或贡献者** | 清晰的宿主/客户机架构、直接的 MSBuild 与 NDK 工作流，以及欢迎你提交第一个 Pull Request 的社区。从[架构](docs/ARCHITECTURE.md)和[贡献指南](CONTRIBUTING.md)开始。 |

## 快速开始

1. **检查系统要求。** 你需要 Windows 11 x64（内部版本 22000 或更高）并启用虚拟化。参见[系统要求](README.md#system-requirements)。
2. 从 [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) **下载安装包**，并用 `SHA256SUMS.txt` 校验。
3. **解压到固定文件夹**（例如 `D:\OpenWSA`），然后运行 **`Run-Install.cmd`** 并同意管理员权限提示。
4. **等待首次启动**（一到三分钟）。Android 设置会打开，应用与图标自动同步，随后即可安装 APK。

> [!IMPORTANT]
> **Magisk 版本：** 安装了 Magisk 补丁启动镜像时，切勿重新锁定引导加载器。Zygisk 默认关闭；如需使用，请在 Magisk → 设置 → Zygisk 中开启并重启 OpenWsa Next。

校验命令、首次使用建议、更新与彻底卸载步骤见[安装指南](docs/INSTALLATION.md)。

## 选择安装包

当前基线为 **v2.3.0**。所有安装包都发布在 [Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases) 页面，并附带 `SHA256SUMS.txt`。

| 安装包 | Google 服务 | Root（Magisk v31.1） | 最适合 |
| :--- | :---: | :---: | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | — | — | 不含 Google 服务、无 Root 的纯净 AOSP 风格配置 |
| `OpenWSA-v2.3.0-GMS-x64.zip` | 精简版 | — | **大多数人** —— 带 Play 商店与 Play 服务，无 Root |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | — | 是 | 需要 Root 但不需要 Google 服务的高级用户 |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | 精简版 | 是 | 同时需要 Google 服务与 Root 的高级用户 |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | — | 两个镜像 | 用于手动修复的 `stock_boot.img`、`magisk_v31.1_patched_boot.img`、VHDX 文件与 Linux 6.6 内核 |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | 添加 GMS | — | 通过恢复模式为 Stock 安装添加 Google 服务 |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | 移除 GMS | — | 通过恢复模式把 GMS 安装恢复为无 GMS 配置 |

- **GMS** 指 Google Mobile Services：Google Play 商店、Google Play 服务与 Google 服务框架。这里只是最小集合，并非完整的 Google 体验。
- **Magisk** 是面向高级用户的可选 Root 方案。如果你并不特别需要 Root，请选择不含 Magisk 的版本。
- **拿不定主意？** 阅读[该选哪个下载？](docs/START_HERE.md#which-download-should-i-choose)或 [FAQ](docs/FAQ.md#which-package-should-i-install)。

## 系统要求

| 组件 | 最低要求 | 推荐配置 |
| :--- | :--- | :--- |
| **操作系统** | Windows 11 x64，内部版本 22000 (22H2) 或更高 | Windows 11 23H2、24H2 或 26H2 x64 |
| **CPU** | 支持 Intel VT-x 或 AMD-V 的 64 位 x86_64 | 4 核以上 / 8 线程以上，支持硬件虚拟化 |
| **虚拟化** | 已启用虚拟机平台或 Hyper-V | 固件与 Windows 中均已启用虚拟机平台和 Hyper-V |
| **内存** | 8 GB（为 OpenWsa Next 分配 2–4 GB） | 16 GB 或更多（分配 4–6 GB） |
| **GPU** | 支持 Direct3D 11 / WDDM 2.0+，驱动保持最新 | 独立 NVIDIA/AMD 显卡或较新的 Intel 集成显卡 |
| **存储** | 6 GB 可用空间（强烈建议 SSD） | NVMe 或 SATA SSD 上 15 GB 或更多 |

> [!WARNING]
> **仅支持 Windows 11 x64。** 当前宿主栈不支持 Windows 10、32 位 Windows 与 ARM64 Windows 宿主。ARM64 宿主支持已列入路线图；ARM Android 应用通过 x86_64 客户机内的二进制翻译运行。

在 PowerShell 中检查虚拟化是否就绪：

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

## 文档中心

| 我是…… | 从这里开始 | 接着阅读 |
| :--- | :--- | :--- |
| **新用户** | [从这里开始](docs/START_HERE.md) | [安装](docs/INSTALLATION.md) · [FAQ](docs/FAQ.md) · [术语表](docs/GLOSSARY.md) |
| **高级用户或 ROM 构建者** | [刷写与恢复](docs/FLASHING_AND_RECOVERY.md) | [自定义 ROM 指南](docs/CUSTOM_ROM_GUIDE.md) · [GPU 与显示](docs/GPU_AND_DISPLAY.md) · [网络与桥接](docs/NETWORKING_AND_BRIDGES.md) |
| **开发者** | [架构](docs/ARCHITECTURE.md) | [从源码构建](docs/BUILDING.md) · [源码清单](SOURCE_INVENTORY.md) · [贡献指南](CONTRIBUTING.md) |
| **贡献者或译者** | [贡献指南](CONTRIBUTING.md) | [翻译政策](docs/i18n/README.md) · [行为准则](CODE_OF_CONDUCT.md) |

- **完整文档地图：** [docs/README.md](docs/README.md)
- **图示概览：** [系统架构](docs/assets/architecture.svg) · [启动流程](docs/assets/boot-flow.svg) · [显示管线](docs/assets/display-pipeline.svg) · [刷写与恢复](docs/assets/recovery-flow.svg)
- **交互式文档门户：** [docs/index.html](docs/index.html)（由 GitHub Pages 从此文件夹提供）
- **发布说明与历史：** [RELEASE_NOTES_v2.3.0.md](RELEASE_NOTES_v2.3.0.md) · [CHANGELOG.md](CHANGELOG.md)

## 兼容性说明

- **x64 客户机与 ARM 翻译** —— Android 以 `x86_64` 运行；`arm64-v8a` 与 `armeabi-v7a` 应用在发布包中通过二进制翻译运行。带有严格反模拟器、反作弊或 ARM 内核检测的应用可能拒绝运行。
- **GPU 覆盖** —— 多 GPU 零拷贝渲染已在 Intel UHD + NVIDIA GeForce 硬件上验证。AMD Radeon、Intel Arc 与较旧的 WDDM 驱动测试较少。如果 Vulkan 导致画面异常，请在 **高级 → 桥接与共享 → Vulkan 驱动** 中选择 **None**，改用 ANGLE 的 OpenGL ES，并附带日志反馈问题。
- **内存与 WSL2** —— 在 8–12 GB 的机器上，运行 Android 时请避免同时运行高负载 WSL2；两者共享 Hyper-V 内存。
- **Play Integrity 与 DRM** —— 精简 GMS 提供 Play 商店与 Play 服务，但在虚拟机中无法保证硬件级 Play Integrity 与 Widevine L1。
- **代码签名** —— 官方宿主二进制经过 Authenticode 签名并带时间戳。首次下载时 Windows SmartScreen 可能提示警告；安装程序会信任随包附带的证书。参见 [SECURITY.md](SECURITY.md)。
- **固定安装路径** —— 安装后移动解压文件夹可能导致包注册和快捷方式失效。如果移动了位置，请在新位置重新运行 `Run-Install.cmd`。

## 路线图

- 将 **LineageOS**（Android 17 与 18）移植到 OpenWsa 虚拟硬件约定，并通过 GitHub Actions 发布构建。
- 改进 AMD Radeon 与 Intel Arc 兼容性，测试多显示器混合 DPI 配置。
- 扩展蓝牙、摄像头、游戏手柄与按键映射支持，并完成客户机端蓝牙与 Wi-Fi 桥接集成。
- 添加自动化 CI 与可复现的发布构建。
- 在未来的大版本中评估 **ARM64 Windows** 宿主支持。

## 社区、安全与贡献

- **欢迎贡献** —— 代码、文档、翻译、测试报告与硬件反馈。请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，并遵守[行为准则](CODE_OF_CONDUCT.md)。
- **发现了 Bug？** 请提交 [issue](https://github.com/Open-Source-WSA/OpenWsa-Next/issues)，附上 Windows 版本、GPU、安装包类型、复现步骤与日志。
- **安全漏洞？** 请通过 [GitHub Security Advisories](https://github.com/Open-Source-WSA/OpenWsa-Next/security/advisories/new) 私下报告，切勿为漏洞提交公开 issue。参见 [SECURITY.md](SECURITY.md)。
- **翻译** —— 文档先以英文撰写；README 翻译保存在仓库根目录。参见[翻译政策](docs/i18n/README.md)。

## 维护者

**ITS Engineer** ([@itsengineer](https://github.com/itsengineer))  
组织：[Open-Source-WSA](https://github.com/Open-Source-WSA)

## 许可证与免责声明

OpenWsa Next 是一个独立的开源项目，**与 Microsoft Corporation、Google LLC 或 Intel Corporation 没有关联，也未获其认可或赞助**。Windows、Android、Google Play、Linux、Intel、Magisk 等商标归各自所有者所有。

本仓库的原创源代码以 **Apache License 2.0** 授权（参见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)）。第三方组件 —— 包括 Linux 6.6 LTS 内核（GPL-2.0-only）、Magisk（GPL-3.0-only，仅随 Magisk 发布包提供）以及发布包中可选专有二进制 —— 仍受各自的许可证约束。参见 [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)。
