# Architecture

OpenWsa Next is split into a Windows host application stack and an Android guest system that runs inside a Hyper-V-based virtual machine. The host owns windows, graphics presentation, audio, devices, networking policy, and VM lifecycle. The guest runs Android 15 QPR2 with OpenWsa-specific framework, display, and integration components.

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
│    VHDX, WFP/HCN)   audio/camera/FS)                                     │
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

| Binary / project | Source | Responsibility |
| :--- | :--- | :--- |
| `OpenWsaSettings.exe` | `src/App`, `src/UI`, `src/Backend`, `src/Common` | WinUI 3 settings, desktop widget, control center, APK installer, localization, brand assets |
| `WsaClient.exe` (project `OpenWsaClient`) | `src/Client`, `src/Common` | Per-app and shell windows, DirectComposition display host, HvSocket proxy, TSF text input, audio/camera/notification hosts, Bluetooth and Wi-Fi bridges, self-test CLI |
| `OpenWsaDeviceHost.exe` | `src/DeviceHost`, `src/Common` | Virtual display manager, gfxstream host backend, device IPC server, input/audio/camera/clipboard virtualization |
| `OpenWsaService.exe` | `src/Service`, `src/Common` | VM lifecycle through Hyper-V HCS, VHDX and partition management, virtual bootloader and BCB handling, VirtioFS engine, HCN networking, WFP firewall isolation |
| `OpenWsaRecovery.exe` | `src/Recovery`, `src/Common` | Pixel-style bootloader, AOSP recovery UI, TCP `fastbootd`, image flasher, rollback and restore-stock operations |
| `OpenWsaMediaProxy.exe` | `src/MediaProxy` | Media container/proxy helper for host-side media operations |
| `WsaProxy.dll` | `src/Proxy` | COM proxy/stub for host-guest clients |
| `gfxstream_backend.dll` | third-party build | Host graphics backend for gfxstream |

### VM lifecycle

- The service creates and controls the guest with Hyper-V HCS.
- Guest disks follow a fixed LUN order: `system`, `vendor`, `system_ext`, `product`, `userdata`, `metadata`, `boot`, `misc`.
- `system`, `vendor`, `system_ext`, and `product` are read-only; `userdata` and `metadata` are writable.
- Supported lifecycle policies are **As needed**, **Partially running** (HCS pause/resume), and **Continuous**.
- The bootloader reads the Android boot image (`ANDROID!` v3/v4) stored in `boot.vhdx`; the kernel is passed to the VM and the initrd is selected from `Tools\openwsa-initrd.img` (falling back to `Tools\initrd.img` when present).

### Display and input pipeline

1. The guest renders through Android SurfaceFlinger and the vendor/OpenWsa hardware composer.
2. The host `DisplayHost` receives per-task frames and presents them in a DirectComposition swap chain sized to the monitor ceiling.
3. Each app window clips the swap chain with `IDCompositionVisual::SetClip`; resizing updates layout without hot-plugging a display or restarting the app.
4. Input enters through Windows Raw Input and is forwarded over HvSocket; TSF provides text input, IME composition, and hardware keyboard handling.
5. GPU selection controls the adapter used by the zero-copy path: guest Vulkan → host D3D11 via WDDM NT handles, with ANGLE/OpenGL ES as fallback.

## Guest components

| Component | Source | Responsibility |
| :--- | :--- | :--- |
| `SystemUIApp.apk` | `OpenWsaSystemUI/` | Freeform shell/window manager, keyguard handling, input method service, host bridge (`:58532`), system UI channels |
| `openwsa-system_server.jar` | `guest/framework/openwsa_system_server/` | Launch-parameter modifier, display-area policy, WSA notification interface |
| `openwsa-notifications.jar` | `guest/framework/openwsa_notifications/` | Notification bridge classes |
| HALs and services | `guest/hals/` | Camera, composer3/HWC2, gralloc/mapper, audio, GNSS, health, input, GSK, vsock JNI |
| Init and mount tools | `guest/init/`, `guest/tools/` | First-stage ramdisk init, OpenWsa guest init, shared-folder mounting, block helpers, suspend blocker |
| SELinux policy | `sepolicy/` | OpenWsa types, HAL rules, vendor mapping for WSA API 33, `system_ext` policy |
| Kernel configuration | `kernel/openwsa_x86_64.fragment` | Hyper-V storage/net/vsock, virtio-gpu, 9p/virtiofs, binderfs, SELinux, ext4/EROFS and Android requirements |

### Verified boot image contract

Custom ROMs and boot images must respect the OpenWsa boot contract:

- Standard Android Boot Image v3 or v4 with the `ANDROID!` magic.
- Kernel size limit: 64 MiB. Ramdisk size limit: 32 MiB.
- Recovery accepts raw or Android sparse `.img` partition images and converts them to dynamic-expanding VHDX automatically.
- The kernel must include Hyper-V, virtio (GPU, net, vsock, console, input), 9p/virtiofs, binderfs, and SELinux support required by the supplied kernel config fragment.

## Storage model

| Partition | Format | Mode | Contents |
| :--- | :--- | :--- | :--- |
| `system` | ext4 in VHDX | Read-only | Android system image, framework, apps |
| `vendor` | ext4 in VHDX | Read-only | WSA-derived API 33 vendor, Windows HALs, Houdini |
| `system_ext` | ext4 in VHDX | Read-only | System extensions, OpenWsa overlays/services |
| `product` | ext4 in VHDX | Read-only | Product apps and configuration |
| `userdata` | ext4 in VHDX | Read-write | User apps and data |
| `metadata` | ext4 in VHDX | Read-write | Android metadata partition |
| `boot` | VHDX containing boot image | — | `ANDROID!` boot image |
| `misc` | VHDX | Read-write | Bootloader Control Block (BCB) |

Integrity-protected system partitions are not mounted writable during normal use. Changes should be delivered as boot images, Recovery add-ons, or `openwsa-rom-v1` packages.

## Security model

- **Network isolation by default**: WFP blocks unsolicited traffic between Android and the Windows host or private LAN ranges, while allowing internet access, DNS, and internal bridge ports. Users can opt into LAN access in Advanced Settings.
- **SELinux**: Android runs with an enforcing policy, including modular mappings for the WSA vendor image.
- **Bootloader state**: the virtual bootloader tracks locked/unlocked state, verifies boot images, and supports rollback snapshots in `C:\ProgramData\OpenWsaService\rollback\latest\`.
- **Code signing**: release host binaries are Authenticode-signed and timestamped. Private keys are never committed to the repository.
- **No proprietary binaries in Git**: optional GMS, Houdini, and other third-party binaries are only part of specific release archives, not the source tree.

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
| `docs/` | Markdown | Documentation and assets |
