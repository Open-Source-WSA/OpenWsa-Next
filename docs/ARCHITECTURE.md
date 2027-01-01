# Architecture

**OpenWsa Next is two systems working as one.** A Windows host stack — written in C++20 with WinUI 3, Direct3D 11, and Hyper-V APIs — owns the windows, graphics presentation, audio, devices, networking policy, bootloader, recovery, and VM lifecycle. Inside a Hyper-V virtual machine, an Android 15 QPR2 guest (on a Linux 6.6 LTS kernel) runs apps and the OpenWsa integration components that make them behave like desktop programs.

This page is the map for developers and curious power users. Each section links to the real source files so you can read the code next to the explanation.

<img src="assets/architecture.svg" alt="OpenWsa Next architecture: Windows host binaries OpenWsaSettings, WsaClient, OpenWsaDeviceHost, OpenWsaService, OpenWsaRecovery, OpenWsaMediaProxy, WsaProxy and gfxstream on the top; the VM boundary channel bus in the middle; the Android 15 guest with OpenWsaSystemUI, system_server, HALs, init and VirtioFS mount on the bottom" width="100%" />

*Host, VM boundary, and guest — one channel per flow.*

> [!TIP]
> Prefer a visual walkthrough of startup? See the [boot sequence diagram](assets/boot-flow.svg) and the [boot sequence](#boot-sequence) section below.

## High-level layout

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ Windows 11 x64                                                          │
│                                                                         │
│  OpenWsaSettings.exe        WsaClient.exe           OpenWsaRecovery.exe │
│  (WinUI 3 settings,  ───►  (desktop windows,  ───►  (bootloader,        │
│   widget, installer)        input, graphics,        recovery,           │
│                             audio, notifications)   fastbootd)          │
│          │                        │                        │            │
│          ├──────────────┬─────────┴─────────┬──────────────┤            │
│          ▼              ▼                   ▼              ▼            │
│   OpenWsaService   OpenWsaDeviceHost   OpenWsaMediaProxy   WsaProxy.dll │
│   (Hyper-V HCS,    (virtio GPU/input/  (media sharing)     (COM proxy)  │
│    VHDX, WFP/HCN)   audio/camera/FS)                                    │
│          │                                                              │
│          └──────────────────┬─────────────────────────────────┘         │
│                             ▼                                           │
│                Hyper-V / HCS virtual machine                            │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │ Linux 6.6 LTS (OpenWsa kernel fragment)                          │   │
│  │  Android 15 QPR2 (API 35), x86_64                                │   │
│  │  system / vendor / system_ext / product (read-only VHDX)         │   │
│  │  userdata / metadata (read-write VHDX), boot / misc (VHDX)       │   │
│  │  OpenWsaSystemUI, openwsa-system_server, HALs, init, SEPolicy    │   │
│  └──────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
```

## Host components

| Binary / project | Source | Responsibility | Key files |
| :--- | :--- | :--- | :--- |
| `OpenWsaSettings.exe` | [src/App](../src/App), [src/UI](../src/UI), [src/Backend](../src/Backend), [src/Common](../src/Common) | WinUI 3 settings, desktop widget, control center, APK installer, localization, brand assets | `App.cpp`, `DesktopWidgetWindow.cpp`, `CompatWsaBackend.cpp`, `OpenWsaI18n.cpp` |
| `WsaClient.exe` (project `OpenWsaClient`) | [src/Client](../src/Client), [src/Common](../src/Common) | Per-app and shell windows, DirectComposition display host, HvSocket proxy, TSF text input, audio/camera/notification hosts, Bluetooth and Wi-Fi bridges, self-test CLI | `DisplayHost.cpp`, `BootSplashWindow.cpp`, `RcmServer.cpp`, `HostBluetoothBridge.cpp`, `HostWifiBridge.cpp`, `ClientSysUiBridge.cpp` |
| `OpenWsaDeviceHost.exe` | [src/DeviceHost](../src/DeviceHost), [src/Common](../src/Common) | Virtual display manager, gfxstream host backend, device IPC server, input/audio/camera/clipboard virtualization | `VirtualDisplayManager.cpp`, `DeviceHostIpcServer.cpp`, `DeviceHostMain.cpp` |
| `OpenWsaService.exe` | [src/Service](../src/Service), [src/Common](../src/Common) | VM lifecycle through Hyper-V HCS, VHDX and partition management, virtual bootloader and BCB handling, VirtioFS engine, HCN networking, WFP firewall isolation | `HcsVmHost.cpp`, `VirtualBootloader.cpp`, `VmConfigBuilder.cpp`, `HcnNetworkManager.cpp`, `VirtioFsEngine.cpp`, `VirtioPciTransport.cpp` |
| `OpenWsaRecovery.exe` | [src/Recovery](../src/Recovery), [src/Common](../src/Common) | Pixel-style bootloader, AOSP recovery UI, TCP `fastbootd`, image flasher, rollback and restore-stock operations | `RecoveryMain.cpp`, `RecoveryNetServer.cpp`, `RomFlasher.cpp` |
| `OpenWsaMediaProxy.exe` | [src/MediaProxy](../src/MediaProxy) | Media container/proxy helper for host-side media operations | `OpenWsaMediaProxy.cpp` |
| `WsaProxy.dll` | [src/Proxy](../src/Proxy) | COM proxy/stub for host-guest clients | `build_proxy.ps1` |
| `gfxstream_backend.dll` | third-party build | Host graphics backend for gfxstream | — |

### VM lifecycle

- The service creates and controls the guest with **Hyper-V HCS** (`HcsVmHost`, `VmConfigBuilder`).
- Guest disks follow a fixed LUN order: `system`, `vendor`, `system_ext`, `product`, `userdata`, `metadata`, `boot`, `misc`.
- `system`, `vendor`, `system_ext`, and `product` are **read-only**; `userdata` and `metadata` are writable.
- Supported lifecycle policies:
  - **As needed** — start on demand, shut down when idle.
  - **Partially running** — HCS pause with instant resume.
  - **Continuous** — always running.
- The bootloader reads the Android boot image (`ANDROID!` v3/v4) stored in `boot.vhdx`; the kernel is passed to the VM and the initrd is selected from `Tools\openwsa-initrd.img`, falling back to `Tools\initrd.img` when present.
- A Bootloader Control Block (BCB) in `misc.vhdx` tells the bootloader what to do next (boot normally, recovery, bootloader). See `BootloaderState.cpp` in `src/Common`.

### Display and input pipeline

1. The guest renders through Android **SurfaceFlinger** and the OpenWsa hardware composer (`hwcomposer.windows.so`).
2. The host **`DisplayHost`** receives per-task frames and presents them in a DirectComposition swap chain sized to the monitor ceiling.
3. Each app window clips the swap chain with `IDCompositionVisual::SetClip`; resizing updates layout without hot-plugging a display or restarting the app.
4. Input enters through Windows Raw Input and is forwarded over HvSocket; **TSF** provides text input, IME composition, and hardware keyboard handling.
5. GPU selection controls the adapter used by the zero-copy path: guest Vulkan → host Direct3D 11 via WDDM 2.0+ NT handles, with ANGLE/OpenGL ES as fallback.

See [GPU and display](GPU_AND_DISPLAY.md) and the [display pipeline diagram](assets/display-pipeline.svg) for the full version.

## Guest components

| Component | Source | Responsibility |
| :--- | :--- | :--- |
| `SystemUIApp.apk` | [OpenWsaSystemUI/](../OpenWsaSystemUI) | Freeform shell/window manager, keyguard handling, input method service, host bridge (`:58532`), theme/language/volume/SMTC/biometrics/privacy channels |
| `openwsa-system_server.jar` | [guest/framework/openwsa_system_server/](../guest/framework/openwsa_system_server) | Launch-parameter modifier, display-area policy, WSA notification interface |
| `openwsa-notifications.jar` | [guest/framework/openwsa_notifications/](../guest/framework/openwsa_notifications) | Notification bridge classes |
| HALs and services | [guest/hals/](../guest/hals) | Camera, composer3/HWC2, gralloc/mapper, audio, GNSS, health, input, GSK, vsock JNI |
| Init and mount tools | [guest/init/](../guest/init), [guest/tools/](../guest/tools) | First-stage ramdisk init, OpenWsa guest init, shared-folder mounting (`openwsa_mount_shared`), block helpers, suspend blocker |
| `WsaBridge` | [android/](../android) | Android-side bridge integration |
| SELinux policy | [sepolicy/](../sepolicy) | OpenWsa types, HAL rules, vendor mapping for WSA API 33, `system_ext` policy |
| Kernel configuration | [kernel/openwsa_x86_64.fragment](../kernel/openwsa_x86_64.fragment) | Hyper-V storage/net/vsock, virtio-gpu, 9p/VirtioFS, binderfs, SELinux, ext4/EROFS, and Android requirements |

### Boot sequence

<img src="assets/boot-flow.svg" alt="OpenWsa Next boot sequence in eight stages, from launching OpenWsa Next on Windows through bootloader, VM start, kernel and early init, Android services, SystemUI and desktop shell, first app window, to ready; with boot-menu branches and first-boot notes" width="100%" />

At a high level: the user launches an app or OpenWsa Start → the service checks the bootloader state and BCB → the VM starts with the fixed disk set → the virtual bootloader loads the `ANDROID!` boot image from `boot.vhdx` and the initrd → the Linux 6.6 kernel starts Android init, `openwsa_init`, and the mount helpers → Android system services, `openwsa-system_server`, and `SystemUIApp` come up → the desktop shell and bridges connect over HvSocket → the first app window appears. Hold **Shift** during the cold-boot splash to open the boot menu.

### Verified boot image contract

Custom ROMs and boot images must respect the OpenWsa boot contract:

- Standard **Android Boot Image v3 or v4** with the `ANDROID!` magic.
- **Kernel size limit: 64 MiB. Ramdisk size limit: 32 MiB.**
- Recovery accepts raw or Android sparse `.img` partition images and converts them to **dynamic-expanding VHDX** automatically.
- The kernel must include Hyper-V, virtio (GPU, net, vsock, console, input), 9p/VirtioFS, binderfs, and SELinux support required by the supplied kernel config fragment.

## The VM boundary: channels

Host and guest talk over a small, fixed set of channels rather than a shared filesystem or an exposed network. Each flow has exactly one path:

| Flow | Channel | Used by |
| :--- | :--- | :--- |
| Display frames | `virtio-gpu` + `gfxstream` (HvSocket for control) | DisplayHost ↔ SurfaceFlinger / composer |
| Input | HvSocket | Raw input, TSF text input ↔ Android input |
| Audio, camera, clipboard | HvSocket | DeviceHost ↔ guest HALs |
| Shared folder | `virtio-fs` / 9p | VirtioFsEngine ↔ `openwsa_mount_shared` |
| Networking | HCN virtual network adapter + WFP | HcnNetworkManager ↔ guest network stack |
| ADB | TCP `127.0.0.1:58526` relayed over HvSocket | `adb` ↔ Android adbd |
| Fastboot | TCP `5554` | `fastboot` ↔ RecoveryNetServer / fastbootd |
| SystemUI bridge | TCP `58532` (internal, WFP-allowed) | ClientSysUiBridge ↔ SystemUIApp |
| Bluetooth | vsock `22510` | HostBluetoothBridge ↔ guest Bluetooth integration |
| Wi-Fi | vsock `22511` | HostWifiBridge ↔ guest Wi-Fi integration |

## Storage model

| Partition | Format | Mode | Contents |
| :--- | :--- | :--- | :--- |
| `system` | ext4 in VHDX | Read-only | Android system image, framework, apps |
| `vendor` | ext4 in VHDX | Read-only | WSA-derived API 33 vendor, Windows HALs, ARM translation |
| `system_ext` | ext4 in VHDX | Read-only | System extensions, OpenWsa overlays and services |
| `product` | ext4 in VHDX | Read-only | Product apps and configuration |
| `userdata` | ext4 in VHDX | Read-write | User apps and data |
| `metadata` | ext4 in VHDX | Read-write | Android metadata partition |
| `boot` | VHDX containing boot image | — | `ANDROID!` boot image |
| `misc` | VHDX | Read-write | Bootloader Control Block (BCB) |

Integrity-protected system partitions are not mounted writable during normal use. Changes are delivered as boot images, Recovery add-ons, or `openwsa-rom-v1` packages — see [Flashing and recovery](FLASHING_AND_RECOVERY.md) and the [Custom ROM guide](CUSTOM_ROM_GUIDE.md).

## Security model

- **Network isolation by default** — WFP blocks unsolicited traffic between Android and the Windows host or private LAN ranges, while allowing internet access, DNS, and internal bridge ports. Users opt into LAN access in Advanced Settings.
- **SELinux** — Android runs with an enforcing policy, including modular mappings for the WSA-derived vendor image.
- **Bootloader state** — the virtual bootloader tracks locked/unlocked state, verifies boot images, and supports rollback snapshots in `C:\ProgramData\OpenWsaService\rollback\latest\`.
- **Code signing** — release host binaries are Authenticode-signed and timestamped. Private keys are never committed to the repository. See [SECURITY.md](../SECURITY.md).
- **No proprietary binaries in Git** — optional GMS, ARM translation, and other third-party binaries are only part of specific release archives, not the source tree.

## Repository map

| Path | Stack | Purpose |
| :--- | :--- | :--- |
| `src/` | C++20, WinUI 3, Win32, D3D11, HCS | Windows host binaries and shared libraries |
| `OpenWsaSystemUI/` | Java (Android 15) | SystemUI shell and host bridge APK |
| `guest/framework/` | Java | System-server and notification JARs |
| `guest/hals/` | C/C++ (Android NDK) | Hardware abstraction and bridge services |
| `guest/init/`, `guest/tools/` | C | Guest init, ramdisk init, mount and helper tools |
| `guest/overlays/` | Shell, Android resources | Build/deploy scripts and RRO overlays |
| `android/` | Java | `WsaBridge` integration |
| `sepolicy/` | SELinux CIL | Custom policy and vendor mapping |
| `kernel/` | Kernel config fragment | OpenWsa Linux 6.6 options |
| `tools/` | PowerShell, Python, shell | ROM packaging, OTA utilities, deployment helpers |
| `scripts/` | PowerShell, Python | Installer, release matrix builder, hotfix tools |
| `packaging/` | XML | MSIX package manifest |
| `docs/` | Markdown, SVG, HTML | Documentation, diagrams, and the static docs portal |

For file and line counts, see [SOURCE_INVENTORY.md](../SOURCE_INVENTORY.md).

## Related guides

- [Building from source](BUILDING.md) — build every host and guest component
- [GPU and display](GPU_AND_DISPLAY.md) — the rendering path in depth
- [Networking and bridges](NETWORKING_AND_BRIDGES.md) — ports, isolation, shared folder, bridges
- [Custom ROM guide](CUSTOM_ROM_GUIDE.md) — boot image and package contract
- [Contributing](../CONTRIBUTING.md) — where to start
