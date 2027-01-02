<a id="readme-top"></a>

<div align="center">

<img src="docs/assets/docs-hero.svg" alt="Open WSA Next 主视觉横幅：左侧是当前动画标识，右侧是逐字打出的标题 Open WSA Next 和标语 Android apps, native Windows windows" width="100%" />

# Open WSA Next

**Android 应用，原生 Windows 窗口。**

面向 **Windows 11 x64** 的独立开源 **Android 15 QPR2 (API 35)** 子系统，也是 Microsoft 已停止支持的 Windows Subsystem for Android (WSA) 的社区构建替代方案——每个 Android 应用都运行在真正的、可调整大小的桌面窗口中，与你的 Windows 应用并排使用。

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
![Android](https://img.shields.io/badge/Android-15%20QPR2%20%28API%2035%29-3DDC84.svg)
![Kernel](https://img.shields.io/badge/Linux-6.6%20LTS-FCC624.svg)
![Platform](https://img.shields.io/badge/Windows-11%20x64%20%28WinUI%203%29-0078D4.svg)
![Host](https://img.shields.io/badge/Host-C%2B%2B20%20%C2%B7%20WinUI%203%20%C2%B7%20DirectComposition-7C3AED.svg)
[![Baseline](https://img.shields.io/badge/Baseline-v2.3.0-22c55e.svg)](RELEASE_NOTES_v2.3.0.md)
[![Docs site](https://img.shields.io/badge/Docs-open--source--wsa.github.io-2dd4bf.svg)](https://open-source-wsa.github.io/Open-WSA-Next/)
![UI languages](https://img.shields.io/badge/UI%20languages-8%20%2B%20Follow%20Windows-8A2BE2.svg)
![README languages](https://img.shields.io/badge/README-4%20languages-F59E0B.svg)

**语言：** [English](README.md) · [हिन्दी](README.hi.md) · **简体中文** · [Español](README.es.md)

**浏览文档 »** [从这里开始](docs/START_HERE.md) · [安装](docs/INSTALLATION.md) · [架构](docs/ARCHITECTURE.md) · [构建](docs/BUILDING.md)
**发现缺陷？** [报告缺陷](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) · **有想法？** [请求新功能](https://github.com/Open-Source-WSA/Open-WSA-Next/issues)

</div>

> [!TIP]
> **初次接触？请先阅读[通俗指南](docs/START_HERE.md)。** 它用平实的语言说明 Open WSA Next 是什么、该选哪个下载、如何安装、日常任务、安全性以及你可能不熟悉的每个术语——不需要开发背景。全部指南的地图见[文档中心](docs/README.md)。

---

<details>
<summary><strong>目录</strong></summary>

- [关于本项目](#关于本项目)
  - [Open WSA Next 是什么？](#open-wsa-next-是什么)
  - [为什么选择 Open WSA Next？](#为什么选择-open-wsa-next)
  - [它适合谁？](#它适合谁)
  - [功能亮点](#功能亮点)
  - [视觉导览](#视觉导览)
  - [技术栈](#技术栈)
- [快速开始](#快速开始)
  - [系统要求](#系统要求)
  - [选择安装包](#选择安装包)
  - [下载与校验](#下载与校验)
  - [四步安装](#四步安装)
  - [首次启动](#首次启动)
  - [验证签名](#验证签名)
- [使用指南](#使用指南)
  - [日常任务](#日常任务)
  - [开发者快速导航](#开发者快速导航)
  - [端口与端点](#端口与端点)
  - [代码展示](#代码展示)
- [文档中心](#文档中心)
  - [Markdown 中的 HTML 和 CSS](#markdown-中的-html-和-css)
- [兼容性说明](#兼容性说明)
- [路线图](#路线图)
- [参与贡献](#参与贡献)
- [安全](#安全)
- [许可证](#许可证)
- [联系方式](#联系方式)
- [致谢](#致谢)

</details>

---

## 关于本项目

### Open WSA Next 是什么？

**Open WSA Next 是 Microsoft Windows Subsystem for Android (WSA) 的开源替代方案：让你在 Windows 11 电脑上以普通、可调整大小的桌面窗口运行 Android 应用。**

每个 Android 应用都有自己的 Windows 窗口，带标题栏、任务栏按钮并支持 Alt+Tab。你可以把它拖成任意大小、移到另一台显示器、用 Windows 键盘复制粘贴，同时继续在 Windows 桌面上工作。

在底层，一台轻量的 **Hyper-V 虚拟机**在 **Linux 6.6 LTS** 内核上运行 **Android 15 QPR2**。从零编写的 **C++20 / WinUI 3** 宿主栈负责窗口、图形、音频、设备、网络策略和虚拟机本身，再把 Android 融入 Windows，让它像桌面的一部分，而不是窗口里的手机屏幕。

| 层次 | 它是什么 | 位置 |
| :--- | :--- | :--- |
| **Windows 宿主** | 五个协作进程加共享库：设置、桌面窗口、设备虚拟化、虚拟机生命周期和恢复 | `src/` |
| **虚拟机边界** | 一组小而固定的通道：`virtio-gpu` + gfxstream、HvSocket、VirtioFS / 9p、HCN + WFP、用于 ADB 和 fastbootd 的回环 TCP | [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md#the-vm-boundary-channels) |
| **Android 客户机** | Android 15 QPR2 (API 35)、`x86_64`，带自定义 HAL、Freeform 壳层窗口管理器、init 工具和 SELinux 策略 | `OpenWsaSystemUI/`, `guest/`, `android/`, `sepolicy/`, `kernel/` |

> [!NOTE]
> Open WSA Next 是一个独立的社区项目，**与 Microsoft Corporation、Google LLC 或 Intel Corporation 无关联、未获其认可或赞助**。参见[许可证](#许可证)。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 为什么选择 Open WSA Next？

Microsoft 已于 2025 年 3 月停止支持 Windows Subsystem for Android (WSA)。Open WSA Next 是面向 Windows 11 x64 的独立开源 WSA 替代方案：它不包含 Microsoft 的闭源宿主，目标平台是 Android 15 QPR2 而非 Android 13。社区 WSA 重打包（如 WSABuilds 和 MagiskOnWSA）是为 Microsoft 的 WSA 镜像添加 Google 服务或 Root；消费级 Android 模拟器（如 BlueStacks、LDPlayer 和 Google Play Games on PC）通常是闭源的，并且更侧重游戏；Linux Android 运行时（如 Waydroid 和 Anbox）则需要 Linux 桌面。下表如实比较各自的定位。

| | 官方 WSA（Microsoft） | 社区 WSA 重打包 | Android 模拟器 | Linux Android 运行时 | **Open WSA Next** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **宿主栈** | 闭源 Microsoft 宿主（2025 年 3 月停止支持） | 底层仍是 Microsoft 闭源宿主 | 专有模拟器引擎 | Linux 容器 / Wayland 宿主 | **Apache-2.0 下从零编写的开放 C++20 宿主** |
| **Android 基线** | Android 13 | 随重打包而异 | 随厂商而异 | 随镜像而异 | **Linux 6.6 LTS 上的 Android 15 QPR2 (API 35)** |
| **窗口模型** | 每应用独立窗口 | 每应用独立窗口 | 一个大模拟器窗口（多开） | 独立 Wayland 窗口 | **每应用独立窗口，零重建实时调整大小** |
| **显卡** | 选择有限 | 选择有限 | 虚拟化 GPU | 宿主 GPU 直通 | **高性能、节能或指定适配器；ANGLE 回退** |
| **隐私默认值** | Microsoft 遥测与服务 | 取决于重打包 | 常捆绑商店与广告 | 宿主网络 | **默认用 WFP 隔离宿主和局域网；局域网需手动开启** |
| **Root 与 Google 服务** | 用户不可选 | 预置在重打包中 | 捆绑或侧载 | 可获取 Root | **独立的 Stock、GMS、Magisk 和 GMS+Magisk 包** |
| **恢复与 ROM** | 无 | 通常无 | 仅厂商工具 | 在 Linux 上刷写镜像 | **内置引导加载程序、AOSP Recovery、`fastbootd`、回滚快照、`openwsa-rom-v1`** |
| **最适合** | 留在 Windows 11 的用户 | 想要 Microsoft 宿主的用户 | 带反作弊的游戏 | Linux 桌面用户 | **想要开放、Windows 原生 Android 窗口的用户** |

**差异在哪里，对你意味着什么：**

| 差异 | 对你的意义 |
| :--- | :--- |
| **真正的 Windows 窗口，实时调整大小** | 每个应用的虚拟显示按显示器最大尺寸创建，并用 DirectComposition 裁剪到窗口。拖动窗口边缘时 Android 就地重排应用——没有显示热插拔、没有 Activity 重启、没有黑屏帧。 |
| **开放的宿主栈** | Windows 端二进制、Android 集成代码、引导加载程序、恢复环境和发布工具全部以 Apache-2.0 公开开发，不需要任何专有的 Microsoft 宿主。 |
| **你的显卡，你做主** | 可选高性能（独显）、节能（核显）或指定适配器。渲染通过 WDDM 2.0+ NT 句柄在 Direct3D 11、ANGLE 和 Vulkan 之间走零拷贝路径，驱动异常时回退到 OpenGL ES。 |
| **Windows 原生集成** | 共享文件夹、剪贴板、通知、系统媒体控制、任务栏音量、Windows Hello 生物识别、原生 TSF 输入法，以及跟随 Windows 的 Material You 主题。 |
| **默认隐私** | 严格的 Windows 过滤平台隔离会阻止 Android 访问宿主机或局域网，除非你明确开启“本地网络访问”。Google 服务和 Root 都是可选安装包。 |
| **内置恢复与 ROM 刷写** | 虚拟引导加载程序、AOSP recovery 和 `fastbootd` 都是产品的一部分——可刷写 boot 镜像、安装 Recovery 附加包，或写入完整自定义 ROM，并自动创建回滚快照。 |
| **你的设备，你的规则** | 内置 OTA 与 ROM 工具（`openwsa-rom-v1`）、动态 VHDX 转换、boot 镜像检查，以及用于移植其他 Android 系统的虚拟硬件契约文档。 |

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 它适合谁？

| 你是…… | Open WSA Next 给你…… |
| :--- | :--- |
| **只想在电脑上用 Android 应用的人** | 引导式 Windows 安装程序、安装包选择器，以及行为像普通 Windows 程序的应用。从[从这里开始](docs/START_HERE.md)读起。 |
| **高级用户或折腾党** | GPU 选择、网络隔离控制、虚拟机生命周期模式、`127.0.0.1:58526` 上的 ADB、共享文件夹和内置恢复。 |
| **ROM 构建者** | 有文档的虚拟硬件契约、`openwsa-rom-v1` 安装包、boot 镜像与 VHDX 工具，以及带回滚的安全刷写。参见[自定义 ROM 指南](docs/CUSTOM_ROM_GUIDE.md)。 |
| **开发者或贡献者** | 清晰的宿主/客户机架构、朴素的 MSBuild 与 NDK 工作流，以及友好的首个 Pull Request 环境。从[架构](docs/ARCHITECTURE.md)和[贡献指南](CONTRIBUTING.md)开始。 |
| **译者或作者** | 英文优先的文档、成文的[翻译政策](docs/i18n/README.md)、可复用的[文档组件库](docs/DOCS_COMPONENTS.md)，以及四种持续维护的 README 语言。 |

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 功能亮点

| | 功能 | 作用 |
| :---: | :--- | :--- |
| 🪟 | **每应用桌面窗口** | 每个应用在自己的窗口中打开，支持自由调整大小、贴靠、Alt+Tab 和任务栏条目。 |
| ↔️ | **零重建实时调整大小** | 虚拟显示只在创建时按显示器上限建立；调整窗口只移动 DirectComposition 裁剪矩形，Android Freeform 以约 40 Hz 就地重排。 |
| 🎮 | **多 GPU 选择** | 高性能、节能或指定适配器，通过 WDDM NT 句柄在 Vulkan、ANGLE 与 Direct3D 11 之间零拷贝。 |
| 🧩 | **内置 APK 安装器** | 双击 APK、拖到 OpenWsa 窗口上，或从 OpenWsa Settings 安装；应用和图标会同步回 Windows。 |
| 📁 | **VirtioFS 共享文件夹** | Android 在 `/sdcard/Windows` 看到你的 Windows 用户文件夹；不会复制磁盘镜像。 |
| ⌨️ | **原生 TSF 文本输入** | Windows 打字、输入法组合和硬件键盘处理直接进入 Android 文本框。 |
| 🔔 | **Windows 集成** | 通知、系统媒体传输控制（SMTC）、任务栏音量、飞行模式同步、Material You 强调色与主题同步、Windows Hello 提示和实时隐私指示器。 |
| 🛡️ | **默认隐私** | 严格的 WFP 隔离阻断宿主和局域网流量，仅放行 DNS 与内部 SystemUI 桥；**本地网络访问**是显式开关。 |
| 🔵 | **蓝牙与 Wi-Fi 桥** | 基于 HvSocket 的宿主 JSON-RPC 桥：vsock `22510`（蓝牙）与 `22511`（Wi-Fi，严格只读）。 |
| 🔄 | **三种虚拟机生命周期模式** | *按需*（需要时启动、空闲时停止）、*部分运行*（HCS 暂停、即时恢复）和*持续运行*。 |
| 🧰 | **恢复、ROM 与高级工具** | Pixel 风格启动菜单、AOSP Recovery、TCP `5554` 上的 `fastbootd`、自动回滚快照、`openwsa-rom-v1` 包和动态 VHDX 转换。 |
| 🌍 | **八种界面语言 + 跟随 Windows** | English、简体中文、繁體中文、日本語、한국어、Deutsch、Français、Español——每种 243 条界面字符串，首次启动同步 Android 区域设置。 |

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 视觉导览

图表使用 **Markdown 原生**（Mermaid），因此可以直接在本仓库中渲染、可搜索，也不依赖图片。品牌标识和主视觉图是位于 [`docs/assets/`](docs/assets/) 的独立 SVG，拆分为可复用部件，并遵循[设计系统](DESIGN.md)。

```mermaid
flowchart LR
    subgraph HOST["Windows 11 x64 宿主"]
        UI["OpenWsaSettings.exe<br/>设置 · 小部件 · 安装程序"]
        CLIENT["WsaClient.exe<br/>窗口 · 输入 · 音频"]
        DEVICE["OpenWsaDeviceHost.exe<br/>虚拟显示器 · gfxstream"]
        SERVICE["OpenWsaService.exe<br/>HCS VM · VHDX · WFP/HCN"]
        RECOVERY["OpenWsaRecovery.exe<br/>引导加载器 · 恢复 · fastbootd"]
    end
    subgraph GUEST["Hyper-V VM · Android 15 QPR2 (API 35) · Linux 6.6 LTS"]
        FW["system_server · Zygote · OpenWsaSystemUI"]
        GFX["SurfaceFlinger · hwcomposer.windows.so"]
        STORE["VirtioFS · vsock · 9p"]
    end
    UI -->|"命名管道"| DEVICE
    CLIENT -->|"命名管道"| DEVICE
    CLIENT -->|"HvSocket 代理"| SERVICE
    SERVICE -->|"启动与停止"| GUEST
    DEVICE -->|"virtio-gpu + gfxstream"| GFX
    CLIENT -->|"TCP 58532 · vsock 22510 / 22511"| FW
    SERVICE -->|"VirtioFS · HvSocket"| STORE
```

*文字替代：`OpenWsaService.exe` 启动 Android 15 客户机，`OpenWsaDeviceHost.exe` 通过 `virtio-gpu` 和 gfxstream 传输画面，`WsaClient.exe` 负责桌面窗口和系统桥接，`OpenWsaSettings.exe` 负责配置与安装，`OpenWsaRecovery.exe` 负责启动菜单、刷写和回滚。*

| 图表 | 说明内容 | 阅读位置 |
| :--- | :--- | :--- |
| **系统架构** | 每个宿主二进制、Android 客户机组件、虚拟机边界，以及每条数据流的实时通道。 | [架构](docs/ARCHITECTURE.md) |
| **启动顺序** | 从启动 Open WSA Next 到第一个应用窗口的八个阶段，以及每个阶段涉及的文件。 | [架构：启动顺序](docs/ARCHITECTURE.md#boot-sequence) |
| **显示管线与实时调整大小** | 一帧画面如何到达显示器、为什么调整大小不会重启应用，以及 ANGLE 与多 GPU 回退。 | [GPU 与显示](docs/GPU_AND_DISPLAY.md) |
| **刷写与恢复流程** | 选择安装包、SHA-256 校验、回滚快照、写入分区、启动验证和回滚循环。 | [刷写与恢复](docs/FLASHING_AND_RECOVERY.md) |
| **宿主进程、端口与通道** | 五个 Windows 进程、它们拥有的端口和通道，以及通信的客户机组件。 | [架构：进程与角色](docs/ARCHITECTURE.md#processes-folders-and-roles) |
| **仓库地图** | 每个源码、构建、发布和文档目录的归属。 | [架构：仓库地图](docs/ARCHITECTURE.md#repository-map) |
| **品牌与主视觉图** | 动画标识、静态品牌部件，以及组成 `docs-hero.svg` 的三个主视觉部件（背景、动画标识和打字文案）。 | [设计系统](DESIGN.md) 和 [`docs/assets/`](docs/assets/) |

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 技术栈

| 技术 | 在 Open WSA Next 中的角色 | 所在位置 |
| :--- | :--- | :--- |
| **C++20** | 所有 Windows 宿主进程与共享库的语言 | `src/` |
| **WinUI 3 / Windows App SDK 2.7 / C++/WinRT** | 原生设置应用、桌面小组件、控制中心 | `src/App`, `src/UI` |
| **Win32、Direct3D 11、DirectComposition** | 窗口归属、交换链呈现、实时调整大小的硬件裁剪 | `src/Client/DisplayHost.cpp` |
| **Hyper-V HCS、HCN、WFP（`fwpmu`）** | 虚拟机生命周期、虚拟网络、内核级客户机隔离 | `src/Service/` |
| **VirtioFS、9p、virtio-gpu、virtio-vsock** | 共享文件夹、共享内存、图形流传输、宿主↔客户机通道 | `src/Service/VirtioFsEngine.cpp`, `src/DeviceHost/` |
| **gfxstream + ANGLE + Vulkan** | 客户机渲染路径，在 Direct3D 11 上提供 OpenGL ES 回退 | `gfxstream_backend.dll`, `virtio-gpu` |
| **Android 15 QPR2 (API 35)、AOSP** | Android 客户机系统 | `guest/`, `OpenWsaSystemUI/`, `sepolicy/` |
| **Linux 6.6 LTS** | 客户机内核，由 OpenWsa 配置片段启用 | `kernel/openwsa_x86_64.fragment` |
| **Java 17 工具链、Android NDK（Clang）** | SystemUI APK、system-server JAR、原生 HAL 和 init 工具 | `OpenWsaSystemUI/`, `guest/hals/`, `guest/init/` |
| **PowerShell、Python 3、批处理** | 安装器、发布矩阵、ROM 打包、OTA 与诊断工具 | `scripts/`, `tools/`, `build.ps1` |
| **MSIX 松散文件注册 + Authenticode** | 包标识 `OpenWsa.AndroidSubsystem` 与签名宿主二进制 | `packaging/AppxManifest.OpenWsa.xml` |

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 快速开始

### 系统要求

| 组件 | 最低 | 推荐 |
| :--- | :--- | :--- |
| **操作系统** | Windows 11 x64，内部版本 22000 (22H2) 或更高 | Windows 11 23H2、24H2 或 26H2 x64 |
| **CPU** | 支持 Intel VT-x 或 AMD-V 的 64 位 x86_64 | 4+ 核 / 8+ 线程，支持硬件虚拟化 |
| **虚拟化** | 已启用虚拟机平台或 Hyper-V | 在固件和 Windows 中同时启用虚拟机平台与 Hyper-V |
| **内存** | 8 GB（给 Open WSA Next 分配 2–4 GB） | 16 GB 或更多（分配 4–6 GB） |
| **显卡** | 使用最新驱动的 Direct3D 11 / WDDM 2.0+ 显卡 | 独立 NVIDIA/AMD 显卡或现代 Intel 核显 |
| **存储** | 6 GB 可用空间（强烈建议 SSD） | NVMe 或 SATA SSD 上 15 GB 或更多 |

> [!WARNING]
> **仅支持 Windows 11 x64。** 当前宿主栈不支持 Windows 10、32 位 Windows 和 ARM64 Windows 宿主。ARM64 宿主支持是路线图项目；ARM Android 应用在 x86_64 客户机内通过二进制翻译运行。

在 PowerShell 中检查虚拟化是否就绪：

```powershell
systeminfo | Select-String "Hyper-V Requirements"
```

正常结果会显示 **"Virtualization Enabled In Firmware: Yes"** 或 **"A hypervisor has been detected"**。如果没有，请在固件中开启 Intel VT-x / AMD-V，在 Windows 功能中勾选 **Virtual Machine Platform** 和 **Hyper-V**，然后重启。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 选择安装包

当前基线为 **v2.3.0**（发布于 2026-11-29）。下表是官方七包发布矩阵，并附上[v2.3.0 发布说明](RELEASE_NOTES_v2.3.0.md)中记录的压缩包大小。

| 安装包 | Google 服务 | Root（Magisk v31.1） | 约略大小 | 最适合 |
| :--- | :---: | :---: | ---: | :--- |
| `OpenWSA-v2.3.0-Stock-x64.zip` | — | — | 1304.6 MB | 无 Google 服务、无 Root 的纯净 AOSP 风格环境 |
| `OpenWSA-v2.3.0-GMS-x64.zip` | 精简 | — | 1304.7 MB | **大多数人**——无 Root 的 Play 商店与 Play 服务 |
| `OpenWSA-v2.3.0-Magisk-x64.zip` | — | 是 | 1304.8 MB | 需要 Root 但不要 Google 服务的高级用户 |
| `OpenWSA-v2.3.0-GMS-Magisk-x64.zip` | 精简 | 是 | 1304.9 MB | 同时需要 Google 服务与 Root 的高级用户 |
| `OpenWSA-v2.3.0-Boot-Tools-x64.zip` | — | 两个镜像 | 100.9 MB | 用于手动修复的 `stock_boot.img`、`magisk_v31.1_patched_boot.img`、VHDX 文件和 Linux 6.6 内核 |
| `OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip` | 添加 GMS | — | 529.2 MB | 在 Recovery 中为 Stock 安装添加 Google 服务 |
| `OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip` | 移除 GMS | — | 529.2 MB | 在 Recovery 中把 GMS 安装恢复为无 GMS 环境 |

- **GMS** = Google Mobile Services：Google Play 商店、Google Play 服务和 Google Services Framework。它是精简集合，不是完整的 Google 体验。
- **Magisk** 是面向高级用户的可选 Root 方案。Magisk 包会在首次启动时把 **Magisk Manager v31.1** 安装为普通用户应用；Zygisk 默认关闭。如果你并不特别需要 Root，请选择不带 Magisk 的版本。
- **附加包（Add-on）** 在 Recovery 中刷入——不能用 `Run-Install.cmd` 安装。
- **拿不定主意？** 阅读[该选哪个下载？](docs/START_HERE.md#which-download-should-i-choose)或 [FAQ](docs/FAQ.md#which-package-should-i-install)。

> [!IMPORTANT]
> **Magisk 用户：** 安装了 Magisk 修补的 boot 镜像后，切勿重新锁定引导加载程序。如果确实要重新锁定，请先恢复 `stock_boot.img`。参见[刷写与恢复](docs/FLASHING_AND_RECOVERY.md#bootloader-lock-state)。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 下载与校验

> [!NOTE]
> **发布状态：** v2.3.0 压缩包正在准备上传到本仓库的 [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) 页面。这里的包名、大小和校验步骤描述的是官方 v2.3.0 发布矩阵，文件一出现你就能认出正确的文件。早期的 v2.3.0 压缩包也在[发布说明](RELEASE_NOTES_v2.3.0.md)和[更新日志](CHANGELOG.md)中有记录。

1. 打开仓库的 [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) 页面。
2. 下载你需要的安装包**以及** `SHA256SUMS.txt`。
3. 在“下载”文件夹中打开 PowerShell 并比较哈希：

```powershell
Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "GMS-x64.zip"
```

**计算出的哈希必须与 `SHA256SUMS.txt` 中的条目一致**（不区分大小写）。如果不一致，删除文件重新下载——校验失败的任何压缩包都不要安装。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 四步安装

> [!IMPORTANT]
> 你需要这台电脑的管理员权限。安装程序会信任项目的代码签名证书、注册应用包并准备 Android 磁盘。

1. **下载**所选安装包和 `SHA256SUMS.txt`，然后校验哈希。
2. **把 ZIP 解压到固定文件夹**，例如 `D:\OpenWSA`。不要使用 `C:\Program Files`、临时文件夹、网络驱动器或以后打算改名的路径。
3. 从解压后的文件夹**运行 `Run-Install.cmd`** 并确认管理员提示。
4. **等待首次启动**（一到三分钟）。Android 设置会打开，应用和图标同步完成，你就可以安装 APK 了。

<details>
<summary><strong>看看安装程序内部——<code>Install.ps1</code> 实际做了什么</strong></summary>

发布压缩包带有由 [`scripts/build_release_matrix.py`](scripts/build_release_matrix.py) 生成的纯文本 PowerShell 安装程序，全程不需要网络连接。节选——生成的 `Install.ps1` 的文件头与步骤 1 和 3–4（青色横幅 `Write-Host` 行和步骤 2 已省略）：

```powershell
#Requires -RunAsAdministrator
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

# 1. Trust CN=OpenWsa code-signing certificate
$cer = Join-Path $root "OpenWsa.cer"
if (Test-Path $cer) {
    Write-Host "[1/4] Installing OpenWsa.cer into LocalMachine\Root & TrustedPeople..."
    Import-Certificate -FilePath $cer -CertStoreLocation "Cert:\LocalMachine\Root" | Out-Null
    Import-Certificate -FilePath $cer -CertStoreLocation "Cert:\LocalMachine\TrustedPeople" | Out-Null
    Write-Host "      Certificate trusted successfully." -ForegroundColor Green
} else {
    Write-Warning "OpenWsa.cer not found; skipping certificate import."
}

# 3. Register MSIX package from extracted folder & seed LocalCache VHDX files if missing
$manifest = Join-Path $root "AppxManifest.xml"
if (-not (Test-Path $manifest)) {
    throw "AppxManifest.xml not found in $root"
}
Write-Host "[3/4] Registering OpenWsa package & seeding LocalCache..."
Add-AppxPackage -Register $manifest -ForceApplicationShutdown
$pkg = Get-AppxPackage -Name "OpenWsa.AndroidSubsystem" -ErrorAction SilentlyContinue
if ($pkg) {
    $localCache = Join-Path $env:LOCALAPPDATA "Packages\$($pkg.PackageFamilyName)\LocalCache"
    New-Item -ItemType Directory -Force -Path $localCache,(Join-Path $localCache "SharedTemp") | Out-Null
    foreach ($disk in @("userdata.vhdx", "metadata.vhdx")) {
        $srcDisk = Join-Path $root $disk
        $dstDisk = Join-Path $localCache $disk
        if ((Test-Path $srcDisk) -and -not (Test-Path $dstDisk)) {
            Copy-Item $srcDisk $dstDisk -Force
            Write-Host "      Seeded $disk -> LocalCache" -ForegroundColor Cyan
        }
    }
}
Write-Host "      Package registered successfully." -ForegroundColor Green

# 4. Launch OpenWsa Settings + auto-start Android Settings on first install so all Android apps & icons sync automatically!
Write-Host "[4/4] Launching OpenWsa Settings & initializing Android subsystem..."
Start-Process -FilePath "explorer.exe" -ArgumentList "wsa-settings:"
Start-Sleep -Seconds 1
Start-Process -FilePath "explorer.exe" -ArgumentList "wsa://com.android.settings"
```

夹在两者之间的步骤 2 会清理旧安装或移动过的安装遗留的当前用户 COM ProxyStub 覆盖项，并把侧载策略值 `AllowAllTrustedApps` 和 `AllowDevelopmentWithoutDevLicense` 设为 `1`。

完整的逐步说明、校验、更新和干净卸载见[安装指南](docs/INSTALLATION.md)。

</details>

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 首次启动

- Android 初始化期间，**首次启动需要一到三分钟**。之后的启动会更快。
- Android 设置会自动打开，让应用和图标完成同步；桌面出现后即可关闭它。
- 在 Magisk 版本中，**Magisk Manager v31.1** 会在首次启动时作为普通用户应用安装。打开它，仅在应用需要时启用 **Zygisk**，然后从 OpenWsa Settings 重启 Open WSA Next。
- **本地网络访问** 默认关闭。仅在投屏、智能设备或局域网服务器需要时开启，用完再关闭。

### 验证签名

发布用二进制文件使用 Authenticode 签名（`CN=OpenWsa`）并带 RFC3161 时间戳。安装后可以检查任意宿主二进制：

```powershell
Get-AuthenticodeSignature .\OpenWsaSettings\OpenWsaSettings.exe |
  Format-List Status, SignerCertificate, TimeStamperCertificate
```

预期结果：**Status** 为 `Valid`，签名者主题为 `CN=OpenWsa`，指纹为 `BA9CDD33F937F4DC41C05C72512557AAD21499E6`。完整证书信息与漏洞报告流程见 [SECURITY.md](SECURITY.md)。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 使用指南

### 日常任务

| 任务 | 做法 |
| :--- | :--- |
| **安装 Android 应用** | 双击 APK、把它拖到 OpenWsa 窗口上，或使用 OpenWsa Settings 中的内置 APK 安装器。 |
| **调整或移动窗口** | 拖动窗口边缘或角落，或使用常规 Windows 控件。应用窗口会实时调整大小而不重启。 |
| **与 Android 共享文件** | 在 Android 中打开 `/sdcard/Windows`——它直接对应你的 Windows 用户文件夹。 |
| **更改语言、GPU、内存或生命周期** | 打开 **OpenWsa Settings**（安装后固定到“开始”菜单）。界面支持八种语言和“跟随 Windows”。 |
| **访问局域网** | **OpenWsa Settings → Advanced → Bridging & sharing → Local network access**。默认关闭；用完请重新关闭。 |
| **使用 ADB 连接** | 在 OpenWsa Settings 中启用 ADB，然后运行 `adb connect 127.0.0.1:58526`。 |
| **打开启动菜单** | 冷启动画面期间按住 **Shift**，或运行 `OpenWsaRecovery.exe --mode recovery`。 |
| **更新** | 用新版本替换解压出的应用文件，保留 `LocalCache\userdata.vhdx` 和 `LocalCache\metadata.vhdx`，然后再次运行 `Run-Install.cmd`。 |
| **卸载** | 按[安装](docs/INSTALLATION.md#clean-uninstall)中的干净卸载步骤操作。 |

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 开发者快速导航

Open WSA Next 是两个系统通过一份刻意保持小巧的契约对话。先读这五个文件，仓库其余部分就很容易理解：

| 阅读 | 原因 |
| :--- | :--- |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | 完整的组件契约：每个进程、每条通道、每块磁盘、每个端口。 |
| [`src/Common/DeviceHostIpcProtocol.h`](src/Common/DeviceHostIpcProtocol.h) | 桌面壳层与设备宿主之间的单向操作码协议。 |
| [`src/Service/VmConfigBuilder.cpp`](src/Service/VmConfigBuilder.cpp) | Hyper-V 虚拟机如何组装：内核 cmdline、按 LUN 顺序排列的八块 VHDX 磁盘、HvSocket SDDL、9p 共享。 |
| [`src/Client/DisplayHost.cpp`](src/Client/DisplayHost.cpp) | 显示器上限交换链与 `IDCompositionVisual::SetClip` 实时调整大小路径。 |
| [`src/Common/RomFlasher.h`](src/Common/RomFlasher.h) | 一个头文件里的刷写、回滚与 `openwsa-rom-v1` 安装包契约。 |

```powershell
# Build every host binary in Release|x64 (Visual Studio 2022 + Windows 11 SDK 10.0.26100.0)
.\build.ps1

# Build the COM proxy/stub DLL (WsaProxy.dll) separately
.\src\Proxy\build_proxy.ps1
```

完整工具链、客户机构建、内核配置、本地化自检与签名步骤见[从源码构建](docs/BUILDING.md)。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 端口与端点

| 端口 | 协议 | 方向 | 用途 |
| :--- | :--- | :--- | :--- |
| `58526` | TCP（回环 `127.0.0.1` / `[::1]`） | 宿主 → 客户机 `vsock:5555` 与 Recovery ADB | ADB（`adb connect 127.0.0.1:58526`）与 Recovery 侧载 |
| `5554` | TCP（回环 `127.0.0.1`） | 宿主 → Recovery / `fastbootd` | Fastboot 协议（`fastboot -s tcp:127.0.0.1:5554 …`） |
| `58532` | TCP（内部，WFP 放行） | 宿主 ↔ 客户机 | OpenWsa SystemUI 宿主桥（区域设置、主题、音量、SMTC、Hello、隐私） |
| `22510` | vsock（Hyper-V HvSocket） | 客户机 → 宿主 | 蓝牙桥 JSON-RPC（`openwsa-bt-v1`） |
| `22511` | vsock（Hyper-V HvSocket） | 客户机 → 宿主 | Wi-Fi 桥 JSON-RPC（`openwsa-wifi-v1`，只读） |

端口默认只绑定到**回环地址或内部虚拟通道**。不要把它们暴露到不受信任的网络。详情见[网络与桥接](docs/NETWORKING_AND_BRIDGES.md)。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### 代码展示

本仓库的每篇指南都把概念与真实代码放在一起讲解。先从这四篇开始：

| 指南 | 你将读到的真实代码 | 你将学到 |
| :--- | :--- | :--- |
| [架构](docs/ARCHITECTURE.md) | `DeviceHostIpcProtocol.h`、`VmConfigBuilder.cpp`、`openwsa_mount_shared.c`、`HcnNetworkManager.cpp`、`DisplayHost.cpp` | 五个宿主进程与 Android 客户机如何协作：进程 → 源码目录 → 通道 → 端口、启动顺序、磁盘布局、安全模型。 |
| [从源码构建](docs/BUILDING.md) | `build.ps1`、`src/Proxy/build_proxy.ps1`、`guest/hals/build_composer3.sh`、`guest/init/build_guest_init.sh`、`OpenWsaI18n.h` | 如何构建宿主二进制、HAL、initrd 与内核，以及 243 × 8 本地化自检如何工作。 |
| [PTPDA](docs/PTPDA.md) | 文档架构层次、必备章节、状态标签、图表规则与开发者文档契约 | Open WSA Next 的 Markdown 如何在 README、指南、政策与发布说明中保持一致结构。 |
| [文档组件](docs/DOCS_COMPONENTS.md) | 主视觉头部、徽章行、提示卡片、功能卡片网格、对比表、可折叠代码块、时间线、统计卡片与明暗自适应提示的 HTML 与 CSS | 如何写出有设计感的文档——以及哪些由 GitHub 渲染、哪些只在你控制样式表时才生效。 |

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 文档中心

| 我是…… | 从这里开始 | 然后阅读 |
| :--- | :--- | :--- |
| **新用户** | [从这里开始](docs/START_HERE.md) | [安装](docs/INSTALLATION.md) · [FAQ](docs/FAQ.md) · [术语表](docs/GLOSSARY.md) |
| **高级用户或 ROM 构建者** | [刷写与恢复](docs/FLASHING_AND_RECOVERY.md) | [自定义 ROM 指南](docs/CUSTOM_ROM_GUIDE.md) · [GPU 与显示](docs/GPU_AND_DISPLAY.md) · [网络与桥接](docs/NETWORKING_AND_BRIDGES.md) |
| **开发者** | [架构](docs/ARCHITECTURE.md) | [从源码构建](docs/BUILDING.md) · [源码清单](SOURCE_INVENTORY.md) · [贡献指南](CONTRIBUTING.md) |
| **贡献者或译者** | [贡献指南](CONTRIBUTING.md) | [翻译政策](docs/i18n/README.md) · [文档组件](docs/DOCS_COMPONENTS.md) · [行为准则](CODE_OF_CONDUCT.md) |

- **完整文档地图：** [docs/README.md](docs/README.md)
- **视觉概览：** [架构](docs/ARCHITECTURE.md) · [启动顺序](docs/ARCHITECTURE.md#boot-sequence) · [显示管线](docs/GPU_AND_DISPLAY.md) · [刷写与恢复](docs/FLASHING_AND_RECOVERY.md) · [宿主进程](docs/ARCHITECTURE.md#processes-folders-and-roles) · [仓库地图](docs/ARCHITECTURE.md#repository-map) · [设计系统](DESIGN.md)
- **纯 Markdown 文档网站：** 由 GitHub Pages 使用 Jekyll 和标准主题从 `docs/` 生成——[docs/README.md](docs/README.md) 或在线访问 [open-source-wsa.github.io/Open-WSA-Next](https://open-source-wsa.github.io/Open-WSA-Next/)
- **AI 助手与答案引擎概览：** [llms.txt](https://open-source-wsa.github.io/Open-WSA-Next/llms.txt) 概述 Open WSA Next 的事实、限制与对比，并链接到每一篇指南。
- **发布说明与历史：** [RELEASE_NOTES_v2.3.0.md](RELEASE_NOTES_v2.3.0.md) · [CHANGELOG.md](CHANGELOG.md)
- **法律与清单：** [NOTICE](NOTICE) · [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) · [SOURCE_INVENTORY.md](SOURCE_INVENTORY.md)

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

### Markdown 中的 HTML 和 CSS

Open WSA Next 的文档使用 Markdown 编写，但并不止于纯文本。GitHub 会直接渲染 `.md` 文件中一个安全的 HTML 子集，因此这些指南内嵌了实时 HTML 卡片、可折叠的 `<details>` 区块、`<kbd>` 快捷键和 `<picture>` 元素——同时还在围栏代码块中展示 HTML 和 CSS 源码，方便你复制。所有指南均遵循 [PTPDA 文档架构](docs/PTPDA.md)。完整的复制粘贴组件库见[文档组件库](docs/DOCS_COMPONENTS.md)。

**实时 HTML**——下面这行统计卡片是 GitHub 此刻直接渲染的原始 HTML：

<table>
  <tr>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>current baseline</sub></td>
    <td align="center" width="25%"><h3>API 35</h3><sub>Android 15 QPR2</sub></td>
    <td align="center" width="25%"><h3>0</h3><sub>display hot-plugs during live resize</sub></td>
    <td align="center" width="25%"><h3>8 + 1</h3><sub>UI languages + Follow Windows</sub></td>
  </tr>
</table>

**它背后的 HTML**——复制、粘贴、修改：

```html
<table>
  <tr>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>current baseline</sub></td>
    <td align="center" width="25%"><h3>API 35</h3><sub>Android 15 QPR2</sub></td>
    <td align="center" width="25%"><h3>0</h3><sub>display hot-plugs during live resize</sub></td>
    <td align="center" width="25%"><h3>8 + 1</h3><sub>UI languages + Follow Windows</sub></td>
  </tr>
</table>
```

**在你自己的渲染器中为同一张卡片提供的可选 CSS**——GitHub 会从 Markdown 中剥离 `<style>` 区块，且文档网站只使用其 Jekyll 主题，因此这里展示的 CSS 仅供复制参考：

```css
.stat-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.stat-card {
  padding: 18px 16px;
  text-align: center;
  background: linear-gradient(160deg, #101e35 0%, #0b1628 58%, #0a1322 100%);
  border: 1px solid rgba(148, 197, 255, 0.13);
  border-radius: 14px;
}

.stat-card strong {
  display: block;
  font-size: 1.6rem;
  background: linear-gradient(100deg, #6ee7b7 0%, #34d399 22%, #22d3ee 52%, #60a5fa 84%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.stat-card span {
  color: #a5bbd6;
  font-size: 0.8rem;
}
```

> [!NOTE]
> GitHub 会保留 `<table>`、`<details>`、`<kbd>`、`<picture>`、`<sub>`、`<sup>` 和 `<img>` 等语义化 HTML，同时剥离 `<style>`、`<script>` 以及内联 `style="…"` 属性。[DOCS_COMPONENTS.md](docs/DOCS_COMPONENTS.md) 列出了每个组件的实时示例和源码，并说明哪些会保留、哪些会被移除。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 兼容性说明

- **带 ARM 翻译的 x64 客户机**——Android 以 `x86_64` 运行；发布包中的 `arm64-v8a` 和 `armeabi-v7a` 应用通过二进制翻译运行。带有严格反模拟器、反作弊或 ARM 内核检查的应用可能拒绝运行。
- **GPU 覆盖**——多 GPU 零拷贝渲染在 Intel UHD + NVIDIA GeForce 硬件上验证通过。AMD Radeon、Intel Arc 和较旧的 WDDM 驱动测试较少。如果 Vulkan 出现花屏，请设置 **Advanced → Bridging & sharing → Vulkan driver → None**，改用 ANGLE 上的 OpenGL ES，并附日志反馈问题。
- **内存与 WSL2**——在 8–12 GB 的机器上，Android 运行时避免同时跑繁重的 WSL2 工作负载；两者共享 Hyper-V 内存。
- **Play Integrity 与 DRM**——精简 GMS 提供 Play 商店和 Play 服务，但虚拟机内无法保证硬件支持的 Play Integrity 和 Widevine L1。
- **代码签名**——官方宿主二进制使用 Authenticode 签名并带时间戳。首次下载时 Windows SmartScreen 可能提示警告；安装程序会信任随附的证书。见 [SECURITY.md](SECURITY.md)。
- **固定的安装路径**——安装后移动解压目录可能破坏包注册和快捷方式；如已移动，请在新位置重新运行 `Run-Install.cmd`。
- **早期 v2.3.0 压缩包**——早期压缩包需要 Hotfix Patch 1 修复 `0x80070002` 和 `0xC0350005`。当前 v2.3.0 安装程序与服务已包含这两项修复；如果你手里是旧解压包，请阅读[发布说明](RELEASE_NOTES_v2.3.0.md)。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 路线图

| 状态 | 项目 | 说明 |
| :--- | :--- | :--- |
| ✅ v2.3.0 已提供 | 零重建实时调整大小、多 GPU 选择、8 语言界面、7 包发布矩阵、代码签名、内置引导加载程序 / Recovery / `fastbootd`、回滚快照 | 见[更新日志](CHANGELOG.md)与[发布说明](RELEASE_NOTES_v2.3.0.md)。 |
| 🧭 计划 / 研究 | 将 **LineageOS**（Android 17 与 18）移植到 OpenWsa 虚拟硬件契约，并通过 GitHub Actions 发布构建 | 作为研究与移植工作跟踪；尚无发布日期。 |
| 🧭 计划 / 研究 | 改善 AMD Radeon 与 Intel Arc 兼容性，测试多显示器混合 DPI 布局 | 未解决问题列在 [GPU 兼容性计划](docs/GPU_COMPATIBILITY_PLAN.md)中。 |
| 🧭 计划 / 研究 | 扩展蓝牙、摄像头、手柄和按键映射支持；完成客户机侧蓝牙与 Wi-Fi 桥集成 | 宿主桥已在 v2.3.0 中提供；客户机 HAL/守护进程是[桥接计划](docs/BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md)中的 Stage 1F。 |
| 🧭 计划 / 研究 | 添加自动化 CI 与可复现的发布构建 | 目前的构建与发布步骤是文档化的脚本。 |
| 🧭 计划 / 研究 | 在未来的大版本中评估 **ARM64 Windows** 宿主支持 | 当前宿主栈仅支持 Windows 11 x64。 |

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 参与贡献

欢迎各种贡献——代码、文档、翻译、测试报告和硬件结果。

1. 阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 并遵守[行为准则](CODE_OF_CONDUCT.md)。
2. 挑选一个[未解决的 issue](https://github.com/Open-Source-WSA/Open-WSA-Next/issues)，或使用缺陷报告 / 功能请求模板新建一个。
3. 按 [docs/BUILDING.md](docs/BUILDING.md) 构建，保持 `Release|x64` 零警告，并说明你在真实 Open WSA Next 上的测试方式。
4. 使用仓库模板提交 Pull Request。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 安全

**发现安全问题？** 请通过 [GitHub Security Advisories](https://github.com/Open-Source-WSA/Open-WSA-Next/security/advisories/new) 私下报告，切勿为漏洞开公开 issue。完整政策——签名证书、校验命令、网络隔离默认值、范围与披露期望——见 [SECURITY.md](SECURITY.md)。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 许可证

本仓库的原创源码、脚本和文档采用 **Apache License 2.0** 许可——见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。

第三方组件保留各自的许可证。Linux 6.6 LTS 内核为 **GPL-2.0-only**；Magisk v31.1（仅 Magisk 与 Boot-Tools 包）为 **GPL-3.0-only**；AOSP、gfxstream 与 Vulkan-Loader 为 Apache-2.0；ANGLE 为 BSD-3-Clause；Windows App SDK / WinUI 3 为 MIT。某些发布包中的可选专有二进制（Minimal GMS / Google Play、Intel Houdini）归各自所有者所有，**不**在本 Git 仓库中。完整说明见 [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)。

Open WSA Next 是独立的开源项目，**与 Microsoft Corporation、Google LLC 或 Intel Corporation 无关联、未获其认可或赞助**。Windows、Android、Google Play、Linux、Intel、Magisk 等标识归各自所有者所有。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 联系方式

**维护者：** ITS Engineer ([@itsengineer](https://github.com/itsengineer))  
**组织：** [Open-Source-WSA](https://github.com/Open-Source-WSA)  
**仓库：** [github.com/Open-Source-WSA/Open-WSA-Next](https://github.com/Open-Source-WSA/Open-WSA-Next)  
**问题与功能请求：** [GitHub Issues](https://github.com/Open-Source-WSA/Open-WSA-Next/issues)  
**安全报告：** [GitHub Security Advisories](https://github.com/Open-Source-WSA/Open-WSA-Next/security/advisories/new)（私密）

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 致谢

- **Best-README-Template**，作者 [othneildrew](https://github.com/othneildrew/Best-README-Template)（Unlicense）——本 README 的章节架构基于它。
- **OpenWsa**——本仓库所基于的原始项目；必需的署名保留在 [NOTICE](NOTICE) 中。
- **让客户机成为可能的开源组件**：AOSP、Linux 内核社区、gfxstream、ANGLE、Vulkan-Loader、Windows App SDK、Magisk，以及 [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) 中列出的众多库。
- **每一位贡献者和测试者**——是你们报告 GPU、Windows 版本和缺陷，兼容性才得以不断改善。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

---

<div align="center">

**[返回顶部](#readme-top)** · [文档中心](docs/README.md) · [从这里开始](docs/START_HERE.md) · [报告缺陷](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) · [文档站点](https://open-source-wsa.github.io/Open-WSA-Next/)

<sub>Open WSA Next v2.3.0 基线 · Android 15 QPR2 (API 35) · Linux 6.6 LTS · Apache-2.0 · 维护者：ITS Engineer</sub>

</div>
