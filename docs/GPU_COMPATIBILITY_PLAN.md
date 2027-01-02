---
description: "Open WSA Next GPU compatibility: shipped Vulkan and D3D11 fixes, open AMD Radeon and Intel Arc issues, and the validation checklist for graphics changes."
---

# GPU compatibility plan

**The goal: Open WSA Next's zero-copy graphics path should work well on every modern Windows GPU, not just the validated baseline.** This page records what has already been fixed, what is still open for each vendor, and the exact checks a graphics change must pass before it ships.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

> [!NOTE]
> **Reference baseline:** `v1.9.8-vulkan-keyedmutex-scoped-lock-fix` (commit `9cfb553`)
> **Recorded:** 2026-11-23
> **Verified hardware:** NVIDIA GeForce GTX 1650 and compatible Intel integrated graphics; AMD Radeon and Intel Arc remain areas of active testing.

This is a tracking document: version numbers below are the historical releases in which each fix landed, not the current product version. For the current user-facing guide, see [GPU and display](GPU_AND_DISPLAY.md).

**In this guide**

1. [Current status at a glance](#current-status-at-a-glance)
2. [Rendering fixes already shipped (v1.9.4 – v1.9.8)](#rendering-fixes-already-shipped-v194--v198)
3. [Open compatibility areas](#open-compatibility-areas)
4. [Validation checklist](#validation-checklist)
5. [Reporting a GPU issue](#reporting-a-gpu-issue)
6. [HTML and CSS in this guide](#html-and-css-in-this-guide)
7. [Change history of this plan](#change-history-of-this-plan)

---

## Current status at a glance

| Vendor / adapter class | Status | Zero-copy Vulkan path | ANGLE fallback | Tracked issues |
| :--- | :--- | :---: | :---: | :--- |
| **NVIDIA GeForce** (baseline GTX 1650) | **Verified baseline** | Yes | Yes | None open in this plan |
| **Intel UHD / Iris Xe** | **Verified baseline** | Yes | Yes | Partial coverage; multi-GPU adapter selection open |
| **Intel Arc** | Community testing | Hardware-dependent | Yes | Open — see [§ Open compatibility areas](#open-compatibility-areas) |
| **AMD Radeon** | Community testing | Hardware-dependent | Yes | Open — see [§ Open compatibility areas](#open-compatibility-areas) |
| **Remote Desktop / WARP / basic display** | Limited | Usually unavailable | Yes (recommended) | Open — capability detection planned |

> [!TIP]
> **Not sure whether your issue is already known?** Search this page for your vendor and symptom before opening an issue. If it matches an open item, add your adapter name, driver version, and logs to the existing issue — more data points are more useful than duplicate reports.

---

## Rendering fixes already shipped (v1.9.4 – v1.9.8)

The following changes addressed Vulkan / Direct3D 11 interoperability issues in the gfxstream path across NVIDIA, AMD, and Intel GPUs:

| Version | Issue | Fix | Files |
| :--- | :--- | :--- | :--- |
| `v1.9.4` | Vulkan submit/free race | Synchronized `dispatchVkQueueSubmit` and `on_vkFreeMemory` with a `shared_mutex` | `VkDecoderGlobalState.cpp` |
| `v1.9.5` | Alignment issues on allocations smaller than 512 px | Fixed GOB padding and `VkAndroidNativeBuffer` handling for `VK_EXTERNAL_MEMORY_HANDLE_TYPE_D3D11_TEXTURE_KMT_BIT` | `VkAndroidNativeBuffer.cpp` |
| `v1.9.6` | Android display crash with NVIDIA driver (`nvoglv64.dll`, `0xC0000005`) | Fixed use-after-free by retiring `VkFence` objects before `DeviceOpTracker::OnDestroyDevice()` | `DeviceOpTracker.h/.cpp`, `VkDecoderGlobalState.cpp` |
| `v1.9.7` | Chrome rendering glitches / ANR / 3–8 s GLES stalls | Enabled `ID3D11Multithread::SetMultithreadProtected(TRUE)`, fixed Key 0 handling on the RenderThread path, and added `ReleaseAllGlKey0ForVulkan` for `g_guestVkMems` | `RenderThread.cpp`, `OpenWsaLatteOps.cpp` |
| `v1.9.8` | Blank Chrome `SurfaceView` surfaces and `kmMiss` stalls | Fixed command-buffer tracking of `guestKmColorBuffer`, scoped `vkQueueSubmit` keyed-mutex handling, reduced 2000 ms timeouts causing `VK_ERROR_DEVICE_LOST`, and aligned `AcquireForDisplay` to Key 1 | `OpenWsaLatteOps.h/.cpp`, `VkDecoderInternalStructs.h`, `VkDecoderGlobalState.cpp` |

**What these fixes have in common:** every one of them sits on the boundary between guest Vulkan and host Direct3D 11 — command submission, memory handles, fences, keyed mutexes, or buffer ownership. That boundary is where vendor drivers differ most, which is why it is the focus of this plan.

**Where these files live:** they are part of the third-party gfxstream and host graphics sources built into `gfxstream_backend.dll`; the gfxstream sources are not committed to this repository. The table records the historical fix locations for maintainers working on the graphics stack.

### How the zero-copy path is supposed to work

```mermaid
sequenceDiagram
    autonumber
    participant App as Android app
    participant Vk as Guest Vulkan (gfxstream encoder)
    participant Host as Host gfxstream backend (D3D11)
    participant Disp as DisplayHost (D3D11 + DirectComposition)

    App->>Vk: Acquire color buffer (gralloc / mapper5)
    Vk->>Host: vkAllocateMemory with D3D11 KMT handle request
    Host-->>Vk: Shared handle (NT handle)
    App->>Vk: Render + vkQueueSubmit
    Vk->>Host: Command stream over virtio-gpu
    Host->>Host: Execute on D3D11 device; acquire keyed mutex
    Host-->>Disp: Frame texture / GSK layer for task
    Disp->>Disp: Present into monitor-ceiling swap chain + SetClip
    Disp-->>App: Release keyed mutex (acquire on next frame)
```

*The keyed mutex (Key 0 for rendering, Key 1 for display acquisition) orders access to the shared texture between the host renderer and `DisplayHost`. A `kmMiss` is a failed or timed-out keyed-mutex acquisition, and it is the most common symptom in open vendor reports.*

---

## Open compatibility areas

### 1. Intel integrated / Arc GPUs

- **Status:** partially verified; Intel Iris Xe and Arc need more coverage.
- **Known symptoms:**
  1. `GetD3D11AdapterLUID` in `VkCommonOperations.cpp` may select a different adapter than ANGLE D3D11 or `DisplayHost` D3D11 on multi-GPU Intel systems, causing `OpenSharedResource` failures.
  2. Intel Vulkan drivers may reject `VK_EXTERNAL_MEMORY_HANDLE_TYPE_D3D11_TEXTURE_KMT_BIT` with `VK_KHR_win32_keyed_mutex` for several resolutions (`1507x360`, `1004x360`, `883x576`, `1420x570`, `640x300`), or report `mImageMemoryRequirements.size > importedColorBufferMemoryInfo.size`.
  3. Repeated resize stress tests surface `kmMiss` and `EGL_emulation` fallbacks when D3D11 sharing fails.

**Why the listed resolutions?** Those are dimensions produced by the four-window resize stress test (see the [validation checklist](#validation-checklist)). They are not special cases in the code; they are the sizes at which testers first observed the failures, which makes them useful reproducers.

**Current mitigation:** none specific to Intel beyond the general fallbacks. If you hit these symptoms, test with **Vulkan driver → None** (ANGLE/GLES path) and report the adapter name, driver version, and which resolutions fail.

### 2. AMD Radeon GPUs

- **Status:** open.
- **Known symptoms:**
  1. In `VkAndroidNativeBuffer.cpp`, AMD drivers may reject `dedicatedAllocation` requests with `VK_ERROR_OUT_OF_DEVICE_MEMORY`; query `vkGetImageMemoryRequirements2` and `VkMemoryDedicatedRequirements` before requesting dedicated allocation.
  2. AMD drivers may not consistently support `VkWin32KeyedMutexAcquireReleaseInfoKHR`, leading to `kmMiss` or `VK_ERROR_DEVICE_LOST`.
  3. Chrome video playback (`SurfaceView` / AHB paths) may show blank frames or stalls on AMD drivers.

**Current mitigation:** use **Vulkan driver → None** when artifacts or device-lost errors occur. Report whether the problem persists with ANGLE enabled.

### 3. Remote Desktop, WARP, and basic display adapters

- **Status:** open.
- **Problem:** RDP sessions, WARP, or basic display adapters typically do not support Vulkan keyed-mutex or cross-adapter external memory.
- **Plan:** detect adapter capability up front and prefer the ANGLE/GLES staging path; expose an explicit compatibility mode in OpenWsa Settings rather than hard-failing.

> [!NOTE]
> The compatibility-mode detection and the explicit Settings option described here are **planned**. In v2.3.0, the manual workaround is **Vulkan driver → None** in **OpenWsa Settings → Advanced → Bridging & sharing**.

### 4. Diagnostics and recovery from driver resets

- Map `DXGI_ERROR_DEVICE_REMOVED` and `DXGI_ERROR_DEVICE_RESET` (TDR) to structured `VK_ERROR_DEVICE_LOST` handling so `DisplayHost` logs the affected app and adapter, and allow the subsystem to recover without losing user data.
- Log GPU adapter name, vendor ID, device ID, and LUID consistently across ANGLE Direct3D 11, `DisplayHost` Direct3D 11, and Vulkan paths.

**Status:** planned / in progress as part of the graphics hardening work. Today, a TDR shows up in Windows Event Viewer (source `Display`) and in `%TEMP%\OpenWsaClient.log`; include both in a report.

---

## Validation checklist

After changes to the GPU or display stack:

1. `WsaClient.exe --self-test` must return `0`.
2. Run a four-window resize stress test (for example `1362x360` → `883x576` → `1507x360`, rapid drag, 150+ resizes, five iterations):
   - `EVENTLOG_CRASHES = 0` for `WsaClient.exe`
   - `CHROME_ANR = 0`, `SURFACESYNC_TIMEOUT = 0`, `GPU_FATAL = 0`
   - `BLACK_SURFACEVIEW_DUMPS = 0` for normal and video content
   - Direct3D 11 presentation completes without device removal
   - `DisplayHost` `kmMiss` is `0` (or below 1%), and `EGL_emulation` fallback does not occur at 60 FPS (< 16 ms frame time)

**Run the first check from the release folder:**

```powershell
.\WsaClient.exe --self-test
if ($LASTEXITCODE -eq 0) { "self-test: PASS" } else { "self-test: FAIL ($LASTEXITCODE)" }
```

**The zero-ResizeBuffers fast path the resize stress test exercises** — from [`src/Client/DisplayHost.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Client/DisplayHost.cpp):

```cpp
// SwapChain is allocated at full monitor ceiling (e.g. 1920x1080) and hardware-clipped
// via IDCompositionVisual::SetClip(0, 0, min(cw, scW), min(ch, scH)) -> 0ms stalls on resize!
const bool dcompFits = (win.dcompVisual != nullptr) &&
    (width <= win.allocatedScW && height <= win.allocatedScH && win.scFormat == targetFmt);
const bool exactMatch = (win.allocatedScW == width && win.allocatedScH == height && win.scFormat == targetFmt);
if (dcompFits || exactMatch) {
    if (win.scWidth.load(std::memory_order_acquire) != width ||
        win.scHeight.load(std::memory_order_acquire) != height) {
        win.scWidth.store(width, std::memory_order_release);
        win.scHeight.store(height, std::memory_order_release);
    }
    return true;
}
```

*When the requested size already fits inside the allocated monitor-ceiling swap chain, the presenter only updates the tracked width/height and returns — no `ResizeBuffers`, no allocation stall.*

**What each metric means and where to look for it:**

| Metric | Pass criterion | What it indicates | Where to check |
| :--- | :--- | :--- | :--- |
| `WsaClient.exe --self-test` exit code | `0` | Core client components initialize | Console output |
| `EVENTLOG_CRASHES` (WsaClient.exe) | `0` | No client crashes during the run | Windows Event Log, Application |
| `CHROME_ANR` | `0` | Chrome does not stop responding under resize load | `adb logcat` / Android ANR traces |
| `SURFACESYNC_TIMEOUT` | `0` | Frames reach the compositor in time | Client / device-host logs |
| `GPU_FATAL` | `0` | No fatal graphics errors | `%TEMP%\OpenWsaDeviceHost.log` |
| `BLACK_SURFACEVIEW_DUMPS` | `0` | `SurfaceView` and video content present pixels | Visual inspection / test capture |
| Direct3D 11 device removal | None | No TDR during the run | Event Viewer `Display` events, client log |
| `DisplayHost` `kmMiss` | `0` or < 1% | Keyed-mutex handoff between renderer and presenter is healthy | `%TEMP%\OpenWsaClient.log` |
| `EGL_emulation` fallback at 60 FPS | None (< 16 ms frame time) | Zero-copy path is active, not software/emulation fallback | Client log / frame-time measurement |

> [!IMPORTANT]
> A graphics change that does not pass every item above should stay in review or behind an opt-in switch. Performance claims without the stress-test numbers are not accepted.

---

## Reporting a GPU issue

Include the adapter name, vendor, driver version (`dxdiag`), Windows build, selected GPU mode, whether **Vulkan driver = None** changes the result, reproduction steps, and logs (`%TEMP%\OpenWsaClient.log`, `%TEMP%\OpenWsaDeviceHost.log`, `C:\ProgramData\OpenWsaService\OpenWsaService.log`). Open an issue at [github.com/Open-Source-WSA/Open-WSA-Next/issues](https://github.com/Open-Source-WSA/Open-WSA-Next/issues).

**Minimum viable GPU report:**

```text
Adapter: NVIDIA GeForce RTX 4060 Laptop GPU (or AMD Radeon RX 7800 XT, Intel Arc A770, …)
Driver: 566.36 (from dxdiag)
Windows: 11 24H2 build 26100.x
Open WSA Next: v2.3.0 GMS
GPU mode: High performance | Power saving | Specific GPU
Vulkan driver: Vulkan | None
Does it also happen with Vulkan driver = None? yes / no / not tried
App + version:
Steps: 1) … 2) … 3) …
Expected vs actual:
Logs: attached (OpenWsaClient.log, OpenWsaDeviceHost.log, OpenWsaService.log)
```

> [!WARNING]
> Read logs before posting them. They may contain your Windows user name, device names, or app package names. Remove anything you do not want to publish.

---

## HTML and CSS in this guide

This compatibility matrix is a pure-HTML table that GitHub renders without a stylesheet. It uses alignment attributes and inline code cells, so it stays readable in any Markdown renderer:

<table>
  <tr>
    <th align="left">Adapter</th>
    <th align="center">Zero-copy Vulkan</th>
    <th align="center">ANGLE fallback</th>
    <th align="left">Next step</th>
  </tr>
  <tr>
    <td>NVIDIA GeForce (GTX 1650 baseline)</td>
    <td align="center">✔ Verified</td>
    <td align="center">✔ Available</td>
    <td>Report regressions with stress-test numbers</td>
  </tr>
  <tr>
    <td>Intel UHD / Iris Xe</td>
    <td align="center">✔ Verified (partial)</td>
    <td align="center">✔ Available</td>
    <td>Report multi-GPU and resolution-specific failures</td>
  </tr>
  <tr>
    <td>Intel Arc</td>
    <td align="center">△ Community testing</td>
    <td align="center">✔ Available</td>
    <td>Test with current drivers; report with <code>dxdiag</code></td>
  </tr>
  <tr>
    <td>AMD Radeon</td>
    <td align="center">△ Community testing</td>
    <td align="center">✔ Available</td>
    <td>Report <code>kmMiss</code>, device-lost, and blank video cases</td>
  </tr>
  <tr>
    <td>Remote Desktop / WARP / basic display</td>
    <td align="center">✘ Usually unavailable</td>
    <td align="center">✔ Recommended</td>
    <td>Use <strong>Vulkan driver → None</strong></td>
  </tr>
</table>

**The HTML source of that table:**

```html
<table>
  <tr>
    <th align="left">Adapter</th>
    <th align="center">Zero-copy Vulkan</th>
    <th align="center">ANGLE fallback</th>
    <th align="left">Next step</th>
  </tr>
  <tr>
    <td>NVIDIA GeForce (GTX 1650 baseline)</td>
    <td align="center">✔ Verified</td>
    <td align="center">✔ Available</td>
    <td>Report regressions with stress-test numbers</td>
  </tr>
  <tr>
    <td>Intel UHD / Iris Xe</td>
    <td align="center">✔ Verified (partial)</td>
    <td align="center">✔ Available</td>
    <td>Report multi-GPU and resolution-specific failures</td>
  </tr>
  <tr>
    <td>Intel Arc</td>
    <td align="center">△ Community testing</td>
    <td align="center">✔ Available</td>
    <td>Test with current drivers; report with <code>dxdiag</code></td>
  </tr>
  <tr>
    <td>AMD Radeon</td>
    <td align="center">△ Community testing</td>
    <td align="center">✔ Available</td>
    <td>Report <code>kmMiss</code>, device-lost, and blank video cases</td>
  </tr>
  <tr>
    <td>Remote Desktop / WARP / basic display</td>
    <td align="center">✘ Usually unavailable</td>
    <td align="center">✔ Recommended</td>
    <td>Use <strong>Vulkan driver → None</strong></td>
  </tr>
</table>
```

**Optional CSS for a compatibility legend in your own renderer** (fenced `css`; GitHub strips `<style>` and inline styles, and the docs website uses only its Jekyll theme):

```css
.ow-compat {
  margin: 22px 0;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--grad-card-soft);
}

.ow-compat table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}

.ow-compat th {
  padding: 12px 14px;
  background: rgba(125, 211, 252, 0.06);
  color: var(--text-strong);
  font-size: 0.74rem;
  letter-spacing: 0.05em;
  text-align: left;
  text-transform: uppercase;
}

.ow-compat td {
  padding: 11px 14px;
  border-top: 1px solid var(--divider);
  color: var(--muted);
  vertical-align: top;
}

.ow-compat .is-good { color: var(--good); font-weight: 600; }
.ow-compat .is-mid  { color: var(--warn); font-weight: 600; }
.ow-compat .is-bad  { color: #fb7185; font-weight: 600; }
```

> [!NOTE]
> **GitHub renders:** all five rows, the aligned columns, the check/triangle/cross characters, bold text, and inline code. **GitHub strips:** the `.ow-compat` wrapper, color classes, and hover styling; the text itself carries the status, so the meaning survives without color.

---

## Change history of this plan

| Date | Change |
| :--- | :--- |
| 2026-11-23 | Baseline recorded at `v1.9.8-vulkan-keyedmutex-scoped-lock-fix` (commit `9cfb553`); verified on NVIDIA GeForce GTX 1650 and Intel integrated graphics. |
| — | Future updates: add a row to the vendor table when a fix ships or a new issue is confirmed; keep the validation checklist in sync with the stress-test tooling. |

*This page is a living tracking document. When you fix an item, move it from "Open compatibility areas" to the shipped table with the version, the symptom, the fix, and the files touched.*

---

## Related guides

- [GPU and display](GPU_AND_DISPLAY.md) — user-facing rendering pipeline and troubleshooting
- [Architecture](ARCHITECTURE.md) — where the host graphics components live
- [Glossary](GLOSSARY.md) — keyed mutex, KMT handle, gfxstream, WDDM
- [Building from source](BUILDING.md) — building the host binaries that carry graphics fixes
- [Documentation components](DOCS_COMPONENTS.md) — the HTML and CSS kit used on this page
- [PTPDA](PTPDA.md) — the documentation architecture every project Markdown file follows
