# Architecture

**Open WSA Next is two systems working as one.** A Windows host stack — written in C++20 with WinUI 3, Direct3D 11, and Hyper-V APIs — owns the windows, graphics presentation, audio, devices, networking policy, bootloader, recovery, and VM lifecycle. Inside a Hyper-V virtual machine, an Android 15 QPR2 guest (on a Linux 6.6 LTS kernel) runs apps and the Open WSA Next integration components that make them behave like desktop programs.

This page is the map for developers and curious power users. Each section links to the real source files so you can read the code next to the explanation - and never has to take a claim on faith.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

<img src="assets/architecture.svg" alt="Open WSA Next architecture: Windows host binaries OpenWsaSettings, WsaClient, OpenWsaDeviceHost, OpenWsaService, OpenWsaRecovery, OpenWsaMediaProxy, WsaProxy and gfxstream on the top; the VM boundary channel bus in the middle; the Android 15 guest with OpenWsaSystemUI, system_server, HALs, init and VirtioFS mount on the bottom" width="100%" />

*Host, VM boundary, and guest — one channel per flow.*

> [!TIP]
> **In this guide**
> 1. [The big picture](#the-big-picture)
> 2. [Processes, folders, and roles](#processes-folders-and-roles)
> 3. [The VM boundary: channels](#the-vm-boundary-channels)
> 4. [Host components in depth](#host-components-in-depth)
> 5. [Guest components](#guest-components)
> 6. [Boot sequence](#boot-sequence)
> 7. [Display and input pipeline](#display-and-input-pipeline)
> 8. [Storage and partitions](#storage-and-partitions)
> 9. [Networking, audio, and devices](#networking-audio-and-devices)
> 10. [Security model](#security-model)
> 11. [Repository map](#repository-map)
> 12. [Read the code in 10 minutes](#read-the-code-in-10-minutes)
> 13. [HTML and CSS in this guide](#html-and-css-in-this-guide)
> 14. [Failure modes and where to look](#failure-modes-and-where-to-look)

**TL;DR — the system in five sentences**

1. **Five Windows processes** cooperate: Settings, the desktop client, the device host, the VM service, and the recovery tool.
2. The **device host** owns the virtual displays and the graphics backend; the **client** owns each app's Win32 window and presents frames with Direct3D 11 + DirectComposition.
3. The **service** creates the Hyper-V VM through HCS, attaches eight fixed VHDX disks, wires HCN networking and WFP firewall isolation, and serves VirtioFS and HvSocket channels.
4. The **guest** is Android 15 QPR2 on Linux 6.6 LTS with Open WSA Next HALs, a Freeform shell (`OpenWsaSystemUI`), a launch-parameter modifier (`openwsa-system_server.jar`), init helpers, and SELinux policy.
5. Host and guest talk over a **small, fixed contract** — `virtio-gpu` + gfxstream, HvSocket, VirtioFS / 9p, HCN + WFP, and loopback TCP for ADB and fastbootd — so every flow has exactly one documented path.

---

## The big picture

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ Windows 11 x64                                                           │
│                                                                          │
│  OpenWsaSettings.exe        WsaClient.exe           OpenWsaRecovery.exe  │
│  (WinUI 3 settings,  ───►  (desktop windows,  ───►  (bootloader,         │
│   widget, installer)        input, graphics,        recovery,            │
│                             audio, notifications)   fastbootd)           │
│          │                        │                        │             │
│          ├──────────────┬─────────┴─────────┬──────────────┤             │
│          ▼              ▼                   ▼              ▼             │
│   OpenWsaService   OpenWsaDeviceHost   OpenWsaMediaProxy   WsaProxy.dll  │
│   (Hyper-V HCS,    (virtio GPU,        (media proxy)       (COM proxy)   │
│    VHDX, WFP/HCN)   virtual displays)                                    │
│          │                                                               │
│          └──────────────────┬──────────────────────────────────┘         │
│                             ▼                                            │
│                Hyper-V / HCS virtual machine                             │
│  ┌───────────────────────────────────────────────────────────────────┐   │
│  │ Linux 6.6 LTS (OpenWsa kernel fragment)                           │   │
│  │  Android 15 QPR2 (API 35), x86_64                                 │   │
│  │  system / vendor / system_ext / product (read-only VHDX)          │   │
│  │  userdata / metadata (read-write VHDX), boot / misc (VHDX)        │   │
│  │  OpenWsaSystemUI, openwsa-system_server, HALs, init, SEPolicy     │   │
│  └───────────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────────┘
```

**An analogy that holds up.** Think of two governments signing a treaty. The Windows host is the national government: it controls the roads (display), the borders (WFP firewall), the postal service (HvSocket), and the customs office (VirtioFS). Android is a self-governing region with its own laws (SELinux), its own courts (system_server), and its own public services (SurfaceFlinger, Zygote, SystemUI). The treaty is deliberately short: a fixed list of border crossings, each with a number and a protocol. Anything not listed at a crossing does not cross. Most bugs in a system like this are not in either government — they are in a misunderstanding about what crosses which border. That is why the [channel table](#the-vm-boundary-channels) is the single most important table on this page.

---

## Processes, folders, and roles

<img src="assets/doc-host-processes.svg" alt="Open WSA Next host processes, ports and channels: OpenWsaSettings, WsaClient, OpenWsaDeviceHost, OpenWsaService and OpenWsaRecovery, with the HvSocket, loopback TCP and VirtioFS channels they own" width="100%" />

**The five host processes and where their code lives:**

| Process (release name) | Source folders | Role | Key files | Channels and ports it owns |
| :--- | :--- | :--- | :--- | :--- |
| **`OpenWsaSettings.exe`** | `src/App`, `src/UI`, `src/Backend`, `src/Common` | WinUI 3 settings app, desktop widget, control center, APK installer, localization, brand assets | `src/App/App.cpp`, `src/UI/DesktopWidgetWindow.cpp`, `src/Backend/CompatWsaBackend.cpp`, `src/Backend/SystemUiHostBridge.cpp`, `src/Common/OpenWsaI18n.cpp` | Named pipe to the device host; COM to the service; `wsa-settings:` protocol |
| **`WsaClient.exe`** (project `OpenWsaClient`) | `src/Client`, `src/Common` | Desktop shell: per-app Win32 windows, DirectComposition `DisplayHost`, boot splash and boot menu hand-off, TSF text input, notifications, audio/camera hosts, Bluetooth and Wi-Fi bridges, self-test CLI | `src/Client/DisplayHost.cpp`, `src/Client/BootSplashWindow.cpp`, `src/Client/OpenWsaTsfTextStore.cpp`, `src/Client/HostBluetoothBridge.cpp`, `src/Client/HostWifiBridge.cpp`, `src/Client/ClientSysUiBridge.cpp` | Device-host pipe (opcode client), HvSocket proxy, vsock `22510` / `22511`, TCP `58532` (bridge client), ADB relay on `127.0.0.1:58526` |
| **`OpenWsaDeviceHost.exe`** | `src/DeviceHost`, `src/Common` | Virtual display manager, gfxstream host backend, device IPC server, input / audio / camera / clipboard virtualization | `src/DeviceHost/DeviceHostMain.cpp`, `src/DeviceHost/DeviceHostIpcServer.cpp`, `src/DeviceHost/VirtualDisplayManager.cpp` | Named pipe `\\.\pipe\OpenWsaDeviceHost_Stream_s<session>`, running mutex `Local\OpenWsaDeviceHostRunning_s<session>` |
| **`OpenWsaService.exe`** (shipped in the package as `WsaService\WsaService.exe`) | `src/Service`, `src/Common` | VM lifecycle through Hyper-V HCS, VHDX and partition management, virtual bootloader and BCB handling, VirtioFS engine, VirtioPCI transport, HCN networking, WFP firewall isolation | `src/Service/HcsVmHost.cpp`, `src/Service/VmConfigBuilder.cpp`, `src/Service/VirtualBootloader.cpp`, `src/Service/VirtioFsEngine.cpp`, `src/Service/VirtioPciTransport.cpp`, `src/Service/HcnNetworkManager.cpp` | HCS VM, HCN network, WFP filters, HvSocket template, 9p shares, COM `CLSID_OpenWsaServer` |
| **`OpenWsaRecovery.exe`** | `src/Recovery`, `src/Common` | Pixel-style bootloader, AOSP recovery UI, TCP fastbootd, image flasher, rollback and restore-stock operations | `src/Recovery/RecoveryMain.cpp`, `src/Recovery/RecoveryNetServer.cpp`, `src/Common/RomFlasher.cpp`, `src/Common/BootloaderState.cpp` | TCP `5554` (fastboot protocol), loopback ADB sideload via `58526` |
| **`OpenWsaMediaProxy.exe`** | `src/MediaProxy` | Host-side media container/proxy helper | `src/MediaProxy/OpenWsaMediaProxy.cpp` | Local process; launched on demand |
| **`WsaProxy.dll`** | `src/Proxy` | COM proxy/stub for the host's cross-process interfaces | `src/Proxy/OpenWsaProxy.idl`, `src/Proxy/build_proxy.ps1` | Registered by the MSIX manifest (`com2:ProxyStub`) |
| **`gfxstream_backend.dll`** | third-party build | Host graphics backend for gfxstream (`virtio-gpu`) | — | Loaded by the device host |

> [!NOTE]
> **Why does the release call the service `WsaService.exe` while `build.ps1` prints `OpenWsaService.exe`?** The MSBuild project `src/Service/OpenWsaService.vcxproj` has `TargetName` `OpenWsaService`, so a local build produces `OpenWsaService.exe` in `src\Service\bin\x64\Release\`. The MSIX manifest (`packaging/AppxManifest.OpenWsa.xml`) registers the packaged service as `WsaService\WsaService.exe` with the service name `WsaService`, and the service's version resource declares `OriginalFilename` `WsaService.exe`. Both names refer to the same service; the release layout is the one the manifest describes.

**How the host processes talk to each other:**

```mermaid
flowchart TB
    subgraph UI["User-facing host processes"]
        S["OpenWsaSettings.exe<br/>settings · widget · installer"]
        C["WsaClient.exe<br/>windows · DisplayHost · TSF · bridges"]
        R["OpenWsaRecovery.exe<br/>bootloader · recovery · fastbootd"]
    end
    subgraph Core["Core host processes"]
        D["OpenWsaDeviceHost.exe<br/>virtual displays · gfxstream · device IPC"]
        V["OpenWsaService.exe<br/>HCS VM · VHDX · HCN/WFP · VirtioFS"]
        P["OpenWsaMediaProxy.exe"]
    end
    S -->|"named pipe · opcodes 100–121"| D
    S -->|"COM · CLSID_OpenWsaServer"| V
    C -->|"named pipe · opcodes 1–20 / 100–121"| D
    C -->|"HvSocket proxy · ADB relay 58526"| V
    R -->|"COM / shared boot state"| V
    V -->|"gfxstream backend"| D
    V -->|"boots and stops"| VM["Hyper-V VM<br/>Android 15 QPR2 guest"]
    D -->|"virtio-gpu frames"| VM
    C -->|"vsock 22510 / 22511 · TCP 58532"| VM
```

**Ports and channels at a glance:**

| Port / endpoint | Protocol | Direction | Purpose | Code |
| :--- | :--- | :--- | :--- | :--- |
| `58526` | TCP loopback `127.0.0.1` / `[::1]` | Host → guest `vsock:5555` and recovery ADB | ADB (`adb connect 127.0.0.1:58526`) and Recovery sideload | `src/Client/`, `src/Service/` |
| `5554` | TCP loopback `127.0.0.1` | Host → Recovery / `fastbootd` | Fastboot protocol (`fastboot -s tcp:127.0.0.1:5554 …`) | `src/Recovery/RecoveryNetServer.cpp` |
| `58532` | TCP (internal, WFP-permitted) | Host ↔ guest | SystemUI host bridge: locale, theme, volume, SMTC, Hello, privacy | `src/Client/ClientSysUiBridge.cpp`, `src/Backend/SystemUiHostBridge.cpp`, `OpenWsaSystemUI/` |
| `22510` | vsock (Hyper-V HvSocket) | Guest → host | Bluetooth bridge JSON-RPC (`openwsa-bt-v1`) | `src/Client/HostBluetoothBridge.cpp` |
| `22511` | vsock (Hyper-V HvSocket) | Guest → host | Wi-Fi bridge JSON-RPC (`openwsa-wifi-v1`, read-only) | `src/Client/HostWifiBridge.cpp` |
| `\\.\pipe\OpenWsaDeviceHost_Stream_s<session>` | Named pipe (overlapped I/O) | Settings / Client ↔ DeviceHost | Desktop-to-device-host opcode protocol | `src/Common/DeviceHostIpcProtocol.h` |
| VirtioFS / 9p | `virtio-fs` and 9p shares | Host ↔ guest | Shared folder (`windows_user` → `/sdcard/Windows`), `shared_tmp`, `shared_anr`, `shared_tombstone` | `src/Service/VirtioFsEngine.cpp`, `guest/tools/openwsa_mount_shared.c` |
| `virtio-gpu` + gfxstream | Virtio PCI + shared memory | Guest ↔ host | Display frames and GPU command streams | `src/DeviceHost/`, `src/Service/VirtioPciTransport.cpp` |

> [!WARNING]
> Every port above is loopback-only or a virtual channel by design. Never forward `58526`, `5554`, or `58532` to a physical network interface. Details: [Networking and bridges](NETWORKING_AND_BRIDGES.md).

---

## The VM boundary: channels

Host and guest talk over a small, fixed set of channels rather than a shared filesystem or an exposed network. Each flow has exactly one path:

| Flow | Channel | Used by |
| :--- | :--- | :--- |
| **Display frames** | `virtio-gpu` + `gfxstream` (HvSocket for control) | `DisplayHost` ↔ SurfaceFlinger / `hwcomposer.windows.so` |
| **Input** | HvSocket | Raw input and TSF text input ↔ Android input |
| **Audio, camera, clipboard** | HvSocket | DeviceHost ↔ guest HALs |
| **Shared folder** | `virtio-fs` / 9p | `VirtioFsEngine` ↔ `openwsa_mount_shared` |
| **Networking** | HCN virtual network adapter + WFP | `HcnNetworkManager` ↔ guest network stack |
| **ADB** | TCP `127.0.0.1:58526` relayed over HvSocket | `adb` ↔ Android `adbd` |
| **Fastboot** | TCP `5554` | `fastboot` ↔ `RecoveryNetServer` / `fastbootd` |
| **SystemUI bridge** | TCP `58532` (internal, WFP-allowed) | `ClientSysUiBridge` ↔ `OpenWsaSystemUI` |
| **Bluetooth** | vsock `22510` | `HostBluetoothBridge` ↔ guest Bluetooth integration (host side available; guest side planned) |
| **Wi-Fi** | vsock `22511` | `HostWifiBridge` ↔ guest Wi-Fi integration (host side available; guest side planned) |
| **Boot** | `boot.vhdx` + `misc.vhdx` (BCB) + kernel cmdline | `VirtualBootloader` ↔ Android init |

**Why a fixed contract instead of "just give the guest a network"?** Three reasons, each visible in the code:

1. **Security.** A guest with unrestricted host networking can reach every service on your PC. A guest with a WFP-filtered NAT adapter and a handful of loopback relays can only reach what the host explicitly relays. The filters in `HcnNetworkManager.cpp` (see [Networking, audio, and devices](#networking-audio-and-devices)) are short precisely because the surface is small.
2. **Debuggability.** When a frame is black, there is one place to look: the gfxstream/`DisplayHost` path. When typing fails, there is one place to look: the HvSocket input path and the TSF text store.
3. **Portability.** A custom ROM author only has to satisfy this contract — eight disks in a fixed order, a v3/v4 boot image, the kernel options in the fragment, and the guest-side Open WSA Next integration. See the [Custom ROM guide](CUSTOM_ROM_GUIDE.md).

### The contract in code

**`src/Service/VmConfigBuilder.cpp`** assembles the VM: kernel command line, disks, HvSocket endpoint, shared-memory device, 9p shares, and firewall rules. The disk order is the storage contract:

```cpp
// 2. Six ordered VHDX disks
const std::wstring sysPath = JoinChildPath(params.installPath, L"system.vhdx");
const std::wstring venPath = JoinChildPath(params.installPath, L"vendor.vhdx");
const std::wstring sysExtPath = JoinChildPath(params.installPath, L"system_ext.vhdx");
const std::wstring prodPath = JoinChildPath(params.installPath, L"product.vhdx");

const wchar_t* ext4Str = InternString(L"ext4");
const wchar_t* emptyStr = InternString(L"");
disks_.push_back({InternString(sysPath),    ext4Str, emptyStr, kWslCoreDiskFlagReadOnly | kWslCoreDiskFlagRootFs, 0});
disks_.push_back({InternString(venPath),    ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(sysExtPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(prodPath),   ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(params.userdataVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
disks_.push_back({InternString(params.metadataVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
if (!params.bootVhdxPath.empty()) {
    disks_.push_back({InternString(params.bootVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
}
if (!params.miscVhdxPath.empty()) {
    disks_.push_back({InternString(params.miscVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
}
```

The HvSocket endpoint is created with a fixed SDDL so only the intended package identity and administrators can connect:

```cpp
constexpr const wchar_t* kHvSocketSddl =
    L"D:P(A;;FA;;;AU)(A;;FA;;;S-1-15-3-4120862662-1149765626-4064695116-299589112-4208539117-2961988684-1460418210)";
```

And the 9p/VirtioFS shares are declared next to the disks — `shared_tmp` always, the user folder as `windows_user` when sharing is enabled, and the ANR/tombstone diagnostic directories:

```cpp
AddPlan9Share(activeDeviceGuid_, L"shared_tmp", 0, false, params.sharedTmpPath.c_str());
if (!params.windowsUserPath.empty()) {
    AddPlan9Share(activeDeviceGuid_, L"windows_user", 1, true, params.windowsUserPath.c_str());
}
AddPlan9Share(activeDeviceGuid_, L"shared_anr", 2, true, params.sharedAnrPath.c_str());
AddPlan9Share(activeDeviceGuid_, L"shared_tombstone", 2, true, params.sharedTombstonePath.c_str());
```

The kernel command line base is equally explicit:

```cpp
L"androidboot.hardware=windows_x86_64 androidboot.veritymode=enforcing "
L"loglevel=7 transparent_hugepage=never swiotlb=noforce ";
```

...followed by `androidboot.fstab_suffix=…windows`, optional BitLocker protection flag, and other parameters. `androidboot.hardware=windows_x86_64` is what tells the guest which `init` and HAL setup to select; `androidboot.veritymode=enforcing` keeps verified boot semantics intact.

---

## Host components in depth

### Settings, widget, and backend (`OpenWsaSettings.exe`)

- **`src/App/App.cpp`** — process entry, single-instance handling, tray, restart handoff, diagnostics.
- **`src/UI/`** — WinUI 3 pages: Home, Apps, Widgets, System, Advanced, About; the desktop widget and floating App Box live in `DesktopWidgetWindow.cpp`; theming tokens in `UiTheme.h`.
- **`src/Backend/`** — configuration persistence (`WsaSettingsStore`), app list sync and silent APK installation (`WsaAppsStore`), the SystemUI host bridge (`SystemUiHostBridge`), and the legacy-compatible backend surface (`CompatWsaBackend`).
- **`src/Common/`** — shared localization (`OpenWsaI18n`), IPC protocol, brand icon, bootloader state, ROM flasher.

The settings app is a **WinUI 3 desktop application with package identity**: its `AppxManifest.xml` entry point is `Windows.FullTrustApplication`, and it registers the `wsa-settings:` URI scheme that the installer launches.

```xml
<Application Id="SettingsApp" Executable="OpenWsaSettings\OpenWsaSettings.exe" EntryPoint="Windows.FullTrustApplication">
  <uap:VisualElements DisplayName="Open WSA Next"
                      Description="Open WSA Next Settings"
                      Square150x150Logo="Images\MedTile.png"
                      Square44x44Logo="Images\AppList.png"
                      BackgroundColor="transparent">
    <uap:DefaultTile Wide310x150Logo="Images\WideTile.png"
                     Square71x71Logo="Images\SmallTile.png"
                     Square310x310Logo="Images\LargeTile.png" />
    <uap:SplashScreen Image="Images\SplashScreen.png" />
  </uap:VisualElements>
  <Extensions>
    <uap:Extension Category="windows.protocol">
      <uap3:Protocol Name="wsa-settings" />
    </uap:Extension>
  </Extensions>
</Application>
```

*Excerpt from [`packaging/AppxManifest.OpenWsa.xml`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/packaging/AppxManifest.OpenWsa.xml).*

### The desktop client (`WsaClient.exe`)

`src/Client` is the biggest host module. Its jobs:

| Area | Files | What it does |
| :--- | :--- | :--- |
| **Display** | `DisplayHost.cpp`, `DisplayHost.h` | Per-task swap chains, DirectComposition visuals, `SetClip` live resize, first-frame and device-removed handling |
| **Window chrome** | `BootSplashWindow.cpp`, `HostBluetoothBridge.cpp`, `NotificationHost.cpp` | Cold-boot splash and boot-menu trigger, toast activation, notification host |
| **Text input** | `OpenWsaTsfTextStore.cpp` | Native TSF text store and IME composition for Android text fields |
| **Session** | `VmHostSession.cpp`, `ClientMain.cpp`, `CliDispatch.cpp`, `WsaClientComServer.cpp` | Session lifecycle, command-line dispatch (`--self-test`, `--test-bridges`), COM server classes |
| **Device-host client** | `DeviceHostIpcClient.cpp` | Overlapped pipe client for the opcode protocol |
| **HvSocket and relays** | `HvSocketProxy.cpp`, `RcmServer.cpp`, `VirtioFsHostClient.cpp`, `VirtioGpuDevice.cpp` | ADB relay (`58526`), RCM server, shared-folder host client, virtio-gpu client |
| **System integration** | `ClientSysUiBridge.cpp`, `HostBluetoothBridge.cpp`, `HostWifiBridge.cpp`, `AppsSyncHost.cpp`, `AudioInHost.cpp`, `AudioOutHost.cpp`, `CameraHost.cpp` | SystemUI TCP bridge (`58532`), vsock bridges (`22510`, `22511`), app and icon sync, audio and camera hosts |

The single most quoted excerpt in this project is the **live-resize fast path** in `src/Client/DisplayHost.cpp`:

```cpp
// SwapChain is allocated at full monitor ceiling (zero ResizeBuffers stalls), and hardware
// DirectComposition SetClip cleanly crops strictly to [0, 0, min(cw, scW), min(ch, scH)] at 144Hz
// while Android reflows live at 40-60 FPS via zero-hotplug Freeform UpdateAndroidWindow!
win.dcompScale->SetScaleX(1.0f);
win.dcompScale->SetScaleY(1.0f);
const float clipW = static_cast<float>((std::min)(static_cast<uint32_t>(cw), scW));
const float clipH = static_cast<float>((std::min)(static_cast<uint32_t>(ch), scH));
const D2D_RECT_F clipRc{0.0f, 0.0f, clipW, clipH};
win.dcompVisual->SetClip(clipRc);
dcompDevice_->Commit();
```

The matching resize path avoids reallocating the swap chain whenever the existing one is large enough:

```cpp
// Zero-ResizeBuffers Fast Path (DirectComposition):
// SwapChain is allocated at full monitor ceiling (e.g. 1920x1080) and hardware-clipped
// via IDCompositionVisual::SetClip(0, 0, min(cw, scW), min(ch, scH)) -> 0ms stalls on resize!
const bool dcompFits = (win.dcompVisual != nullptr) &&
    (width <= win.allocatedScW && height <= win.allocatedScH && win.scFormat == targetFmt);
```

The full explanation is in [GPU and display](GPU_AND_DISPLAY.md).

### The device host (`OpenWsaDeviceHost.exe`)

The device host is the **backend behind the desktop shell's windows**. It creates virtual displays, receives layers and pixels from the guest-side gfxstream path, routes frames to the client, and virtualizes input, audio, camera, and clipboard. Settings and the client talk to it through a **one-way, event-driven opcode protocol** defined in [`src/Common/DeviceHostIpcProtocol.h`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Common/DeviceHostIpcProtocol.h):

```cpp
// Pure event-driven one-way opcodes (ZERO per-frame ACK, ZERO periodic ping-pong).
enum class DhMsgType : uint32_t {
    // --- DeviceHost -> UI Shell (pure one-way pushes) ---
    ServerHello            = 1,   // Adapter LUID, display size, running/boot state
    WindowCreateOrUpdate   = 2,
    WindowFocus            = 3,
    WindowDestroy          = 4,
    RefreshAllWindowIcons  = 5,
    // …
    PresentGskLayers       = 12,  // Coalesced in sender queue: never stalls Producer/gfxstream!
    PresentPixels          = 13,
    // …
    SetDisplayBounds       = 19,
    SessionExited          = 20,  // VM exited cleanly -> UI shell should exit too

    // --- UI Shell -> DeviceHost (pure one-way pushes) ---
    UiHello                = 100, // uiPid, displayWidth, displayHeight
    MouseInput             = 101,
    KeyInput               = 102,
    UiWindowFocus          = 103,
    CloseTask              = 104,
    ResizeTask             = 105,
    // …
    StartSession           = 112, // showBootSplash + optional launchUri
    LaunchUri              = 113,
    // …
    UiThemeChanged         = 119, // Windows Dark/Light + Accent RGB -> Android UiMode + Material You Monet
    TouchInput             = 120, // Native Windows WM_POINTER multi-touch & stylus (up to 10 contacts)
    ImeComposingText       = 121, // Live inline IME pre-edit string (UTF-16LE + int32 cursorPos) -> setComposingText
};
```

Every message is a `FrameHeader { uint32_t type; uint32_t size; }` followed by a packed payload (for example `WindowCreateOrUpdateHeader`, `ResizeTaskPayload`, `ThemeSyncPayload`). The transport is an overlapped named pipe (`ReadExactOverlapped` / `WriteExactOverlapped`) so the reader sleeps at 0% CPU and wakes instantly on a message or a stop event. The pipe name includes the Windows session ID, so two logged-in users each get their own device host:

```cpp
inline std::wstring GetDeviceHostStreamPipeName() {
    DWORD sessionId = 0;
    ProcessIdToSessionId(GetCurrentProcessId(), &sessionId);
    return L"\\\\.\\pipe\\OpenWsaDeviceHost_Stream_s" + std::to_wstring(sessionId);
}
```

**Why one-way messages?** Frame presentation happens 60–144 times per second. A request/response protocol would double the message count and let a busy UI thread stall the graphics producer. With one-way pushes plus a coalescing sender queue for `PresentGskLayers`, the slowest consumer simply drops stale frames instead of back-pressuring the guest.

### The VM service (`OpenWsaService.exe` / `WsaService.exe`)

| File | Responsibility |
| :--- | :--- |
| `src/Service/ServiceMain.cpp`, `WsaServiceCom.cpp` | Service entry point, COM server `CLSID_OpenWsaServer`, lifecycle commands from Settings |
| `src/Service/HcsVmHost.cpp`, `HcsJsonBuilder.cpp`, `WslCoreHost.cpp`, `WslCoreAbi.h` | Create, start, pause, resume, and stop the Hyper-V compute system through HCS; serialize the VM configuration JSON |
| `src/Service/VmConfigBuilder.cpp` | Kernel command line, ordered VHDX disks, HvSocket SDDL, shared-memory device, 9p shares, firewall rules |
| `src/Service/VirtualBootloader.cpp`, `src/Common/BootloaderState.cpp` | Virtual bootloader decisions, locked/unlocked state, Bootloader Control Block (BCB) in `misc.vhdx`, one-shot boot commands |
| `src/Service/HcnNetworkManager.cpp` | HCN network creation, NAT gateway and DNS discovery, WFP isolation filters |
| `src/Service/VirtioFsEngine.cpp` | Host side of the VirtioFS/9p shared folder |
| `src/Service/VirtioPciTransport.cpp` | Virtio PCI transport for shared-memory ("latte") and future virtio devices |
| `src/Service/VmEventServer.cpp`, `HdvDeviceHost.cpp` | VM event notifications; HVL-based device host support |
| `src/Common/RomFlasher.cpp`, `RomFlasher.h` | Rollback snapshots, partition flashing, raw/sparse image conversion to dynamic VHDX, `openwsa-rom-v1` packages |

**VM lifecycle modes** are implemented here and selected in Settings:

| Mode | Behaviour | How it is wired |
| :--- | :--- | :--- |
| **As needed** | Starts when an app or Settings needs Android, shuts down when idle | Default on-demand start path |
| **Partially running** | HCS pause with instant resume; memory stays allocated | HCS pause/resume via `HcsVmHost.cpp` |
| **Continuous** | Always running | Manifest startup tasks `ContinuousVirtualMachine` (`/restart 0`) and `PartiallyRunningVirtualMachine` (`/partiallyrunning`), both `Enabled="false"` by default |

### Recovery (`OpenWsaRecovery.exe`)

Recovery is a full host application, not a menu in the service. It renders the Pixel-style boot menu and the AOSP recovery UI with Direct2D (`RecoveryMain.cpp`), serves the fastboot protocol over TCP `5554` (`RecoveryNetServer.cpp`), and calls into the shared flasher (`src/Common/RomFlasher.cpp`) to snapshot, convert, verify, and write partitions. Its contract lives in one header, [`src/Common/RomFlasher.h`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Common/RomFlasher.h):

```cpp
inline constexpr const wchar_t* kRollbackRootDir = L"C:\\ProgramData\\OpenWsaService\\rollback";
inline constexpr const wchar_t* kRollbackLatestDir = L"C:\\ProgramData\\OpenWsaService\\rollback\\latest";

// Returns canonical partition name ("boot", "system", "product", "system_ext", "vendor") or empty if unsupported.
std::wstring NormalizePartitionName(const std::wstring& name);
// …
// Pure native C++ MS-VHDX Dynamic Expanding creator (zero WSL / zero Admin required).
// Supports BOTH raw ext4/erofs/raw .img files AND Android sparse .img files (0xED26FF3A),
// automatically skipping all-zero 2MB blocks so output VHDX stays compact & dynamic.
bool ConvertImageToDynamicVhdx(
    const std::wstring& srcImgPath,
    const std::wstring& dstVhdxPath,
    const FlashLogCallback& logCb = nullptr,
    const FlashProgressCallback& progressCb = nullptr,
    std::wstring* errorOut = nullptr);
```

The detailed workflow is in [Flashing and recovery](FLASHING_AND_RECOVERY.md).

### Media proxy and COM proxy

- **`OpenWsaMediaProxy.exe`** (`src/MediaProxy/OpenWsaMediaProxy.cpp`) is a small host process that sits beside the media path; it is built by `build.ps1` like the other host binaries.
- **`WsaProxy.dll`** (`src/Proxy/`) is the COM proxy/stub generated from `OpenWsaProxy.idl`. The manifest registers it under `com2:ProxyStub` with CLSID `76913B52-F9EB-4FAE-8DE7-24C20BDCF37B`, and lists the interfaces that marshal through it. It is built separately with `.\src\Proxy\build_proxy.ps1`.

---

## Guest components

| Component | Source | Responsibility |
| :--- | :--- | :--- |
| **`SystemUIApp.apk`** | [`OpenWsaSystemUI/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/OpenWsaSystemUI) | Freeform shell and window manager (`OpenWsaShellManager`), keyguard handling, input method service, host bridge on `:58532`, theme / language / volume / SMTC / biometrics / privacy channels |
| **`openwsa-system_server.jar`** | [`guest/framework/openwsa_system_server/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/guest/framework/openwsa_system_server) | Launch-parameter modifier (`WsaLaunchParamsModifier`), display-area policy (`WsaDisplayAreaPolicyProvider`), WSA notification interface |
| **`openwsa-notifications.jar`** | [`guest/framework/openwsa_notifications/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/guest/framework/openwsa_notifications) | Notification bridge classes (`IWsaNotifications`, `WsaNotifications`) |
| **HALs and services** | [`guest/hals/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/guest/hals) | Camera (`openwsa_camera_hal.c`), composer3 / HWC2 (`openwsa_composer3_service.c`, `openwsa_hwc2.c`), gralloc / mapper (`openwsa_allocator_service.c`, `openwsa_mapper5.c`), audio (`audio_primary_openwsa.c`), GNSS, health, input (`openwsa_inputd.c`), GSK (`openwsa_gsk_service.c`, `openwsa_gsk_ndk.cpp`), vsock JNI (`openwsa_vsock_jni.c`) |
| **Init and mount tools** | [`guest/init/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/guest/init), [`guest/tools/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/guest/tools) | First-stage ramdisk init (`openwsa_ramdisk_init.c`), Open WSA Next guest init (`openwsa_init.c`), bridge relay (`openwsa_bridge_relay.c`), shared-folder mounter (`openwsa_mount_shared.c`), block helpers (`openwsa_block_setup.c`, `openwsa_block_symlinks.c`), suspend blocker, virtio port helper |
| **`WsaBridge`** | [`android/WsaBridge.java`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/android/WsaBridge.java) | Android-side bridge integration |
| **SELinux policy** | [`sepolicy/`](https://github.com/Open-Source-WSA/Open-WSA-Next/tree/main/sepolicy) | Open WSA Next types, HAL rules, vendor mapping for WSA API 33, `system_ext` policy |
| **Kernel configuration** | [`kernel/openwsa_x86_64.fragment`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/kernel/openwsa_x86_64.fragment) | Hyper-V storage/net/vsock, virtio-gpu, 9p/VirtioFS, binderfs, SELinux, ext4/EROFS, and Android requirements |

### The shared folder mounter in full

`guest/tools/openwsa_mount_shared.c` is small enough to read in one sitting, and it is a good example of a guest component that exists only because of the host/guest contract. The host exports a 9p share named `windows_user`; this tool mounts it as `virtiofs` at a target directory (for example `/sdcard/Windows`) with the right SELinux context:

```c
int main(int argc, char** argv) {
    if (argc < 3) {
        klog("<3>openwsa_mount_shared: usage: <virtiofs_tag> <target_dir> [selinux_ref_dir]\n");
        return 1;
    }
    const char* tag = argv[1];
    const char* target = argv[2];
    const char* ref_dir = (argc >= 4) ? argv[3] : NULL;

    mkdir(target, 02770);

    char ctx[256];
    memset(ctx, 0, sizeof(ctx));
    char opts[384];
    memset(opts, 0, sizeof(opts));

    if (ref_dir && ref_dir[0] != '\0') {
        ssize_t n = getxattr(ref_dir, "security.selinux", ctx, sizeof(ctx) - 1);
        if (n > 0) {
            while (n > 0 && (ctx[n - 1] == '\0' || ctx[n - 1] == '\n')) --n;
            ctx[n] = '\0';
            // Quote SELinux context when it contains commas (e.g. :s0:c64,c256,c512,c768),
            // otherwise Linux mount(2) splits on commas and fails with EINVAL (22)!
            if (strchr(ctx, ',') != NULL) {
                snprintf(opts, sizeof(opts), "context=\"%s\"", ctx);
            } else {
                snprintf(opts, sizeof(opts), "context=%s", ctx);
            }
        }
    }
    if (opts[0] == '\0') {
        snprintf(opts, sizeof(opts), "context=u:object_r:media_rw_data_file:s0");
    }

    if (mount(tag, target, "virtiofs", MS_NOSUID | MS_NODEV | MS_NOATIME, opts) != 0) {
        if (errno == EBUSY) {
            klog("<6>openwsa_mount_shared: %s already mounted on %s\n", tag, target);
            return 0;
        }
        int first_err = errno;
        const char* fallback_opts = "context=u:object_r:media_rw_data_file:s0";
        if (strcmp(opts, fallback_opts) != 0 &&
            mount(tag, target, "virtiofs", MS_NOSUID | MS_NODEV | MS_NOATIME, fallback_opts) == 0) {
            klog("<6>openwsa_mount_shared: mounted virtiofs '%s' -> %s (%s, fallback after errno=%d)\n",
                 tag, target, fallback_opts, first_err);
            return 0;
        }
        klog("<4>openwsa_mount_shared: mount(%s -> %s, %s) failed errno=%d\n", tag, target, opts, first_err);
        return 0; // non-fatal when user folder sharing is disabled
    }
    klog("<6>openwsa_mount_shared: mounted virtiofs '%s' -> %s (%s)\n", tag, target, opts);
    return 0;
}
```

**Why the quoting branch matters:** Android's SELinux MLS categories look like `:s0:c64,c256,c512,c768`. The kernel's `mount(2)` option parser splits on commas before the filesystem ever sees the option, so an unquoted `context=u:object_r:…:s0:c64,c256` becomes two bogus options and fails with `EINVAL`. v2.3.0 added the quoting branch and a fallback to the plain `media_rw_data_file` context — see the [changelog](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CHANGELOG.md).

### SELinux policy: reading CIL

The `sepolicy/` folder is a modular CIL policy: `10_openwsa_types.cil` declares types, `20_openwsa_hal_rcm_gsk.cil`, `30_openwsa_hal_graphics_media.cil`, `40_openwsa_platform_fs.cil`, and `50_openwsa_boot_misc_m3.cil` declare rules, and `00_aosp_vendor_hal_base.cil` supplies the AOSP vendor HAL base. `build_openwsa_sepolicy.py` compiles them. A type declaration is two lines — the type and its object role:

```cil
; OpenWSA SELinux Policy — Module 10: OpenWSA Custom Types, Domains & Attributes
; Version-parameterized (@VER@) for Android 14 (33.0/34.0) and Android 15 (202404).

(type inputsvc)
(roletype object_r inputsvc)
(type inputsvc_exec)
(roletype object_r inputsvc_exec)
(type label_block_devices)
(roletype object_r label_block_devices)
(type label_block_devices_exec)
(roletype object_r label_block_devices_exec)
(type label_virtio_ports)
(roletype object_r label_virtio_ports)
(type label_virtio_ports_exec)
(roletype object_r label_virtio_ports_exec)
```

`@VER@` is a placeholder substituted by the policy build script for each Android version, which is how one policy tree serves both the Android 14-era vendor mappings and the Android 15 baseline.

### The kernel fragment

`kernel/openwsa_x86_64.fragment` is applied on top of the Android 15 common kernel (`android15-6.6-lts`) configuration. It is a plain Kconfig fragment:

```text
# OpenWSA x86_64 Kernel Fragment (applied on top of wsa_orig.config migrated to android15-6.6-lts)
CONFIG_LOCALVERSION="-openwsa"
CONFIG_LOCALVERSION_AUTO=n
CONFIG_WERROR=n
CONFIG_SECTION_MISMATCH_WARN_ONLY=y
CONFIG_LTO_NONE=y
# …

# Hyper-V / WSLCore virtualization stack (built-in =y)
CONFIG_HYPERVISOR_GUEST=y
CONFIG_PARAVIRT=y
CONFIG_HYPERV=y
CONFIG_HYPERV_TIMER=y
CONFIG_HYPERV_STORAGE=y
CONFIG_HYPERV_NET=y
CONFIG_HYPERV_VSOCKETS=y
CONFIG_HYPERV_BALLOON=y
CONFIG_HYPERV_KEYBOARD=y
CONFIG_PCI=y
```

> [!IMPORTANT]
> A custom kernel that omits `CONFIG_HYPERV_STORAGE`, `CONFIG_HYPERV_VSOCKETS`, `CONFIG_HYPERV_NET`, the virtio drivers, 9p/VirtioFS, binderfs, or SELinux will not boot the Open WSA Next guest — or will boot without displays, shared folders, or networking. Start from this fragment.

---

## Boot sequence

<img src="assets/boot-flow.svg" alt="Open WSA Next boot sequence in eight stages, from launching Open WSA Next on Windows through bootloader, VM start, kernel and early init, Android services, SystemUI and desktop shell, first app window, to ready; with boot-menu branches and first-boot notes" width="100%" />

At a high level: the user launches an app or Open WSA Next → the service checks the bootloader state and BCB → the VM starts with the fixed disk set → the virtual bootloader loads the `ANDROID!` boot image from `boot.vhdx` and the initrd → the Linux 6.6 kernel starts Android init, `openwsa_init`, and the mount helpers → Android system services, `openwsa-system_server`, and `SystemUIApp` come up → the desktop shell and bridges connect over HvSocket → the first app window appears. Hold **<kbd>Shift</kbd>** during the cold-boot splash to open the boot menu.

**The eight stages in detail:**

| Stage | Who acts | What happens | Where to look |
| :---: | :--- | :--- | :--- |
| **1. Launch** | User, `WsaClient.exe` or `OpenWsaSettings.exe` | An app, the Start menu shortcut, or the `wsa://` protocol handler asks for a session. The client shows the cold-boot splash. | `src/Client/BootSplashWindow.cpp`, `src/Client/VmHostSession.cpp` |
| **2. Bootloader decision** | Service + virtual bootloader | Reads the lock state and the Bootloader Control Block in `misc.vhdx`; decides normal boot, recovery, or bootloader. A <kbd>Shift</kbd> key during the splash requests the boot menu. | `src/Service/VirtualBootloader.cpp`, `src/Common/BootloaderState.cpp` |
| **3. VM start** | `OpenWsaService.exe` | Creates the HCS compute system with `VmConfigBuilder` output: kernel cmdline, eight VHDX disks in fixed LUN order, HvSocket endpoint, shared memory device, 9p shares. Applies HCN networking and WFP filters. | `src/Service/HcsVmHost.cpp`, `VmConfigBuilder.cpp`, `HcnNetworkManager.cpp` |
| **4. Kernel and initrd** | Linux 6.6 guest kernel | The virtual bootloader loads the `ANDROID!` boot image (v3/v4) from `boot.vhdx`, selects the initrd (`Tools\openwsa-initrd.img`, falling back to `Tools\initrd.img`), and starts `/init`. Limits: kernel ≤ 64 MiB, ramdisk ≤ 32 MiB. | `src/Service/VirtualBootloader.cpp`, `guest/init/openwsa_ramdisk_init.c` |
| **5. Early guest init** | `openwsa_ramdisk_init.c`, `openwsa_init.c`, `openwsa_mount_shared`, block helpers | Sets up block device symlinks, mounts partitions, mounts the shared folder (`windows_user` → `/sdcard/Windows`), starts the bridge relay, enforces SELinux. | `guest/init/`, `guest/tools/` |
| **6. Android services** | Android `init`, `system_server`, `openwsa-system_server.jar` | Zygote, SurfaceFlinger, `system_server` start; `WsaLaunchParamsModifier` and the display-area policy shape Freeform launches. | `guest/framework/openwsa_system_server/` |
| **7. SystemUI and bridges** | `SystemUIApp.apk`, `ClientSysUiBridge`, `HostBluetoothBridge`, `HostWifiBridge` | The Freeform shell starts, connects to the host SystemUI bridge on `58532`, syncs locale, theme, volume, and privacy indicators; the vsock bridges start listening on `22510` / `22511`. | `OpenWsaSystemUI/`, `src/Client/ClientSysUiBridge.cpp`, `src/Client/HostBluetoothBridge.cpp` |
| **8. First app window** | `WsaClient.exe` + `OpenWsaDeviceHost.exe` | The first task is launched through `wsa://…`, the device host reports its display and window bounds, the client creates the Win32 window and DirectComposition visual, and the first frame is presented. | `src/Client/DisplayHost.cpp`, `src/DeviceHost/VirtualDisplayManager.cpp` |

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant C as WsaClient.exe
    participant S as OpenWsaService.exe
    participant B as VirtualBootloader
    participant K as Linux 6.6 + init
    participant A as Android 15 guest
    participant D as OpenWsaDeviceHost.exe

    U->>C: Launch app / Open WSA Next
    C->>S: Request session
    S->>B: Read lock state and BCB (misc.vhdx)
    B-->>S: Boot mode: normal / recovery / bootloader
    S->>S: VmConfigBuilder: cmdline, 8 disks, HvSocket, 9p
    S->>K: Start HCS compute system
    K->>K: openwsa_init, mount shared folder, SELinux
    K->>A: Start Android services (Zygote, system_server, SurfaceFlinger)
    A->>C: SystemUI bridge on TCP 58532, vsock 22510 / 22511
    C->>D: StartSession (opcode 112)
    D->>A: virtio-gpu + gfxstream connection
    A-->>D: PresentGskLayers / PresentPixels
    D-->>C: WindowCreateOrUpdate, frames
    C-->>U: First app window on screen
```

> [!NOTE]
> **First boot is different.** On the very first boot, Android initializes its package database and the Magisk builds install Magisk Manager v31.1 as a user app. That is why the first boot takes one to three minutes while later boots are faster. The generated `Install.ps1` also launches Android Settings (`wsa://com.android.settings`) so apps and icons sync immediately.

---

## Display and input pipeline

<img src="assets/display-pipeline.svg" alt="Open WSA Next display pipeline: Android app to SurfaceFlinger and hwcomposer.windows.so, to guest Vulkan or GLES, through gfxstream and virtio-gpu, to host DisplayHost Direct3D 11 and DirectComposition, to the Win32 window; with the five-step zero-rebuild live resize path and ANGLE and multi-GPU fallbacks" width="100%" />

1. The guest renders through Android **SurfaceFlinger** and the Open WSA Next hardware composer (`hwcomposer.windows.so`).
2. Frames leave the guest as Vulkan or OpenGL ES commands through **gfxstream** over **`virtio-gpu`** into the device host.
3. The host **`DisplayHost`** receives per-task frames and presents them in a DirectComposition swap chain sized to the monitor ceiling.
4. Each app window clips the swap chain with `IDCompositionVisual::SetClip`; resizing updates layout without hot-plugging a display or restarting the app.
5. Input enters through Windows Raw Input and is forwarded over HvSocket; **TSF** (`OpenWsaTsfTextStore.cpp`) provides text input, IME composition, and hardware keyboard handling.
6. GPU selection controls the adapter used by the zero-copy path: guest Vulkan → host Direct3D 11 via WDDM 2.0+ NT handles, with ANGLE/OpenGL ES as fallback.

**Audio, camera, and clipboard** follow the same pattern with their own HALs and HvSocket channels: `audio_primary_openwsa.c` and `src/Client/AudioOutHost.cpp` / `AudioInHost.cpp`; `openwsa_camera_hal.c` and `CameraHost.cpp`; `SetHostClipboard` (opcode 9) and `ClipboardChanged` (opcode 108) in the device-host protocol.

See [GPU and display](GPU_AND_DISPLAY.md) for the full version, including the multi-GPU modes, the `Vulkan driver → None` fallback, and the known-issues checklist.

---

## Storage and partitions

| Partition | Format | Mode | Contents |
| :--- | :--- | :--- | :--- |
| `system` | ext4 in VHDX | Read-only | Android system image, framework, apps |
| `vendor` | ext4 in VHDX | Read-only | WSA-derived API 33 vendor, Windows HALs, ARM translation |
| `system_ext` | ext4 in VHDX | Read-only | System extensions, Open WSA Next overlays and services |
| `product` | ext4 in VHDX | Read-only | Product apps and configuration |
| `userdata` | ext4 in VHDX | Read-write | User apps and data |
| `metadata` | ext4 in VHDX | Read-write | Android metadata partition |
| `boot` | VHDX containing boot image | Read-write disk, read by the bootloader | `ANDROID!` boot image |
| `misc` | VHDX | Read-write | Bootloader Control Block (BCB) |

**Why eight fixed disks in read-only / read-write pairs?** The read-only system partitions are mounted from read-only virtual disks, so a normal boot physically cannot modify the operating system: the block layer refuses writes. All user-visible change to the system goes through the bootloader and Recovery — a boot image, a Recovery add-on, or an `openwsa-rom-v1` package — which is why every such change can be snapshotted before it happens and rolled back after. The writable pair (`userdata`, `metadata`) is the only state that needs backing up or wiping, and it is exactly what the installer seeds into `LocalCache` and what the uninstaller warns you about.

**Flasher contract in `src/Common/RomFlasher.h`:**

```cpp
// Checks whether a file starts with the MS-VHDX "vhdxfile" signature and has valid geometry.
bool IsValidVhdxFile(const std::wstring& path, std::wstring* errorOut = nullptr);

// Checks whether a file starts with Android sparse image magic (0xED26FF3A).
bool IsAndroidSparseImage(const std::wstring& path);

// Flashes a single partition ("boot", "system", "product", "system_ext", "vendor") from
// a .vhdx, raw .img, Android sparse .img, or ANDROID! boot.img, creating a rollback backup first.
bool FlashSinglePartition(
    const std::wstring& wsaDir,
    const std::wstring& partitionName,
    const std::wstring& srcFilePath,
    BootloaderState& ioState,
    bool createBackup = true,
    const FlashLogCallback& logCb = nullptr,
    const FlashProgressCallback& progressCb = nullptr,
    std::wstring* errorOut = nullptr);

// Extracts and validates an OpenWSA ROM .zip package (with or without manifest.json),
// backs up all affected partitions for 1-click rollback, and atomically flashes every partition.
RomZipFlashResult FlashRomZipPackage(
    const std::wstring& wsaDir,
    const std::wstring& zipPath,
    BootloaderState& ioState,
    const FlashLogCallback& logCb = nullptr,
    const FlashProgressCallback& progressCb = nullptr,
    std::wstring* errorOut = nullptr);
```

**Rollback snapshots** live under `C:\ProgramData\OpenWsaService\rollback\latest\` (`kRollbackLatestDir`). SHA-256 values in an `openwsa-rom-v1` manifest are verified before the snapshot is used and before any partition is written; if verification fails, nothing changed. The package format itself is documented in the [Custom ROM guide](CUSTOM_ROM_GUIDE.md).

> [!NOTE]
> `romflasher.cpp` comments still say "OpenWSA" in a few places (for example "OpenWSA ROM .zip package"). Code comments keep their historical spelling; user-facing documentation uses **Open WSA Next**.

---

## Networking, audio, and devices

**Network isolation is implemented as a short, ordered list of WFP filters** in `src/Service/HcnNetworkManager.cpp`, applied whenever **Local network access** is off (the default). Higher weight wins; the permits for DNS and the SystemUI bridge sit at weight 10, the blocks at weight 5:

```cpp
// 2. Block all other Android -> Windows Host traffic (TCP, UDP, ICMP to any host IP/port) at weight 5
// 3. Block Windows Host -> Android unsolicited connections (ALE_AUTH_CONNECT_V4)
// 4. Pre-NAT isolation on FWPM_LAYER_INBOUND_IPPACKET_V4 (runs BEFORE winnat.sys SNATs guestIp!):
//    - Weight 10: PERMIT guestIp -> gatewayIp (so gateway DNS :53 reaches INBOUND_TRANSPORT_V4,
//      where non-DNS gateway ports are blocked by filter #2 above).
//    - Weight 5:  BLOCK  guestIp -> ANY private/LAN range (10/8, 172.16/12, 192.168/16, 169.254/16, 100.64/10),
//      blocking both the Windows host's LAN IP (e.g. 10.x / 192.168.x) and all LAN peers BEFORE NAT!
//    - Public internet destinations pass straight through to winnat.sys untouched.

// 5. Block pre-NAT (INBOUND_IPPACKET_V4) AND forwarded (IPFORWARD_V4) traffic between Android
//    and ALL private LAN subnets (RFC1918 + Link-Local + CGNAT).
struct PrivateRange { uint32_t addr; uint32_t mask; };
static constexpr PrivateRange kPrivateRanges[] = {
    { 0x0A000000u, 0xFF000000u }, // 10.0.0.0/8
    { 0xAC100000u, 0xFFF00000u }, // 172.16.0.0/12
    { 0xC0A80000u, 0xFFFF0000u }, // 192.168.0.0/16
    { 0xA9FE0000u, 0xFFFF0000u }, // 169.254.0.0/16
    { 0x64400000u, 0xFFC00000u }, // 100.64.0.0/10
};
```

And the two permits that keep the internal bridges alive:

```cpp
// 1. Permit Android -> Host NAT DNS proxy (gatewayIp:53 UDP & TCP) at higher weight (10)
rc = addDnsPermit(IPPROTO_UDP, L"OpenWSA Permit Guest DNS UDP");
if (rc == ERROR_SUCCESS) rc = addDnsPermit(IPPROTO_TCP, L"OpenWSA Permit Guest DNS TCP");

// 1b. Permit OpenWsaSystemUI internal host<->guest bridge (TCP port 58532 only)
rc = addFilter(L"OpenWSA Permit Host to SysUiBridge 58532", FWPM_LAYER_ALE_AUTH_CONNECT_V4, FWP_ACTION_PERMIT, 10, c);
```

**Why filter *before* NAT?** Windows' NAT (`winnat.sys`) rewrites the guest's source address to the host's address before forwarding. A filter that only looked at post-NAT traffic could no longer tell "guest → LAN" from "host → LAN". By also filtering at `INBOUND_IPPACKET_V4` (pre-NAT) and `IPFORWARD_V4` (routed), the isolation holds even for traffic bound to the Windows host's own LAN IP.

**The bridges** (`HostBluetoothBridge` on vsock `22510`, `HostWifiBridge` on vsock `22511`) are implemented and verified on the host side; the guest-side HAL and daemon are planned (Stage 1F). See [Networking and bridges](NETWORKING_AND_BRIDGES.md) and the [bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md).

<details>
<summary><strong>WFP filter names added by <code>HcnNetworkManager.cpp</code> (for log reading and troubleshooting)</strong></summary>

| Filter name | Layer | Action | Weight |
| :--- | :--- | :---: | :---: |
| `OpenWSA Permit Guest DNS UDP` / `OpenWSA Permit Guest DNS TCP` | `FWPM_LAYER_INBOUND_TRANSPORT_V4` | Permit | 10 |
| `OpenWSA Permit Host to SysUiBridge 58532` | `FWPM_LAYER_ALE_AUTH_CONNECT_V4` | Permit | 10 |
| `OpenWSA Permit SysUiBridge 58532 Reply` | `FWPM_LAYER_INBOUND_TRANSPORT_V4` | Permit | 10 |
| `OpenWSA Permit Guest to Gateway PreNAT` | `FWPM_LAYER_INBOUND_IPPACKET_V4` | Permit | 10 |
| `OpenWSA Block Guest to Host` | `FWPM_LAYER_INBOUND_TRANSPORT_V4` | Block | 5 |
| `OpenWSA Block Host to Guest` | `FWPM_LAYER_ALE_AUTH_CONNECT_V4` | Block | 5 |
| `OpenWSA Block Guest to LAN PreNAT` | `FWPM_LAYER_INBOUND_IPPACKET_V4` | Block | 5 |
| `OpenWSA Block Guest to LAN` | `FWPM_LAYER_IPFORWARD_V4` | Block | 5 |
| `OpenWSA Block LAN to Guest` | `FWPM_LAYER_IPFORWARD_V4` | Block | 5 |

If **Local network access** is enabled, the isolation filters are not applied (`const bool firewallApplied = !allowLocalNetwork;`); restart the VM after toggling the switch so the new policy takes effect.

</details>

---

## Security model

- **Network isolation by default** — WFP blocks unsolicited traffic between Android and the Windows host or private LAN ranges, while allowing internet access, DNS, and the internal bridge port `58532`. Users opt into LAN access in Advanced Settings.
- **SELinux** — Android runs with an enforcing policy, including modular mappings for the WSA-derived vendor image (`sepolicy/`).
- **Bootloader state** — the virtual bootloader tracks locked/unlocked state, verifies boot images, and supports rollback snapshots in `C:\ProgramData\OpenWsaService\rollback\latest\`.
- **Code signing** — release host binaries are Authenticode-signed (`CN=OpenWsa`, RSA-4096 / SHA-256) and RFC3161-timestamped. Private keys are never committed to the repository. See [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md).
- **No proprietary binaries in Git** — optional GMS, ARM translation, and other third-party binaries are only part of specific release archives, not the source tree.
- **Package identity and capabilities** — the app is a full-trust MSIX package `OpenWsa.AndroidSubsystem` (as declared in `packaging/AppxManifest.OpenWsa.xml`), with a `localSystem` packaged service and a loopback-only firewall rule for ADB.

**The manifest's extensions are a compact map of the host's integration points:**

```xml
<uap:Extension Category="windows.protocol">
  <uap3:Protocol Name="wsa" Parameters="/launch %1" />
</uap:Extension>
<uap:Extension Category="windows.protocol">
  <uap3:Protocol Name="wsa-client" Parameters="/deeplink %1" />
</uap:Extension>
<uap3:Extension Category="windows.appExecutionAlias">
  <uap3:AppExecutionAlias>
    <desktop:ExecutionAlias Alias="WsaClient.exe" />
  </uap3:AppExecutionAlias>
</uap3:Extension>
<desktop6:Extension Category="windows.service" Executable="WsaService\WsaService.exe" EntryPoint="WsaService.Service">
  <desktop6:Service Name="WsaService" StartupType="manual" StartAccount="localSystem" />
</desktop6:Extension>
```

```xml
<desktop2:Extension Category="windows.firewallRules">
  <desktop2:FirewallRules Executable="WsaClient\WsaClient.exe">
    <desktop2:Rule Direction="in" IPProtocol="TCP" LocalPortMin="58526" LocalPortMax="58526" Profile="private" />
  </desktop2:FirewallRules>
</desktop2:Extension>
```

> [!NOTE]
> The manifest's `Identity` element carries the package version used at packaging time; the product baseline for this documentation is **v2.3.0**. The `wsa://` handler (`/launch %1`) is what lets you start an Android app from the Start menu or from Explorer; `wsa-settings:` opens the settings app directly.

---

## Repository map

<img src="assets/doc-repo-map.svg" alt="Open WSA Next repository map: src (Host C++20 and WinUI 3), OpenWsaSystemUI, guest, android, sepolicy, kernel, tools, scripts, packaging, and docs" width="100%" />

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
| `kernel/` | Kernel config fragment | Open WSA Next Linux 6.6 options |
| `tools/` | PowerShell, Python, shell | ROM packaging, OTA utilities, deployment helpers |
| `scripts/` | PowerShell, Python | Installer, release matrix builder, hotfix tools |
| `packaging/` | XML | MSIX package manifest |
| `docs/` | Markdown, SVG, Jekyll config | Documentation, diagrams, and the Markdown-only GitHub Pages docs site |

For file and line counts, see [SOURCE_INVENTORY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SOURCE_INVENTORY.md).

---

## Read the code in 10 minutes

If you only have ten minutes, read these ten files in this order. Each one answers a single question, and together they cover the whole contract.

| # | File | The question it answers | Read for |
| :-: | :--- | :--- | :--- |
| 1 | [`docs/ARCHITECTURE.md`](ARCHITECTURE.md) (this page) | What are the pieces? | The channel table and the repository map |
| 2 | [`src/Common/DeviceHostIpcProtocol.h`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Common/DeviceHostIpcProtocol.h) | How do the host UI and the device host talk? | `enum class DhMsgType`, `FrameHeader`, `ReadExactOverlapped` |
| 3 | [`src/Service/VmConfigBuilder.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Service/VmConfigBuilder.cpp) | What exactly is the VM built from? | Kernel cmdline, the eight `disks_.push_back` lines, HvSocket SDDL, 9p shares |
| 4 | [`src/Service/HcnNetworkManager.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Service/HcnNetworkManager.cpp) | How is Android isolated from my LAN? | The WFP filter block and `kPrivateRanges` |
| 5 | [`src/Client/DisplayHost.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Client/DisplayHost.cpp) | How does a frame reach a window without restarts? | `SetClip` fast path, `ResizeBuffers` avoidance, device-removed handling |
| 6 | [`src/Common/RomFlasher.h`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Common/RomFlasher.h) | What can be flashed, and how is rollback guaranteed? | `FlashSinglePartition`, `FlashRomZipPackage`, `kRollbackLatestDir` |
| 7 | [`guest/tools/openwsa_mount_shared.c`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/guest/tools/openwsa_mount_shared.c) | How does `/sdcard/Windows` appear? | The whole file — it is ~80 lines |
| 8 | [`guest/framework/openwsa_system_server/src/com/android/server/wm/WsaLaunchParamsModifier.java`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/guest/framework/openwsa_system_server/src/com/android/server/wm/WsaLaunchParamsModifier.java) | How do Android tasks get desktop window bounds? | Launch-parameter modification for Freeform |
| 9 | [`sepolicy/modules/10_openwsa_types.cil`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/sepolicy/modules/10_openwsa_types.cil) | Which SELinux types did Open WSA Next add? | Type declarations and `@VER@` parameterization |
| 10 | [`packaging/AppxManifest.OpenWsa.xml`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/packaging/AppxManifest.OpenWsa.xml) | How is the product wired into Windows? | Protocols, COM server, packaged service, firewall rule, capabilities |

**Useful searches while exploring:**

```powershell
# Every place the device-host opcode protocol is used
Select-String -Path src\**\*.cpp,src\**\*.h -Pattern 'DhMsgType|WindowCreateOrUpdate|PresentGskLayers'

# Every WFP filter name (useful when reading OpenWsaService.log)
Select-String -Path src\Service\HcnNetworkManager.cpp -Pattern 'addFilter\(L"'

# All rollback-related paths
Select-String -Path src\**\*.cpp,src\**\*.h -Pattern 'rollback'

# Every place the product name is still spelled in code comments (historical)
Select-String -Path src\**\*.cpp,src\**\*.h,guest\**\*.c -Pattern 'OpenWSA'
```

**Where to go next, depending on what you want to change:**

| You want to… | Read first |
| :--- | :--- |
| Build and run everything locally | [Building from source](BUILDING.md) |
| Fix a graphics or resize bug | [GPU and display](GPU_AND_DISPLAY.md), [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md) |
| Change firewall behavior or add a bridge RPC | [Networking and bridges](NETWORKING_AND_BRIDGES.md), [bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) |
| Change boot or flashing | [Flashing and recovery](FLASHING_AND_RECOVERY.md), [Custom ROM guide](CUSTOM_ROM_GUIDE.md) |
| Add a UI string or language | [Building § Translation and UI strings](BUILDING.md#translation-and-ui-strings) |
| Write documentation | [Documentation components](DOCS_COMPONENTS.md) |

---

## HTML and CSS in this guide

These docs are Markdown files that use GitHub-safe HTML directly inside the text, and show the HTML and CSS source so the components can be reused. Here is a live architecture fact card, built only from HTML GitHub renders today:

<table>
  <tr>
    <td align="center" width="33%"><h3>5</h3><sub>host processes cooperate at runtime</sub></td>
    <td align="center" width="33%"><h3>8</h3><sub>VHDX disks attached in a fixed LUN order</sub></td>
    <td align="center" width="33%"><h3>10</h3><sub>flows with one documented channel each</sub></td>
  </tr>
</table>

**The HTML source:**

```html
<table>
  <tr>
    <td align="center" width="33%"><h3>5</h3><sub>host processes cooperate at runtime</sub></td>
    <td align="center" width="33%"><h3>8</h3><sub>VHDX disks attached in a fixed LUN order</sub></td>
    <td align="center" width="33%"><h3>10</h3><sub>flows with one documented channel each</sub></td>
  </tr>
</table>
```

**Optional CSS for the same card in your own renderer** (GitHub strips `<style>` blocks and `style="…"` attributes, and the docs website uses only its Jekyll theme):

```css
.ow-arch-card {
  padding: 18px 16px;
  text-align: center;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--grad-card);
}

.ow-arch-card strong {
  display: block;
  font-size: 1.7rem;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.ow-arch-card span {
  display: block;
  margin-top: 6px;
  color: var(--muted);
  font-size: 0.78rem;
}
```

> [!NOTE]
> **GitHub renders:** the `<table>`, `align`, `width`, headings, and `<sub>` captions. **GitHub strips:** the gradient numbers, rounded borders, and the `ow-arch-card` styling. Every component in this repository, with a live example and source, is listed in [DOCS_COMPONENTS.md](DOCS_COMPONENTS.md).

---

## Failure modes and where to look

The architecture tells you where a symptom comes from. Use this table when something breaks:

| Symptom | Likely layer | First thing to check | Log |
| :--- | :--- | :--- | :--- |
| VM fails to start with `0xC0350005` | Service / HCS | CPU PMU/LBR flags; update to the current v2.3.0 build | `OpenWsaService.log` |
| First boot fails with `0x80070002` | Installer / disks | `userdata.vhdx` and `metadata.vhdx` exist in `LocalCache`; re-run `Run-Install.cmd` | `OpenWsaService.log` |
| Black or cropped app window | DisplayHost / gfxstream / GPU driver | Real-time perf counter difference, try **Vulkan driver → None**, update the driver | `OpenWsaClient.log`, `OpenWsaDeviceHost.log` |
| `/sdcard/Windows` missing | VirtioFS / `openwsa_mount_shared` | Mount line in the service log; SELinux context quoting; 9p share declared in `VmConfigBuilder` | `OpenWsaService.log`, `dmesg` |
| Android cannot reach LAN or smart devices | WFP isolation (expected default) | **Local network access** switch in Advanced settings | `OpenWsaService.log` |
| SystemUI locale/theme/volume not syncing | `58532` bridge or WFP permit | The `OpenWSA Permit … 58532` filters; `ClientSysUiBridge` connection | `OpenWsaClient.log` |
| Typing into Android fields fails | TSF / HvSocket input | `OpenWsaTsfTextStore.cpp` path, active window focus | `OpenWsaClient.log` |
| `fastboot` cannot see the device | Recovery / TCP `5554` | Bootloader or fastbootd mode; `-s tcp:127.0.0.1:5554` on every command | Recovery screen |
| Flash rejected | RomFlasher | SHA-256 and size in `manifest.json`; boot image format and limits | Recovery screen, flash log |
| Rollback needed | Recovery | **Rollback last update** restores `rollback\latest\` | Recovery screen |

More fixes: [FAQ](FAQ.md) · [Installation troubleshooting](INSTALLATION.md#troubleshooting) · [Flashing troubleshooting](FLASHING_AND_RECOVERY.md#troubleshooting) · [GPU issues](GPU_AND_DISPLAY.md#known-graphics-issues-and-mitigations).

---

## Related guides

- [Building from source](BUILDING.md) — build every host and guest component
- [GPU and display](GPU_AND_DISPLAY.md) — the rendering path in depth
- [Networking and bridges](NETWORKING_AND_BRIDGES.md) — ports, isolation, shared folder, bridges
- [Custom ROM guide](CUSTOM_ROM_GUIDE.md) — boot image and package contract
- [Documentation components](DOCS_COMPONENTS.md) — the HTML and CSS kit used on this page
- [PTPDA](PTPDA.md) — the documentation architecture every project Markdown file follows
- [Contributing](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md) — where to start
