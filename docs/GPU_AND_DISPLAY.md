# GPU and display

**Open WSA Next presents every Android app as a native Windows window — and most of the engineering in the project exists to make that feel effortless.** This guide explains how a frame gets from an Android app to your monitor, why resizing a window doesn't restart the app, how GPU selection works, and what to check when graphics misbehave.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

<img src="assets/display-pipeline.svg" alt="Open WSA Next display pipeline: Android app to SurfaceFlinger and hwcomposer.windows.so, to guest Vulkan or GLES, through gfxstream and virtio-gpu, to host DisplayHost Direct3D 11 and DirectComposition, to the Win32 window; with the five-step zero-rebuild live resize path and ANGLE and multi-GPU fallbacks" width="100%" />

*The whole path at a glance. Details below.*

**In this guide**

1. [The rendering pipeline in one paragraph](#the-rendering-pipeline-in-one-paragraph)
2. [The pipeline, step by step](#the-pipeline-step-by-step)
3. [Why resizing never restarts the app](#why-resizing-never-restarts-the-app)
4. [Multi-GPU selection](#multi-gpu-selection)
5. [Compatibility matrix](#compatibility-matrix)
6. [Fallback to ANGLE (OpenGL ES)](#fallback-to-angle-opengl-es)
7. [Known graphics issues and mitigations](#known-graphics-issues-and-mitigations)
8. [Collecting useful diagnostics](#collecting-useful-diagnostics)
9. [HTML and CSS in this guide](#html-and-css-in-this-guide)
10. [Quick troubleshooting table](#quick-troubleshooting-table)

---

## The rendering pipeline in one paragraph

An Android app renders through **SurfaceFlinger** and the Open WSA Next hardware composer (`hwcomposer.windows.so`). Frames leave the guest as Vulkan or OpenGL ES commands, travel through **gfxstream** over **`virtio-gpu`**, and land in the host **`DisplayHost`**, which presents them with **Direct3D 11** and **DirectComposition** into an ordinary Win32 window on your monitor.

**Key properties:**

| Property | What it means | Where it lives |
| :--- | :--- | :--- |
| **DirectComposition presentation** | Each app window owns a monitor-sized swap chain and clips it to the window bounds with `IDCompositionVisual::SetClip`. | `src/Client/DisplayHost.cpp` |
| **Zero-rebuild live resize** | Displays are created once at the monitor ceiling and never hot-plugged while dragging; Android Freeform receives continuous bounds updates and reflows in place at about 40 Hz. | `DisplayHost.cpp`, `OpenWsaShellManager` (`SystemUIApp.apk`), `WsaLaunchParamsModifier` (`openwsa-system_server.jar`) |
| **Zero-copy GPU path** | Supported adapters share WDDM 2.0+ NT handles across guest Vulkan, host ANGLE, and host Direct3D 11 — textures are not copied between processes. | gfxstream host backend + `OpenWsaDeviceHost.exe` |
| **Multi-monitor** | Windows can move between monitors. Mixed-DPI layouts are supported but hardware-specific, so reports are especially valuable. | `DisplayHost.cpp` |
| **ANGLE fallback** | Set **Vulkan driver → None** and guest GLES is translated to Direct3D 11 by ANGLE instead of using the Vulkan path. | OpenWsa Settings |
| **HDR / wide color** | Not a promised feature; treat color behavior as governed by the Windows desktop and the driver. | — |

---

## The pipeline, step by step

```mermaid
flowchart LR
    subgraph GUEST["Android 15 guest"]
        APP["Android app"] --> SF["SurfaceFlinger"]
        SF --> HWC["hwcomposer.windows.so<br/>composer3 / HWC2"]
        HWC --> GSK["GSK / gralloc buffers"]
        GSK --> VK["Guest Vulkan<br/>(or GLES → ANGLE)"]
    end
    subgraph BOUNDARY["virtio-gpu + gfxstream"]
        GFX["gfxstream command stream<br/>and host backend"]
    end
    subgraph HOST["Windows host"]
        DH["OpenWsaDeviceHost.exe"] --> CL["WsaClient.exe<br/>DisplayHost"]
        CL --> SC["Monitor-ceiling swap chain<br/>D3D11"]
        SC --> DC["DirectComposition visual<br/>SetClip(cw, ch)"]
        DC --> WIN["Win32 app window"]
    end
    VK --> GFX --> DH
    WIN -.->|"WM_SIZE / drag"| CL
    CL -.->|"Freeform bounds update · zero hot-plug"| HWC
```

| Stage | What happens | Source |
| :---: | :--- | :--- |
| **1** | An app draws its UI into a surface (Canvas, OpenGL ES, Vulkan, or a `SurfaceView` / video overlay). | — |
| **2** | SurfaceFlinger asks the hardware composer to compose the visible layers. | `guest/hals/` composer3 / HWC2 services |
| **3** | The Open WSA Next composer hands layers to the guest graphics stack; buffers are allocated by the custom gralloc/mapper HALs and carried as native handles. | `openwsa_composer3_service.c`, `openwsa_hwc2.c`, `openwsa_mapper5.c` |
| **4** | Guest Vulkan (or GLES through ANGLE) submits commands to the **gfxstream** encoder. The command stream and shared memory travel over **`virtio-gpu`**. | gfxstream guest libraries, `src/Service/VirtioPciTransport.cpp` |
| **5** | The gfxstream host backend inside **`OpenWsaDeviceHost.exe`** executes the commands against Direct3D 11 on the selected adapter and produces frames for the task. | `src/DeviceHost/` |
| **6** | **`DisplayHost`** inside `WsaClient.exe` receives the frame for each task, copies/presents it into that window's DirectComposition swap chain, and commits the visual. | `src/Client/DisplayHost.cpp` |
| **7** | DirectComposition presents the clipped visual on screen. Input events travel the other way (Windows Raw Input → HvSocket → Android input). | `DisplayHost.cpp`, `OpenWsaTsfTextStore.cpp` |

**What zero-copy means here:** on supported adapters, the texture behind a guest color buffer and the texture sampled by the host compositor are the **same GPU allocation**, referenced through a WDDM 2.0+ NT handle. A frame does not make a round trip through system memory. When that sharing path is unavailable — older drivers, remote desktop, some adapters — the pipeline falls back to a copy/staging path (or ANGLE), which is slower but still renders.

---

## Why resizing never restarts the app

Most virtualized Android window systems change the virtual display size when a window is resized, which makes Android treat it like a monitor being unplugged and plugged back in — apps get relaunched or frozen. Open WSA Next takes a different route:

1. When an app window is created, its virtual display is created at the **monitor's maximum size** (`maxWidth × maxHeight`).
2. The swap chain is created at that same ceiling size.
3. When you drag the window edge, Windows only changes the **clip rectangle** (`IDCompositionVisual::SetClip`) and sends the new bounds to Android Freeform.
4. Android reflows the app at the new size; the display itself never changes and no frames need reallocation.
5. The result: **zero display hot-plugs, zero activity restarts, no black frame** as you drag.

> [!NOTE]
> A few apps ignore Android Freeform and force a fixed size or orientation. Those apps may letterbox or refuse to resize — that is the app's behavior, not a display bug.

**The key code path in `DisplayHost.cpp`** — the clip update on resize:

```cpp
win.dcompVisual->SetOffsetX(static_cast<float>(rc.left));
win.dcompVisual->SetOffsetY(static_cast<float>(rc.top));
// Optimal 1:1 Native Desktop Presentation (identical to Chrome/Edge/Official WSA):
// NEVER rubber-stretch the Android surface during border drag or maximize!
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

*Excerpt from [`src/Client/DisplayHost.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Client/DisplayHost.cpp).*

**And the fast path that skips reallocating the swap chain when the new size still fits inside the allocated ceiling:**

```cpp
// Zero-ResizeBuffers Fast Path (DirectComposition):
// SwapChain is allocated at full monitor ceiling (e.g. 1920x1080) and hardware-clipped
// via IDCompositionVisual::SetClip(0, 0, min(cw, scW), min(ch, scH)) -> 0ms stalls on resize!
const bool dcompFits = (win.dcompVisual != nullptr) &&
    (width <= win.allocatedScW && height <= win.allocatedScH && win.scFormat == targetFmt);
```

**Why this design matters — the three things it prevents:**

| Old behaviour (display-size resize) | Open WSA Next behaviour (clip + Freeform bounds) |
| :--- | :--- |
| Windows changes the virtual display resolution | Virtual display stays at monitor maximum; only the clip changes |
| Android hot-plugs the display → apps receive configuration change and may restart | Display is never hot-plugged; Android gets a Freeform window bounds update |
| Swap chain is resized on every drag step → `ResizeBuffers` stalls, black frames | Swap chain is already large enough; resize is a clip update at up to 144 Hz |
| Activity relaunch loses transient UI state | App reflows in place; state is kept |

**What the app sees in each step:**

```text
Drag edge 20 px right
  → Windows: WM_SIZE (cw grows by 20)
  → DisplayHost: SetClip(0, 0, min(cw, scW), min(ch, scH)) + Commit  (frame-accurate, immediate)
  → Android: Freeform bounds update (updateAndroidWindow)            (about 40 Hz, coalesced)
  → App: onConfigurationChanged / layout at new width                (no activity restart)
  → DisplayHost: next frame already at the new width inside the ceiling swap chain
```

---

## Multi-GPU selection

In **OpenWsa Settings → Display / GPU**, choose the adapter policy:

| Mode | Behavior | When to pick it |
| :--- | :--- | :--- |
| **High performance** | Prefer the discrete GPU | Laptops with a dedicated NVIDIA/AMD GPU; games and media apps |
| **Power saving** | Prefer the integrated GPU | Battery life, or when the discrete GPU driver causes glitches |
| **Specific GPU** | Use the selected adapter explicitly | Workstations and multi-GPU desktops |

**Why GPU selection is more than a preference:** on a multi-GPU laptop, the guest graphics backend, ANGLE's Direct3D 11 device, and `DisplayHost`'s Direct3D 11 device must all agree on one adapter so textures can be shared. Choosing a mode tells the stack which adapter to bind; a mismatch between the adapters is one of the known failure modes on multi-GPU Intel systems (see the [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md)).

**Check which GPU Windows assigns to the app:** in **Settings → System → Display → Graphics**, add `WsaClient.exe` (and `OpenWsaDeviceHost.exe`) and review their GPU preference. Match this with the OpenWsa Settings choice to avoid surprises.

---

## Fallback to ANGLE (OpenGL ES)

If Vulkan rendering fails or shows artifacts, open **Advanced → Bridging & sharing → Vulkan driver** and select **None**. Open WSA Next then falls back to **OpenGL ES through ANGLE** (Direct3D 11 underneath).

| Setting | Guest rendering API | Host translation | Best for |
| :--- | :--- | :--- | :--- |
| **Vulkan driver** (default) | Vulkan (with GLES as the app requests) | gfxstream → host Vulkan/D3D11 zero-copy path | Best performance and features on the verified baseline |
| **Vulkan driver → None** | OpenGL ES only (apps that require Vulkan may not start) | Guest GLES → ANGLE → Direct3D 11 | Diagnosing Vulkan-specific bugs; adapters or drivers with weak Vulkan/KeyedMutex support |

> [!TIP]
> Trying to isolate a graphics bug? Test the same app twice: once with Vulkan enabled and once with **Vulkan driver → None**. Reporting whether the problem follows the Vulkan path or happens in both modes saves maintainers a lot of guesswork.

> [!WARNING]
> Some apps and games require Vulkan and will refuse to start with **Vulkan driver → None**. That is expected: the setting removes Vulkan from the guest, it does not emulate it.

---

## Compatibility matrix

| GPU vendor | Status | Notes |
| :--- | :--- | :--- |
| **NVIDIA GeForce** | Verified baseline | Works with the zero-copy Vulkan/D3D11 path (validation baseline: GeForce GTX 1650) |
| **Intel UHD / Iris Xe** | Verified baseline | Works on modern integrated graphics |
| **AMD Radeon** | Community testing | Some adapters may hit keyed-mutex or memory-allocation edge cases; use **Vulkan = None** if glitches occur |
| **Intel Arc** | Community testing | Use current drivers; report artifacts with adapter name, driver version, and logs |
| **Remote desktop / WARP / basic display** | Limited | Keyed-mutex sharing may not be available; use the ANGLE/OpenGL ES fallback |

Technical details of shipped fixes and open issues per vendor are tracked in the [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md).

**What "verified baseline" means:** the maintainers have tested that configuration and it is the reference for the resize stress test in the compatibility plan. It does not mean every driver version or every app is bug-free. "Community testing" means it works for users in many cases, but issues are still being collected and fixed; please report yours with the diagnostics below.

---

## Known graphics issues and mitigations

### Black or corrupted app window

1. Update your GPU driver.
2. Set **Vulkan driver → None** to test the ANGLE/GLES path.
3. Switch between **High performance** and **Power saving** GPU to rule out adapter-specific issues.
4. Restart Open WSA Next and reproduce with a single app.

**What is happening:** a black or corrupted window usually means the host received a frame with an empty or wrong texture — either the guest's command stream referenced a buffer the host could not open (shared-resource failure), or the app's surface was not committed before presentation. Testing Vulkan → None isolates the first case; testing both GPU modes isolates the second.

### Device lost / driver reset (TDR)

Windows may reset the GPU after a hang. This surfaces in Android as a Vulkan device loss and can close or freeze the affected app. Check `%TEMP%\OpenWsaClient.log` and Windows Event Viewer for `Display` reset events, then update the driver or switch the GPU/Vulkan mode.

**What to look for in Event Viewer:** open **Event Viewer → Windows Logs → System**, filter by source **`Display`**, and look for events with ID 4101 ("Display driver stopped responding and has recovered"). If those events line up with the time an app closed, the cause is a host GPU timeout, not an Android app crash.

### Window content is blank after resizing

Live resize relies on Android Freeform reflow. If an app does not redraw, check whether the app supports freeform/resizable windows; some apps force fixed orientations or sizes.

### `SurfaceView` or video surface blank

Video paths depend on the guest codec and hardware composer integration. Capture logs and include the adapter name, driver version, app name, and reproduction steps in your report.

> [!NOTE]
> On AMD drivers, blank `SurfaceView` content and stalls during Chrome video playback are open items in the [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md). Testing with **Vulkan driver → None** helps confirm whether the issue is in the Vulkan path.

### First frame has a black strip or is cropped

This was a cold-boot single-HWND morph bounds mismatch and is fixed in v2.3.0. If you still see it, make sure you are on the current build.

### Multi-monitor and mixed DPI

Moving windows between monitors with different scale factors is supported but hardware- and configuration-dependent. When reporting, include your monitor layout, scaling values, and `dxdiag` output.

### High CPU/GPU use while idle

An idle Android window should present at a low rate. If `WsaClient.exe` or `OpenWsaDeviceHost.exe` stays at high GPU utilization with no animation on screen:

1. Check which app is running (an animated launcher, video, or game will legitimately use GPU).
2. Check whether the GPU mode selected the wrong adapter (for example the discrete GPU for a 2D-only app on battery).
3. Collect logs and report with the app name and the GPU mode.

---

## Collecting useful diagnostics

When reporting a display problem, include:

- GPU model and driver version (`dxdiag` output is ideal)
- Windows build (`winver`)
- Open WSA Next version and package variant
- Selected GPU policy and Vulkan setting (Vulkan / None)
- Reproduction steps, and whether the problem also happens with **Vulkan = None**
- Relevant logs:
  - `%TEMP%\OpenWsaClient.log`
  - `%TEMP%\OpenWsaDeviceHost.log`
  - `C:\ProgramData\OpenWsaService\OpenWsaService.log`

**Collect the host details in one command:**

```powershell
$diag = "D:\OpenWsaDiag"
New-Item -ItemType Directory -Force -Path $diag | Out-Null

dxdiag /t (Join-Path $diag "dxdiag.txt")
(Get-CimInstance Win32_VideoController |
    Select-Object Name, DriverVersion, DriverDate, AdapterRAM, Status) |
    Format-List | Out-File (Join-Path $diag "gpu.txt")

Copy-Item "$env:TEMP\OpenWsaClient.log" $diag -ErrorAction SilentlyContinue
Copy-Item "$env:TEMP\OpenWsaDeviceHost.log" $diag -ErrorAction SilentlyContinue
Copy-Item "C:\ProgramData\OpenWsaService\OpenWsaService.log" $diag -ErrorAction SilentlyContinue

Get-ChildItem $diag
```

**Run the built-in self-tests before reporting:**

```powershell
WsaClient.exe --self-test
```

If you are changing the graphics stack yourself, run the validation checklist in the [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md#validation-checklist).

---

## HTML and CSS in this guide

A graphics guide benefits from a compact "test this first" card. Here it is as HTML that GitHub renders with no stylesheet:

<table>
  <tr>
    <th align="left" width="28%">Try this</th>
    <th align="left">What it tells you</th>
  </tr>
  <tr>
    <td><strong>Vulkan driver → None</strong></td>
    <td>If the problem disappears, it lives on the Vulkan/gfxstream path. If it stays, it is in the GLES/ANGLE path or the app itself.</td>
  </tr>
  <tr>
    <td><strong>Switch GPU mode</strong></td>
    <td>If the problem follows one adapter, it is adapter- or driver-specific.</td>
  </tr>
  <tr>
    <td><strong>Update the GPU driver</strong></td>
    <td>Many black-window and keyed-mutex issues are fixed by a current driver.</td>
  </tr>
  <tr>
    <td><strong>Single app, fresh start</strong></td>
    <td>Rules out conflicts between apps and leftover state from a previous session.</td>
  </tr>
</table>

**The HTML source of that card:**

```html
<table>
  <tr>
    <th align="left" width="28%">Try this</th>
    <th align="left">What it tells you</th>
  </tr>
  <tr>
    <td><strong>Vulkan driver → None</strong></td>
    <td>If the problem disappears, it lives on the Vulkan/gfxstream path. If it stays, it is in the GLES/ANGLE path or the app itself.</td>
  </tr>
  <tr>
    <td><strong>Switch GPU mode</strong></td>
    <td>If the problem follows one adapter, it is adapter- or driver-specific.</td>
  </tr>
  <tr>
    <td><strong>Update the GPU driver</strong></td>
    <td>Many black-window and keyed-mutex issues are fixed by a current driver.</td>
  </tr>
  <tr>
    <td><strong>Single app, fresh start</strong></td>
    <td>Rules out conflicts between apps and leftover state from a previous session.</td>
  </tr>
</table>
```

**Optional CSS for a status card in your own renderer** (fenced `css`; GitHub strips `<style>` and inline styles, and the docs website uses only its Jekyll theme):

```css
.ow-gpu-card {
  display: grid;
  gap: 4px;
  margin: 20px 0;
  padding: 18px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--grad-card);
  box-shadow: 0 16px 38px rgba(2, 8, 20, 0.35);
}

.ow-gpu-card h3 {
  margin: 0 0 8px;
  color: var(--text-strong);
  font-size: 0.98rem;
}

.ow-gpu-card table {
  width: 100%;
  border-collapse: collapse;
}

.ow-gpu-card th {
  padding: 8px 10px;
  color: var(--faint);
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  text-align: left;
  text-transform: uppercase;
}

.ow-gpu-card td {
  padding: 9px 10px;
  border-top: 1px solid var(--divider);
  color: var(--muted);
  font-size: 0.88rem;
  vertical-align: top;
}

.ow-gpu-card tr:hover td {
  background: var(--row-hover);
}
```

> [!NOTE]
> **GitHub renders:** the table, column headers, bold text, and arrows. **GitHub strips:** the `.ow-gpu-card` styling, shadows, hover, and rounded corners. The complete HTML-and-CSS reference is in [DOCS_COMPONENTS.md](DOCS_COMPONENTS.md).

---

## Quick troubleshooting table

| Symptom | First check | If it persists |
| :--- | :--- | :--- |
| Black window | Vulkan driver → None | Update driver; try the other GPU mode; report with logs |
| Corrupted or flickering frame | Same app in both GPU modes | Update driver; report GPU model, driver version, adapter LUID if visible in logs |
| App closes with device-lost | Event Viewer `Display` reset events near the time | Update driver; switch Vulkan driver → None |
| Blank after resize | Does the app support Freeform / resizing? | Test at the initial size; report the app name and steps |
| Video `SurfaceView` blank | Vulkan driver → None | Report app, codec, GPU, and logs |
| Black strip on first frame | Confirm the build is the current v2.3.0 | Report with `dxdiag` and logs |
| Multi-monitor DPI blur or wrong size | Monitor scaling values | Report the monitor layout and `dxdiag` |
| High GPU use at idle | Which app is open, and which GPU is selected | Report the app and GPU mode |

---

## Related guides

- [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md) — shipped fixes, open vendor issues, validation checklist
- [Architecture § Display and input pipeline](ARCHITECTURE.md#display-and-input-pipeline) — how DisplayHost fits into the host stack
- [FAQ § GPU and display](FAQ.md#gpu-and-display) — quick answers
- [Glossary](GLOSSARY.md) — DirectComposition, gfxstream, WDDM, ANGLE, NT handle
- [Documentation components](DOCS_COMPONENTS.md) — the HTML and CSS kit used on this page
- [PTPDA](PTPDA.md) — the documentation architecture every project Markdown file follows
