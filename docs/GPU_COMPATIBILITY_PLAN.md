# GPU compatibility plan

**The goal: OpenWsa Next's zero-copy graphics path should work well on every modern Windows GPU, not just the validated baseline.** This page records what has already been fixed, what is still open for each vendor, and the exact checks a graphics change must pass before it ships.

> [!NOTE]
> **Reference baseline:** `v1.9.8-vulkan-keyedmutex-scoped-lock-fix` (commit `9cfb553`)
> **Recorded:** 2026-11-23
> **Verified hardware:** NVIDIA GeForce GTX 1650 and compatible Intel integrated graphics; AMD Radeon and Intel Arc remain areas of active testing.

This is a tracking document: version numbers below are the historical releases in which each fix landed, not the current product version. For the current user-facing guide, see [GPU and display](GPU_AND_DISPLAY.md).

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

## Open compatibility areas

### 1. Intel integrated / Arc GPUs

- **Status:** partially verified; Intel Iris Xe and Arc need more coverage.
- **Known symptoms:**
  1. `GetD3D11AdapterLUID` in `VkCommonOperations.cpp` may select a different adapter than ANGLE D3D11 or `DisplayHost` D3D11 on multi-GPU Intel systems, causing `OpenSharedResource` failures.
  2. Intel Vulkan drivers may reject `VK_EXTERNAL_MEMORY_HANDLE_TYPE_D3D11_TEXTURE_KMT_BIT` with `VK_KHR_win32_keyed_mutex` for several resolutions (`1507x360`, `1004x360`, `883x576`, `1420x570`, `640x300`), or report `mImageMemoryRequirements.size > importedColorBufferMemoryInfo.size`.
  3. Repeated resize stress tests surface `kmMiss` and `EGL_emulation` fallbacks when D3D11 sharing fails.

### 2. AMD Radeon GPUs

- **Status:** open.
- **Known symptoms:**
  1. In `VkAndroidNativeBuffer.cpp`, AMD drivers may reject `dedicatedAllocation` requests with `VK_ERROR_OUT_OF_DEVICE_MEMORY`; query `vkGetImageMemoryRequirements2` and `VkMemoryDedicatedRequirements` before requesting dedicated allocation.
  2. AMD drivers may not consistently support `VkWin32KeyedMutexAcquireReleaseInfoKHR`, leading to `kmMiss` or `VK_ERROR_DEVICE_LOST`.
  3. Chrome video playback (`SurfaceView` / AHB paths) may show blank frames or stalls on AMD drivers.

### 3. Remote Desktop, WARP, and basic display adapters

- **Status:** open.
- **Problem:** RDP sessions, WARP, or basic display adapters typically do not support Vulkan keyed-mutex or cross-adapter external memory.
- **Plan:** detect adapter capability up front and prefer the ANGLE/GLES staging path; expose an explicit compatibility mode in OpenWsa Settings rather than hard-failing.

### 4. Diagnostics and recovery from driver resets

- Map `DXGI_ERROR_DEVICE_REMOVED` and `DXGI_ERROR_DEVICE_RESET` (TDR) to structured `VK_ERROR_DEVICE_LOST` handling so `DisplayHost` logs the affected app and adapter, and allow the subsystem to recover without losing user data.
- Log GPU adapter name, vendor ID, device ID, and LUID consistently across ANGLE Direct3D 11, `DisplayHost` Direct3D 11, and Vulkan paths.

## Validation checklist

After changes to the GPU or display stack:

1. `WsaClient.exe --self-test` must return `0`.
2. Run a four-window resize stress test (for example `1362x360` → `883x576` → `1507x360`, rapid drag, 150+ resizes, five iterations):
   - `EVENTLOG_CRASHES = 0` for `WsaClient.exe`
   - `CHROME_ANR = 0`, `SURFACESYNC_TIMEOUT = 0`, `GPU_FATAL = 0`
   - `BLACK_SURFACEVIEW_DUMPS = 0` for normal and video content
   - Direct3D 11 presentation completes without device removal
   - `DisplayHost` `kmMiss` is `0` (or below 1%), and `EGL_emulation` fallback does not occur at 60 FPS (< 16 ms frame time)

## Reporting a GPU issue

Include the adapter name, vendor, driver version (`dxdiag`), Windows build, selected GPU mode, whether **Vulkan driver = None** changes the result, reproduction steps, and logs (`%TEMP%\OpenWsaClient.log`, `%TEMP%\OpenWsaDeviceHost.log`, `C:\ProgramData\OpenWsaService\OpenWsaService.log`). Open an issue at [github.com/Open-Source-WSA/OpenWsa-Next/issues](https://github.com/Open-Source-WSA/OpenWsa-Next/issues).

## Related guides

- [GPU and display](GPU_AND_DISPLAY.md) — user-facing rendering pipeline and troubleshooting
- [Architecture](ARCHITECTURE.md) — where the host graphics components live
- [Glossary](GLOSSARY.md) — keyed mutex, KMT handle, gfxstream, WDDM
