# Glossary

**Every term used in the OpenWsa Next documentation, explained in one place.** Entries are alphabetical. If a word in a guide feels like jargon, look it up here, then return to where you were.

> [!TIP]
> New to the project? Read [Start here](START_HERE.md) first. This glossary is a reference to dip into whenever a term is unfamiliar.

| Term | What it means | Where you will see it |
| :--- | :--- | :--- |
| **ADB** | Android Debug Bridge. A command-line tool for talking to Android from a PC: installing apps, reading logs, rebooting into recovery. In OpenWsa Next it listens on `127.0.0.1:58526` (loopback only). | [FAQ](FAQ.md), [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **ANGLE** | Almost Native Graphics Layer Engine. Translates OpenGL ES calls into Direct3D 11 on Windows. Used as the graphics fallback when **Vulkan driver** is set to **None**. | [GPU and display](GPU_AND_DISPLAY.md) |
| **AOSP** | Android Open Source Project — Google's public Android source code. OpenWsa Next runs Android 15 QPR2 (API 35) on top of it. | Throughout |
| **APK** | Android Package Kit — the installable file format for Android apps, the equivalent of a Windows installer. | [Start here](START_HERE.md) |
| **AppX / MSIX package** | Windows's application package format. OpenWsa Next is registered as the package `OpenWsa.AndroidSubsystem`. | [Architecture](ARCHITECTURE.md) |
| **Authenticode** | Microsoft's code-signing system. Official OpenWsa Next host binaries are signed (subject `CN=OpenWsa`) and timestamped, so you can verify who built them and that they were not altered. | [SECURITY.md](../SECURITY.md) |
| **BCB** | Bootloader Control Block. A small record in the `misc` partition that tells the bootloader what to do next — for example boot normally, enter recovery, or boot the bootloader. Stored inside `misc.vhdx`. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **Binderfs** | The filesystem that carries Android's Binder inter-process communication. Enabled in the OpenWsa kernel fragment. | [Architecture](ARCHITECTURE.md) |
| **Boot image** | The Android Boot Image (magic `ANDROID!`, header v3 or v4) that contains the Linux kernel and the ramdisk. In OpenWsa Next it lives in `boot.vhdx`; limits are kernel ≤ 64 MiB and ramdisk ≤ 32 MiB. | [Custom ROM guide](CUSTOM_ROM_GUIDE.md) |
| **Bootloader** | The first program that runs at power-on and decides what to start. OpenWsa Next has a **virtual bootloader** with a boot menu, a locked/unlocked state, and BCB handling. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **CIL** | Common Intermediate Language — the SELinux policy language used for the modular policy files in `sepolicy/`. | [Architecture](ARCHITECTURE.md) |
| **Direct3D 11 (D3D11)** | Microsoft's low-level 3D graphics API for Windows. The host presents frames with it and shares GPU resources with the guest. | [GPU and display](GPU_AND_DISPLAY.md) |
| **DirectComposition** | A Windows compositor API for presenting visuals with precise clipping and animation. OpenWsa Next presents each app in a monitor-sized swap chain and clips it to the window with `IDCompositionVisual::SetClip`. | [Display pipeline](assets/display-pipeline.svg) |
| **Dynamic VHDX** | A VHDX disk that grows as data is written instead of reserving its full size. Raw `.img` and Android sparse `.img` files are converted to dynamic VHDX automatically when flashed. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **Fastboot** | A protocol for writing images (boot, system, and so on) to an Android device over a cable. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **`fastbootd`** | The userspace implementation of fastboot. In OpenWsa Next it runs inside `OpenWsaRecovery.exe` and listens on TCP port `5554` (`fastboot -s tcp:127.0.0.1:5554 …`). | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **Freeform** | Android's desktop-style window mode: apps resize in place instead of filling the whole screen. OpenWsa Next's desktop windows rely on it. | [GPU and display](GPU_AND_DISPLAY.md) |
| **gfxstream** | The graphics streaming library that carries guest rendering commands to the host. On the host side it is the DLL `gfxstream_backend.dll`. | [Architecture](ARCHITECTURE.md) |
| **GMS** | Google Mobile Services: Google Play Store, Google Play Services, and supporting services. Only present in packages labelled **GMS** or **GMS + Magisk**; it is a minimal set, not every Google app. | [Choose your package](../README.md#choose-your-package) |
| **HAL** | Hardware Abstraction Layer. Android's standard interface between the Android framework and hardware-specific code. OpenWsa Next ships custom HALs (composer3, hwc2, gralloc, camera, audio, input, and others) in `guest/hals/`. | [Architecture](ARCHITECTURE.md) |
| **HCN** | Host Compute Network. Windows APIs for creating and managing virtual networks for VMs. Used for Android's network adapter. | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **HCS** | Host Compute Service. Windows APIs for creating, configuring, pausing, and stopping Hyper-V virtual machines. | [Architecture](ARCHITECTURE.md) |
| **Houdini** | Intel's ARM-to-x86 binary translation library, bundled in release archives, which lets `arm64-v8a` and `armeabi-v7a` apps run on the x86_64 Android guest. | [FAQ](FAQ.md) |
| **HvSocket** | Hyper-V Socket. A host-to-guest communication channel that works without a normal network connection. Input, bridges, and ADB relay travel over it. | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **Hyper-V** | Microsoft's built-in hypervisor (virtualization layer) in Windows. OpenWsa Next uses it to run the Android virtual machine. | [Installation](INSTALLATION.md) |
| **Image** | A file containing a disk or partition's contents (`.img`, `.vhdx`) or the Android system files as a whole. "Flashing an image" means writing it to a partition. | [Start here](START_HERE.md) |
| **Kernel** | The core of the operating system that talks to hardware. The Android guest runs **Linux 6.6 LTS**, configured by `kernel/openwsa_x86_64.fragment`. | [Building](BUILDING.md) |
| **Kernel fragment** | A small configuration file merged into the Linux kernel config. `kernel/openwsa_x86_64.fragment` enables Hyper-V, virtio, vsock, 9p/VirtioFS, binderfs, SELinux, and more. | [Custom ROM guide](CUSTOM_ROM_GUIDE.md) |
| **Linux 6.6 LTS** | The long-term-support Linux kernel series that runs inside the OpenWsa Next virtual machine. | Throughout |
| **LUN** | Logical Unit Number — the fixed order in which disks are attached to the VM: `system`, `vendor`, `system_ext`, `product`, `userdata`, `metadata`, `boot`, `misc`. | [Architecture](ARCHITECTURE.md) |
| **Magisk** | A root solution for Android. Magisk packages ship a pre-patched Magisk v31.1 boot image and install Magisk Manager on first boot. Never re-lock the bootloader with a Magisk-patched boot image. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **NT handle** | A Windows kernel handle to a GPU resource. WDDM 2.0+ lets Direct3D 11, ANGLE, and Vulkan share textures through NT handles without copying them — the "zero-copy" path. | [GPU and display](GPU_AND_DISPLAY.md) |
| **`openwsa-rom-v1`** | The custom ROM package format: a `.zip` containing `manifest.json` plus partition files (`boot`, `system`, `product`, `system_ext`, `vendor`) with sizes and SHA-256 hashes. | [Custom ROM guide](CUSTOM_ROM_GUIDE.md) |
| **OTA** | Over-the-air update. OpenWsa Next includes OTA tooling (`tools/ota/openwsa_ota.py`) for packing, applying, and rolling back updates. | [Custom ROM guide](CUSTOM_ROM_GUIDE.md) |
| **Play Integrity** | Google's API that lets apps check whether a device is genuine and unmodified. Hardware-backed verdicts cannot be guaranteed inside a virtual machine. | [FAQ](FAQ.md) |
| **Ramdisk / initrd** | A small in-memory filesystem loaded with the kernel to start the system. OpenWsa Next uses `Tools\openwsa-initrd.img` (falling back to `Tools\initrd.img`). | [Boot sequence](assets/boot-flow.svg) |
| **Recovery** | A minimal repair environment. OpenWsa Next's AOSP-style recovery can apply `.zip` / `.vhdx` / `.img` updates, accept ADB sideload, roll back the last update, and restore the stock boot image. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **SELinux** | Security-Enhanced Linux — Android's mandatory access control system. OpenWsa Next runs with an enforcing policy plus custom rules in `sepolicy/`. | [Architecture](ARCHITECTURE.md) |
| **SMTC** | System Media Transport Controls — the Windows media overlay (play/pause, track info) that Android media sessions are bridged into. | [Architecture](ARCHITECTURE.md) |
| **Sparse image** | An Android disk image format (magic `0xED26FF3A`) that stores only used blocks. Recovery converts sparse and raw images to dynamic VHDX. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **SurfaceFlinger** | Android's system service that composites app surfaces into the final screen image. | [Display pipeline](assets/display-pipeline.svg) |
| **TSF** | Text Services Framework — Windows's text input and IME framework. The OpenWsa host exposes a native TSF input method so Android text fields work with Windows typing and composition. | [Architecture](ARCHITECTURE.md) |
| **VHDX** | Microsoft's virtual hard disk format (version 2). OpenWsa Next stores every Android partition in a VHDX file. | [Architecture](ARCHITECTURE.md) |
| **VirtioFS** | A shared-filesystem protocol between host and guest. It backs the shared folder: your Windows user folder appears in Android as `/sdcard/Windows` without copying files into a disk image. | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **virtio-gpu** | The paravirtualized graphics device the Android guest sees. Guest rendering travels through it to the host. | [Display pipeline](assets/display-pipeline.svg) |
| **Virtual machine (VM)** | A contained computer running inside your real computer. The Android guest is a VM managed through Hyper-V HCS. | [Start here](START_HERE.md) |
| **VM lifecycle** | The policy that decides when the virtual machine runs: **As needed** (starts on demand, shuts down when idle), **Partially running** (paused in memory for instant resume), or **Continuous** (always on). | [Architecture](ARCHITECTURE.md) |
| **vsock** | Virtual socket — a host-to-guest socket channel. OpenWsa Next uses vsock ports `22510` (Bluetooth bridge) and `22511` (Wi-Fi bridge). | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **WDDM** | Windows Display Driver Model. Version 2.0 or newer is required for the zero-copy NT-handle sharing path. | [GPU and display](GPU_AND_DISPLAY.md) |
| **WFP** | Windows Filtering Platform — Windows's firewall and packet-filtering framework. OpenWsa Next uses WFP rules to isolate Android from the host and local network by default. | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **Widevine** | Google's DRM system for video. Widevine L1 (hardware-backed) is not guaranteed inside a VM. | [FAQ](FAQ.md) |
| **WinUI 3 / Windows App SDK** | Microsoft's modern native UI framework for Windows. `OpenWsaSettings.exe` is built with it. | [Architecture](ARCHITECTURE.md) |
| **WSL2** | Windows Subsystem for Linux 2 — another Hyper-V-based feature. It can run alongside OpenWsa Next but shares memory with it. | [Installation](INSTALLATION.md) |
| **Zygisk** | A Magisk feature that runs code inside Android's Zygote process. Disabled by default; enable it in Magisk → Settings. | [FAQ](FAQ.md) |
| **Zygote** | The Android process that preloads the app runtime and from which every app process is forked. | [Boot sequence](assets/boot-flow.svg) |

## Related reading

- [Start here](START_HERE.md) — the plain-language introduction
- [Documentation hub](README.md) — every guide, organized by audience
- [Architecture](ARCHITECTURE.md) — how the pieces fit together
