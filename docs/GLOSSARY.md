---
description: "Glossary of Open WSA Next and Android-on-Windows terms: WSA, Hyper-V, HCS, VirtioFS, WFP, gfxstream, ANGLE, Vulkan, freeform windows, and more."
---

# Glossary

**Every term used in the Open WSA Next documentation, explained in one place.** Entries are alphabetical. If a word in a guide feels like jargon, look it up here, then return to where you were.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

> [!TIP]
> New to the project? Read [Start here](START_HERE.md) first. This glossary is a reference to dip into whenever a term is unfamiliar.

**Jump to:** [A–C](#ac) · [D–H](#dh) · [I–O](#io) · [P–S](#ps) · [T–Z](#tz) · [HTML and CSS in this guide](#html-and-css-in-this-guide)

**How the main terms connect:**

```mermaid
flowchart LR
    HOST["Windows host<br/>OpenWsaSettings · WsaClient · OpenWsaDeviceHost"] -->|"Hyper-V / HCS · HvSocket · virtio-gpu"| VM["Virtual machine<br/>Linux 6.6 LTS + Android 15 QPR2"]
    VM --> SF["SurfaceFlinger"] --> HWC["composer3 / HWC2<br/>GSK + gfxstream"] --> DH["DisplayHost<br/>D3D11 + DirectComposition<br/>SetClip"]
    VM --> STACK["Guest network stack"] --> HCN["HCN virtual network<br/>+ WFP isolation"]
    VM --> SDCARD["/sdcard/Windows"] --> VFS["VirtioFS<br/>shared folder"]
    VM --> ADBD["adbd"] --> ADB["ADB relay<br/>127.0.0.1:58526"]
    VM --> REC["misc BCB<br/>→ bootloader / Recovery / fastbootd"]
```


---

## A–C

| Term | What it means | Where you will see it |
| :--- | :--- | :--- |
| **ADB** | Android Debug Bridge. A command-line tool for talking to Android from a PC: installing apps, reading logs, rebooting into recovery. In Open WSA Next it listens on `127.0.0.1:58526` (loopback only). | [FAQ](FAQ.md), [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **ANGLE** | Almost Native Graphics Layer Engine. Translates OpenGL ES calls into Direct3D 11 on Windows. Used as the graphics fallback when **Vulkan driver** is set to **None**. | [GPU and display](GPU_AND_DISPLAY.md) |
| **AOSP** | Android Open Source Project — Google's public Android source code. Open WSA Next runs Android 15 QPR2 (API 35) on top of it. | Throughout |
| **APK** | Android Package Kit — the installable file format for Android apps, the equivalent of a Windows installer. | [Start here](START_HERE.md) |
| **AppX / MSIX package** | Windows's application package format. Open WSA Next is registered as the package `OpenWsa.AndroidSubsystem`. | [Architecture](ARCHITECTURE.md) |
| **Authenticode** | Microsoft's code-signing system. Official Open WSA Next host binaries are signed (subject `CN=OpenWsa`) and timestamped, so you can verify who built them and that they were not altered. | [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md) |
| **BCB** | Bootloader Control Block. A small record in the `misc` partition that tells the bootloader what to do next — for example boot normally, enter recovery, or boot the bootloader. Stored inside `misc.vhdx`. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **Binderfs** | The filesystem that carries Android's Binder inter-process communication. Enabled in the Open WSA Next kernel fragment. | [Architecture](ARCHITECTURE.md) |
| **Boot image** | The Android Boot Image (magic `ANDROID!`, header v3 or v4) that contains the Linux kernel and the ramdisk. In Open WSA Next it lives in `boot.vhdx`; limits are kernel ≤ 64 MiB and ramdisk ≤ 32 MiB. | [Custom ROM guide](CUSTOM_ROM_GUIDE.md) |
| **Bootloader** | The first program that runs at power-on and decides what to start. Open WSA Next has a **virtual bootloader** with a boot menu, a locked/unlocked state, and BCB handling. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **CIL** | Common Intermediate Language — the SELinux policy language used for the modular policy files in `sepolicy/`. | [Architecture](ARCHITECTURE.md) |
| **CLSID** | Class Identifier — the GUID that names a COM class. `CLSID_OpenWsaServer` identifies the service's COM server; the manifest registers `WsaProxy.dll` as a COM proxy/stub. | [Architecture](ARCHITECTURE.md) |
| **Composer3 / HWC2** | Android's Hardware Composer interfaces. Open WSA Next ships composer3 / HWC2 services in `guest/hals/` that hand display layers to the host rendering path (`hwcomposer.windows.so`). | [GPU and display](GPU_AND_DISPLAY.md) |

---

## D–H

| Term | What it means | Where you will see it |
| :--- | :--- | :--- |
| **Direct3D 11 (D3D11)** | Microsoft's low-level 3D graphics API for Windows. The host presents frames with it and shares GPU resources with the guest. | [GPU and display](GPU_AND_DISPLAY.md) |
| **DirectComposition** | A Windows compositor API for presenting visuals with precise clipping and animation. Open WSA Next presents each app in a monitor-sized swap chain and clips it to the window with `IDCompositionVisual::SetClip`. | [GPU and display](GPU_AND_DISPLAY.md) |
| **DisplayHost** | The component in `WsaClient.exe` (`src/Client/DisplayHost.cpp`) that owns each app window's swap chain and presents frames with Direct3D 11 + DirectComposition. | [GPU and display](GPU_AND_DISPLAY.md) |
| **Dynamic VHDX** | A VHDX disk that grows as data is written instead of reserving its full size. Raw `.img` and Android sparse `.img` files are converted to dynamic VHDX automatically when flashed. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **Fastboot** | A protocol for writing images (boot, system, and so on) to an Android device over a cable. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **`fastbootd`** | The userspace implementation of fastboot. In Open WSA Next it runs inside `OpenWsaRecovery.exe` and listens on TCP port `5554` (`fastboot -s tcp:127.0.0.1:5554 …`). | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **Freeform** | Android's desktop-style window mode: apps resize in place instead of filling the whole screen. Open WSA Next's desktop windows rely on it. | [GPU and display](GPU_AND_DISPLAY.md) |
| **gfxstream** | The graphics streaming library that carries guest rendering commands to the host. On the host side it is the DLL `gfxstream_backend.dll`. | [Architecture](ARCHITECTURE.md) |
| **GMS** | Google Mobile Services: Google Play Store, Google Play Services, and supporting services. Only present in packages labelled **GMS** or **GMS-Magisk**; it is a minimal set, not every Google app. | [Choose your package](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/README.md#choose-your-package) |
| **GSK** | Guest-side graphics service in `guest/hals/` (`openwsa_gsk_service.c`, `openwsa_gsk_ndk.cpp`) that hands composed layers to the graphics pipeline. | [Architecture](ARCHITECTURE.md) |
| **HAL** | Hardware Abstraction Layer. Android's standard interface between the Android framework and hardware-specific code. Open WSA Next ships custom HALs (composer3, hwc2, gralloc, camera, audio, input, and others) in `guest/hals/`. | [Architecture](ARCHITECTURE.md) |
| **HCN** | Host Compute Network. Windows APIs for creating and managing virtual networks for VMs. Used for Android's network adapter. | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **HCS** | Host Compute Service. Windows APIs for creating, configuring, pausing, and stopping Hyper-V virtual machines. | [Architecture](ARCHITECTURE.md) |
| **Houdini** | Intel's ARM-to-x86 binary translation library, bundled in release archives, which lets `arm64-v8a` and `armeabi-v7a` apps run on the x86_64 Android guest. | [FAQ](FAQ.md) |
| **HvSocket** | Hyper-V Socket. A host-to-guest communication channel that works without a normal network connection. Input, bridges, and ADB relay travel over it. | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **Hyper-V** | Microsoft's built-in hypervisor (virtualization layer) in Windows. Open WSA Next uses it to run the Android virtual machine. | [Installation](INSTALLATION.md) |

---

## I–O

| Term | What it means | Where you will see it |
| :--- | :--- | :--- |
| **Image** | A file containing a disk or partition's contents (`.img`, `.vhdx`) or the Android system files as a whole. "Flashing an image" means writing it to a partition. | [Start here](START_HERE.md) |
| **initrd / ramdisk** | A small in-memory filesystem loaded with the kernel to start the system. Open WSA Next uses `Tools\openwsa-initrd.img` (falling back to `Tools\initrd.img`). | [Boot sequence](ARCHITECTURE.md#boot-sequence) |
| **Kernel** | The core of the operating system that talks to hardware. The Android guest runs **Linux 6.6 LTS**, configured by `kernel/openwsa_x86_64.fragment`. | [Building](BUILDING.md) |
| **Kernel fragment** | A small configuration file merged into the Linux kernel config. `kernel/openwsa_x86_64.fragment` enables Hyper-V, virtio, vsock, 9p/VirtioFS, binderfs, SELinux, and more. | [Custom ROM guide](CUSTOM_ROM_GUIDE.md) |
| **Keyed mutex** | A Direct3D 11 synchronization object shared with Vulkan (`VK_KHR_win32_keyed_mutex`). It coordinates access to a shared texture between the host renderer (Key 0) and the display presenter (Key 1). A failed acquisition is a `kmMiss`. | [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md) |
| **KMT handle** | Kernel Mode Thunk handle — the shared handle type for `VK_EXTERNAL_MEMORY_HANDLE_TYPE_D3D11_TEXTURE_KMT_BIT`, used to share a Direct3D 11 texture with Vulkan. | [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md) |
| **`kmMiss`** | "Keyed mutex miss" — a failed or timed-out keyed-mutex acquisition on the shared-texture path. A healthy run shows zero or below 1%. | [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md) |
| **LUID** | Locally Unique Identifier — Windows' runtime identifier for a graphics adapter. Adapter matching between processes relies on the LUID. | [GPU and display](GPU_AND_DISPLAY.md) |
| **Linux 6.6 LTS** | The long-term-support Linux kernel series that runs inside the Open WSA Next virtual machine. | Throughout |
| **LUN** | Logical Unit Number — the fixed order in which disks are attached to the VM: `system`, `vendor`, `system_ext`, `product`, `userdata`, `metadata`, `boot`, `misc`. | [Architecture](ARCHITECTURE.md) |
| **Magisk** | A root solution for Android. Magisk packages ship a pre-patched Magisk v31.1 boot image and install Magisk Manager on first boot. Never re-lock the bootloader with a Magisk-patched boot image. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **NT handle** | A Windows kernel handle to a GPU resource. WDDM 2.0+ lets Direct3D 11, ANGLE, and Vulkan share textures through NT handles without copying them — the "zero-copy" path. | [GPU and display](GPU_AND_DISPLAY.md) |
| **`openwsa-rom-v1`** | The custom ROM package format: a `.zip` containing `manifest.json` plus partition files (`boot`, `system`, `product`, `system_ext`, `vendor`) with sizes and SHA-256 hashes. | [Custom ROM guide](CUSTOM_ROM_GUIDE.md) |
| **OTA** | Over-the-air update. Open WSA Next includes OTA tooling (`tools/ota/openwsa_ota.py`) for packing, applying, and rolling back updates. | [Custom ROM guide](CUSTOM_ROM_GUIDE.md) |

---

## P–S

| Term | What it means | Where you will see it |
| :--- | :--- | :--- |
| **Play Integrity** | Google's API that lets apps check whether a device is genuine and unmodified. Hardware-backed verdicts cannot be guaranteed inside a virtual machine. | [FAQ](FAQ.md) |
| **Recovery** | A minimal repair environment. Open WSA Next's AOSP-style recovery can apply `.zip` / `.vhdx` / `.img` updates, accept ADB sideload, roll back the last update, and restore the stock boot image. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **Rollback snapshot** | A copy of the affected partitions taken before a flash, stored in `C:\ProgramData\OpenWsaService\rollback\latest\`. Restored by **Rollback last update** in Recovery. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **SELinux** | Security-Enhanced Linux — Android's mandatory access control system. Open WSA Next runs with an enforcing policy plus custom rules in `sepolicy/`. | [Architecture](ARCHITECTURE.md) |
| **SMTC** | System Media Transport Controls — the Windows media overlay (play/pause, track info) that Android media sessions are bridged into. | [Architecture](ARCHITECTURE.md) |
| **Sparse image** | An Android disk image format (magic `0xED26FF3A`) that stores only used blocks. Recovery converts sparse and raw images to dynamic VHDX. | [Flashing and recovery](FLASHING_AND_RECOVERY.md) |
| **SurfaceFlinger** | Android's system service that composites app surfaces into the final screen image. | [GPU and display](GPU_AND_DISPLAY.md) |
| **Swap chain** | A set of buffers used to present frames to the screen. In Open WSA Next each app window owns a swap chain sized to the monitor's maximum size and clipped to the window. | [GPU and display](GPU_AND_DISPLAY.md) |
| **SystemUI bridge** | The internal TCP channel on port `58532` between `OpenWsaSystemUI` (guest) and `WsaClient.exe` / `OpenWsaSettings` (host) that syncs locale, theme, volume, media metadata, and privacy state. | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |

---

## T–Z

| Term | What it means | Where you will see it |
| :--- | :--- | :--- |
| **TDR** | Timeout Detection and Recovery — the Windows mechanism that resets a hung GPU after a timeout. A TDR shows up as a `Display` event (ID 4101) and can surface in Android as Vulkan device loss. | [GPU and display](GPU_AND_DISPLAY.md) |
| **TSF** | Text Services Framework — Windows's text input and IME framework. The Open WSA Next host exposes a native TSF input method so Android text fields work with Windows typing and composition. | [Architecture](ARCHITECTURE.md) |
| **VHDX** | Microsoft's virtual hard disk format (version 2). Open WSA Next stores every Android partition in a VHDX file. | [Architecture](ARCHITECTURE.md) |
| **VirtioFS** | A shared-filesystem protocol between host and guest. It backs the shared folder: your Windows user folder appears in Android as `/sdcard/Windows` without copying files into a disk image. | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **virtio-gpu** | The paravirtualized graphics device the Android guest sees. Guest rendering travels through it to the host. | [GPU and display](GPU_AND_DISPLAY.md) |
| **Virtual machine (VM)** | A contained computer running inside your real computer. The Android guest is a VM managed through Hyper-V HCS. | [Start here](START_HERE.md) |
| **VM lifecycle** | The policy that decides when the virtual machine runs: **As needed** (starts on demand, shuts down when idle), **Partially running** (paused in memory for instant resume), or **Continuous** (always on). | [Architecture](ARCHITECTURE.md) |
| **vsock** | Virtual socket — a host-to-guest socket channel. Open WSA Next uses vsock ports `22510` (Bluetooth bridge) and `22511` (Wi-Fi bridge). | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **WDDM** | Windows Display Driver Model. Version 2.0 or newer is required for the zero-copy NT-handle sharing path. | [GPU and display](GPU_AND_DISPLAY.md) |
| **WFP** | Windows Filtering Platform — Windows's firewall and packet-filtering framework. Open WSA Next uses WFP rules to isolate Android from the host and local network by default. | [Networking and bridges](NETWORKING_AND_BRIDGES.md) |
| **Widevine** | Google's DRM system for video. Widevine L1 (hardware-backed) is not guaranteed inside a VM. | [FAQ](FAQ.md) |
| **WinUI 3 / Windows App SDK** | Microsoft's modern native UI framework for Windows. `OpenWsaSettings.exe` is built with it. | [Architecture](ARCHITECTURE.md) |
| **WSL2** | Windows Subsystem for Linux 2 — another Hyper-V-based feature. It can run alongside Open WSA Next but shares memory with it. | [Installation](INSTALLATION.md) |
| **Zygisk** | A Magisk feature that runs code inside Android's Zygote process. Disabled by default; enable it in Magisk → Settings. | [FAQ](FAQ.md) |
| **Zygote** | The Android process that preloads the app runtime and from which every app process is forked. | [Boot sequence](ARCHITECTURE.md#boot-sequence) |

---

## Terms in the source

The terms above are not abstractions — each one maps to a concrete contract in the code. The eight VHDX disks listed under **LUN**, for example, are attached in this fixed order by [`src/Service/VmConfigBuilder.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Service/VmConfigBuilder.cpp):

```cpp
disks_.push_back({InternString(sysPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly | kWslCoreDiskFlagRootFs, 0});
disks_.push_back({InternString(venPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(sysExtPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(prodPath), ext4Str, emptyStr, kWslCoreDiskFlagReadOnly, 0});
disks_.push_back({InternString(params.userdataVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
disks_.push_back({InternString(params.metadataVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
if (!params.bootVhdxPath.empty()) {
    disks_.push_back({InternString(params.bootVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
}
if (!params.miscVhdxPath.empty()) {
    disks_.push_back({InternString(params.miscVhdxPath), ext4Str, emptyStr, kWslCoreDiskFlagReadWrite, 0});
}
```

*Read-only for `system`, `vendor`, `system_ext`, and `product`; read-write for `userdata`, `metadata`, `boot`, and `misc`. The full explanation is in [Architecture](ARCHITECTURE.md#processes-folders-and-roles).*

---

## HTML and CSS in this guide

A glossary is a natural fit for a definition list or a small HTML card. The box below explains the three terms readers ask about most, using GitHub-safe HTML that needs no stylesheet:

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>VHDX</h3>
      <p>A virtual hard disk file. Every Android partition — system, vendor, userdata, boot, misc — is stored as a VHDX file.</p>
    </td>
    <td width="33%" valign="top">
      <h3>VirtioFS</h3>
      <p>The shared-folder protocol. Your Windows user folder appears in Android as <code>/sdcard/Windows</code> without copying.</p>
    </td>
    <td width="33%" valign="top">
      <h3>WFP</h3>
      <p>The Windows firewall engine. Open WSA Next uses it to keep Android off your LAN unless you turn on Local network access.</p>
    </td>
  </tr>
</table>

**The HTML source of that card:**

```html
<table>
  <tr>
    <td width="33%" valign="top">
      <h3>VHDX</h3>
      <p>A virtual hard disk file. Every Android partition — system, vendor, userdata, boot, misc — is stored as a VHDX file.</p>
    </td>
    <td width="33%" valign="top">
      <h3>VirtioFS</h3>
      <p>The shared-folder protocol. Your Windows user folder appears in Android as <code>/sdcard/Windows</code> without copying.</p>
    </td>
    <td width="33%" valign="top">
      <h3>WFP</h3>
      <p>The Windows firewall engine. Open WSA Next uses it to keep Android off your LAN unless you turn on Local network access.</p>
    </td>
  </tr>
</table>
```

**Optional CSS for a term-card grid in your own renderer** (fenced `css`; GitHub strips `<style>` blocks and inline styles, and the docs website uses only its Jekyll theme):

```css
.ow-term-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 14px;
  margin: 22px 0;
}

.ow-term {
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--grad-card-soft);
}

.ow-term dt {
  margin-bottom: 6px;
  color: var(--accent-bright);
  font-weight: 700;
  font-size: 0.94rem;
}

.ow-term dd {
  margin: 0;
  color: var(--muted);
  font-size: 0.86rem;
  line-height: 1.6;
}

.ow-term code {
  color: var(--text-strong);
  font-family: var(--font-mono);
  font-size: 0.86em;
}
```

> [!NOTE]
> **GitHub renders:** the three-column table, headings, paragraphs, and inline code. **GitHub strips:** the `.ow-term` styling. If you add a term to a guide, add it here in alphabetical order and link to the guide where it appears.

---

## Related reading

- [Start here](START_HERE.md) — the plain-language introduction
- [Documentation hub](README.md) — every guide, organized by audience
- [Architecture](ARCHITECTURE.md) — how the pieces fit together
- [Documentation components](DOCS_COMPONENTS.md) — the HTML and CSS kit used on this page
- [PTPDA](PTPDA.md) — the documentation architecture every project Markdown file follows
