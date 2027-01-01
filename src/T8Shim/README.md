# T8 Shim experiments (do not deploy)

<p align="center">
  <img src="../../docs/assets/logo-animated.svg" width="112" height="112" alt="Animated Open WSA Next logo" />
</p>

**Status: rolled back, negative evidence only.** This directory preserves two failed T8 experiments that tried to intercept Windows host DLL traffic with proxy DLLs. Neither shim is part of the v2.3.0 product, neither should be deployed, and neither should be repeated.

> [!WARNING]
> Do not copy `WsaProxyShim.cpp`, `WSACodecsShim.cpp`, or their `.def` files into a release folder. Both approaches broke host processes or MSIX registration and were reverted. The production loopback relay lives in `src/Client/HvSocketProxy.cpp` and `src/Client/RcmServer.cpp`.

## In this guide

- [What the experiments tried](#what-the-experiments-tried)
- [Architecture of the failed shim](#architecture-of-the-failed-shim)
- [Experiment breakdown](#experiment-breakdown)
- [Why each attempt failed](#why-each-attempt-failed)
- [Safe state and production path](#safe-state-and-production-path)
- [Related documentation](#related-documentation)

---

## What the experiments tried

Both shims replaced a Windows host DLL in the installed package with a proxy DLL that forwarded a small set of exports to a renamed original (`*_real.dll`) and patched the Winsock `bind` import address table (IAT) so ADB port `58526` would bind to loopback only.

The files in this directory are:

| File | Purpose |
| :--- | :--- |
| `WsaProxyShim.cpp`, `WsaProxyShim.def` | Proxy for `WsaProxy.dll`, forwarding `DllGetClassObject` and `DllCanUnloadNow` |
| `WSACodecsShim.cpp`, `WSACodecsShim.def` | Proxy for `WSACodecs.dll`, forwarding two codec exports and patching `bind` |
| `README.md` | This record of what failed and why |

---

## Architecture of the failed shim

```mermaid
flowchart LR
    HOST["Host process<br/>WsaClient.exe / WsaService.exe"]
    PROXY["Injected proxy DLL<br/>WsaProxyShim or WSACodecsShim"]
    REAL["Renamed original<br/>*_real.dll"]
    BIND["ws2_32!bind IAT hook<br/>rewrite ADB 58526 to loopback"]
    FAIL1["Crash: 0xc0000409 / 0xc0000005"]
    FAIL2["MSIX registration failure<br/>0x80073CF6 / 0x80070020"]

    HOST --> PROXY
    PROXY --> REAL
    PROXY --> BIND
    PROXY --> FAIL1
    PROXY --> FAIL2
```

*The shims were loaded in-process and intercepted both COM/codec exports and socket binds. Both paths terminated in process crashes or package-registration failure and were rolled back.*

---

## Experiment breakdown

| Status | Experiment | Goal | Observed result | Final state |
| :--- | :--- | :--- | :--- | :--- |
| **Not supported — reverted** | `WsaProxyShim.cpp` | Proxy `WsaProxy.dll`; forward `DllGetClassObject` / `DllCanUnloadNow`; patch `Windows.Networking!bind` IAT from the DllMain thread | `WsaClient.exe` crashed with `0xc0000409`; `WsaService.exe` crashed in `combase.dll` with `0xc0000005` | Rolled back; original `WsaProxy.dll` restored |
| **Not supported — reverted** | `WSACodecsShim.cpp` | Proxy `WSACodecs.dll`; forward the two codec exports; patch `bind` IAT | `Add-AppxPackage` failed with `0x80073CF6` / `0x80070020` | Rolled back; original `WSACodecs.dll` restored |

---

## Why each attempt failed

### `WsaProxyShim.cpp`

- **Root cause:** `WsaProxy.dll` is a MIDL proxy/stub DLL. Its `DllGetClassObject` depends on NDR module identity and the registration context of the original file. Simple export forwarding to `WsaProxy_real.dll` is not compatible with that contract.
- **Symptom:** `WsaClient.exe` failed with `0xc0000409`; `WsaService.exe` failed inside `combase.dll` with `0xc0000005`.
- **Recovery:** The original `WsaProxy.dll` was restored and the shim was removed.

### `WSACodecsShim.cpp`

- **Root cause:** `WsaService` had not fully stopped (`STOP_PENDING`), so the loaded proxy DLL remained locked by the process. The MSIX package could not finish registration while the locked DLL was still present.
- **Recovery performed:** Moved the locked `WSACodecs.dll.proxy` out of the package directory, restored `WSACodecs.dll.bak_orig`, deleted `WSACodecs_real.dll`, and re-registered the package.
- **Result after recovery:** Original `WSACodecs.dll` restored and working.

---

## Safe state and production path

- **Current state:** Both original DLLs are restored; no shim is active or packaged.
- **Production path:** The host relay uses the in-process loopback/HvSocket design implemented in `src/Client/HvSocketProxy.cpp` and `src/Client/RcmServer.cpp` instead of replacing signed package DLLs.
- **Rule for future work:** Do not replace or proxy `WsaProxy.dll` or `WSACodecs.dll` inside the installed MSIX package. If loopback behavior must change, change the host relay code and test with a clean package.

---

## Related documentation

- [Architecture](../../docs/ARCHITECTURE.md) — the host processes, IPC channels, and port ownership
- [Networking and bridges](../../docs/NETWORKING_AND_BRIDGES.md) — WFP isolation, loopback ports, and shared-folder networking
- [Building from source](../../docs/BUILDING.md) — how host binaries and package layouts are built
- [Source inventory](../../SOURCE_INVENTORY.md) — where `src/T8Shim` sits in the repository
- [PTPDA](../../docs/PTPDA.md) — the documentation architecture every project Markdown file follows
