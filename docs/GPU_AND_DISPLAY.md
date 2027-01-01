# GPU and display

OpenWsa Next presents every Android app as a native Windows window. This guide explains the rendering path, multi-GPU selection, live resize behavior, and how to troubleshoot GPU issues.

## Rendering pipeline

```text
Android app
  → SurfaceFlinger / hwcomposer.windows.so
  → guest Vulkan (or GLES through ANGLE)
  → gfxstream / virtio-gpu
  → host DisplayHost (Direct3D 11 + DirectComposition)
  → Win32 window on your monitor
```

Key properties:

- **DirectComposition presentation** — each app window owns a monitor-sized swap chain and clips it to the window bounds with `IDCompositionVisual::SetClip`.
- **Zero-rebuild live resize** — Android Freeform receives continuous bounds updates while dragging; displays are not hot-plugged, so apps reflow instead of restarting.
- **Zero-copy GPU path** — supported adapters share WDDM 2.0+ NT handles across the guest Vulkan, host ANGLE, and host D3D11 paths.
- **Multi-monitor** — windows can move across monitors; mixed-DPI setups are supported but are an area where hardware-specific reports are especially useful.

## Multi-GPU selection

In **OpenWsa Settings → Display / GPU**, choose the adapter policy:

| Mode | Behavior |
| :--- | :--- |
| High performance | Prefer the discrete GPU |
| Power saving | Prefer the integrated GPU |
| Specific GPU | Use the selected adapter explicitly |

If Vulkan rendering fails or shows artifacts, open **Advanced → Bridging & sharing → Vulkan driver** and select **None**. OpenWsa Next then falls back to OpenGL ES through ANGLE.

## Compatibility matrix

| GPU vendor | Status | Notes |
| :--- | :--- | :--- |
| NVIDIA GeForce | Verified baseline | Works with the zero-copy Vulkan/D3D11 path |
| Intel UHD / Iris Xe | Verified baseline | Works on modern integrated graphics |
| AMD Radeon | Community testing | Some adapters may hit keyed-mutex or memory-allocation edge cases; use Vulkan = None if glitches occur |
| Intel Arc | Community testing | Use current drivers; report artifacts with adapter name and logs |
| Remote desktop / WARP / basic display | Limited | Keyed-mutex sharing may not be available; use OpenGL ES fallback |

## Known graphics issues and mitigations

### Black or corrupted app window

1. Update your GPU driver.
2. Set **Vulkan driver → None** to test the ANGLE/GLES path.
3. Switch between high-performance and power-saving GPU to rule out adapter-specific issues.
4. Restart OpenWsa Next and reproduce with one app.

### Device lost / driver reset (TDR)

Windows may reset the GPU after a hang. This surfaces in Android as a Vulkan device loss and can close or freeze the affected app. Check `%TEMP%\OpenWsaClient.log` and Windows Event Viewer for `Display` reset events, then update the driver or switch GPU/Vulkan mode.

### Window content is blank after resizing

Live resize relies on Android Freeform reflow. If an app does not redraw, check whether the app supports freeform/resizable windows; some apps force fixed orientations or sizes.

### `SurfaceView` or video surface blank

Video paths depend on the guest codec and hardware composer integration. Capture logs and include the adapter name, driver version, app name, and reproduction steps in your report.

## Collecting useful diagnostics

When reporting a display problem, include:

- GPU model and driver version (`dxdiag` output is ideal)
- Windows build (`winver`)
- OpenWsa Next version and package variant
- Selected GPU policy and Vulkan setting
- Reproduction steps and whether the problem happens with Vulkan = None
- Relevant logs:
  - `%TEMP%\OpenWsaClient.log`
  - `%TEMP%\OpenWsaDeviceHost.log`
  - `C:\ProgramData\OpenWsaService\OpenWsaService.log`
