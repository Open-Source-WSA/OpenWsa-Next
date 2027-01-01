# GPU and display

**OpenWsa Next presents every Android app as a native Windows window — and most of the engineering in the project exists to make that feel effortless.** This guide explains how a frame gets from an Android app to your monitor, why resizing a window doesn't restart the app, how GPU selection works, and what to check when graphics misbehave.

<img src="assets/display-pipeline.svg" alt="OpenWsa Next display pipeline: Android app to SurfaceFlinger and hwcomposer.windows.so, to guest Vulkan or GLES, through gfxstream and virtio-gpu, to host DisplayHost Direct3D 11 and DirectComposition, to the Win32 window; with the five-step zero-rebuild live resize path and ANGLE and multi-GPU fallbacks" width="100%" />

*The whole path at a glance. Details below.*

## The rendering pipeline in one paragraph

An Android app renders through **SurfaceFlinger** and the OpenWsa hardware composer (`hwcomposer.windows.so`). Frames leave the guest as Vulkan or OpenGL ES commands, travel through **gfxstream** over **`virtio-gpu`**, and land in the host **`DisplayHost`**, which presents them with **Direct3D 11** and **DirectComposition** into an ordinary Win32 window on your monitor.

Key properties:

| Property | What it means | Where it lives |
| :--- | :--- | :--- |
| **DirectComposition presentation** | Each app window owns a monitor-sized swap chain and clips it to the window bounds with `IDCompositionVisual::SetClip`. | `src/Client/DisplayHost.cpp` |
| **Zero-rebuild live resize** | Displays are created once at the monitor ceiling and never hot-plugged while dragging; Android Freeform receives continuous bounds updates and reflows in place at about 40 Hz. | `DisplayHost.cpp`, `OpenWsaShellManager` (`SystemUIApp.apk`), `WsaLaunchParamsModifier` (`openwsa-system_server.jar`) |
| **Zero-copy GPU path** | Supported adapters share WDDM 2.0+ NT handles across guest Vulkan, host ANGLE, and host Direct3D 11 — textures are not copied between processes. | gfxstream host backend + `OpenWsaDeviceHost.exe` |
| **Multi-monitor** | Windows can move between monitors. Mixed-DPI layouts are supported but hardware-specific, so reports are especially valuable. | `DisplayHost.cpp` |
| **ANGLE fallback** | Set **Vulkan driver → None** and guest GLES is translated to Direct3D 11 by ANGLE instead of using the Vulkan path. | OpenWsa Settings |

## Why resizing never restarts the app

Most virtualized Android window systems change the virtual display size when a window is resized, which makes Android treat it like a monitor being unplugged and plugged back in — apps get relaunched or frozen. OpenWsa Next takes a different route:

1. When an app window is created, its virtual display is created at the **monitor's maximum size** (`maxWidth × maxHeight`).
2. The swap chain is created at that same ceiling size.
3. When you drag the window edge, Windows only changes the **clip rectangle** (`IDCompositionVisual::SetClip`) and sends the new bounds to Android Freeform.
4. Android reflows the app at the new size; the display itself never changes and no frames need reallocation.
5. The result: **zero display hot-plugs, zero activity restarts, no black frame** as you drag.

> [!NOTE]
> A few apps ignore Android Freeform and force a fixed size or orientation. Those apps may letterbox or refuse to resize — that is the app's behavior, not a display bug.

## Multi-GPU selection

In **OpenWsa Settings → Display / GPU**, choose the adapter policy:

| Mode | Behavior | When to pick it |
| :--- | :--- | :--- |
| **High performance** | Prefer the discrete GPU | Laptops with a dedicated NVIDIA/AMD GPU; games and media apps |
| **Power saving** | Prefer the integrated GPU | Battery life, or when the discrete GPU driver causes glitches |
| **Specific GPU** | Use the selected adapter explicitly | Workstations and multi-GPU desktops |

If Vulkan rendering fails or shows artifacts, open **Advanced → Bridging & sharing → Vulkan driver** and select **None**. OpenWsa Next then falls back to **OpenGL ES through ANGLE** (Direct3D 11 underneath).

> [!TIP]
> Trying to isolate a graphics bug? Test the same app twice: once with Vulkan enabled and once with **Vulkan driver → None**. Reporting whether the problem follows the Vulkan path or happens in both modes saves maintainers a lot of guesswork.

## Compatibility matrix

| GPU vendor | Status | Notes |
| :--- | :--- | :--- |
| **NVIDIA GeForce** | Verified baseline | Works with the zero-copy Vulkan/D3D11 path (validation baseline: GeForce GTX 1650) |
| **Intel UHD / Iris Xe** | Verified baseline | Works on modern integrated graphics |
| **AMD Radeon** | Community testing | Some adapters may hit keyed-mutex or memory-allocation edge cases; use **Vulkan = None** if glitches occur |
| **Intel Arc** | Community testing | Use current drivers; report artifacts with adapter name, driver version, and logs |
| **Remote desktop / WARP / basic display** | Limited | Keyed-mutex sharing may not be available; use the ANGLE/OpenGL ES fallback |

Technical details of shipped fixes and open issues per vendor are tracked in the [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md).

## Known graphics issues and mitigations

### Black or corrupted app window

1. Update your GPU driver.
2. Set **Vulkan driver → None** to test the ANGLE/GLES path.
3. Switch between **High performance** and **Power saving** GPU to rule out adapter-specific issues.
4. Restart OpenWsa Next and reproduce with a single app.

### Device lost / driver reset (TDR)

Windows may reset the GPU after a hang. This surfaces in Android as a Vulkan device loss and can close or freeze the affected app. Check `%TEMP%\OpenWsaClient.log` and Windows Event Viewer for `Display` reset events, then update the driver or switch the GPU/Vulkan mode.

### Window content is blank after resizing

Live resize relies on Android Freeform reflow. If an app does not redraw, check whether the app supports freeform/resizable windows; some apps force fixed orientations or sizes.

### `SurfaceView` or video surface blank

Video paths depend on the guest codec and hardware composer integration. Capture logs and include the adapter name, driver version, app name, and reproduction steps in your report.

### First frame has a black strip or is cropped

This was a cold-boot single-HWND morph bounds mismatch and is fixed in v2.3.0. If you still see it, make sure you are on the current build.

## Collecting useful diagnostics

When reporting a display problem, include:

- GPU model and driver version (`dxdiag` output is ideal)
- Windows build (`winver`)
- OpenWsa Next version and package variant
- Selected GPU policy and Vulkan setting (Vulkan / None)
- Reproduction steps, and whether the problem also happens with **Vulkan = None**
- Relevant logs:
  - `%TEMP%\OpenWsaClient.log`
  - `%TEMP%\OpenWsaDeviceHost.log`
  - `C:\ProgramData\OpenWsaService\OpenWsaService.log`

If you are changing the graphics stack yourself, run the validation checklist in the [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md#validation-checklist).

## Related guides

- [GPU compatibility plan](GPU_COMPATIBILITY_PLAN.md) — shipped fixes, open vendor issues, validation checklist
- [Architecture § Display and input pipeline](ARCHITECTURE.md#display-and-input-pipeline) — how DisplayHost fits into the host stack
- [FAQ § GPU and display](FAQ.md#gpu-and-display) — quick answers
- [Glossary](GLOSSARY.md) — DirectComposition, gfxstream, WDDM, ANGLE, NT handle
