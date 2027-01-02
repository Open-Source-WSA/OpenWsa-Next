---
description: "Design and status of Open WSA Next Bluetooth and Wi-Fi bridges: implemented host bridges, Bluetooth modes, Wi-Fi mirroring, and the Stage 1F guest plan."
---

# Bluetooth and Wi-Fi host bridge plan

**Status:** **Host-side `HostBluetoothBridge` (vsock `22510`) and `HostWifiBridge` (vsock `22511`) are implemented and verified on live hardware** (`/W4 /WX`, 0 warnings, 0 errors; host network uplink untouched).

This page is the design and delivery record for bringing Windows Bluetooth and Wi-Fi into Android apps. The host bridges are done; the guest-side HAL and daemon, and the Settings toggles that opt into advanced modes, are planned in Stage 1F. For the user-facing summary, see [Networking and bridges](NETWORKING_AND_BRIDGES.md).

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

> [!NOTE]
> Until Stage 1F lands, Android's Bluetooth stack runs on the AOSP simulated HAL (`/vendor/bin/hw/android.hardware.bluetooth@1.1-service.sim`), and the host bridges can be exercised directly with `WsaClient.exe --test-bridges` and `WsaClient.exe --self-test`.

**In this guide**

1. [Baseline](#1-baseline)
2. [Windows Bluetooth bridge](#2-windows-bluetooth-bridge)
3. [Host Wi-Fi mirroring and bidirectional networking](#3-host-wi-fi-mirroring-and-bidirectional-networking-opt-in)
4. [Delivery order](#4-delivery-order)
5. [What is available in v2.3.0 (and what is not)](#what-is-available-in-v230-and-what-is-not)
6. [HTML and CSS in this guide](#html-and-css-in-this-guide)
7. [Security notes](#security-notes)

---

## 1. Baseline

- **Windows host**
  - Bluetooth APIs: Win32 `BluetoothAPIs.dll` / WinRT `Windows.Devices.Bluetooth` (GATT/BLE, RFCOMM, A2DP/AVRCP/HFP).
  - Network/Wi-Fi APIs: `wlanapi.dll` (`WlanOpenHandle`, `WlanEnumInterfaces`, `WlanQueryInterface`), `iphlpapi.dll` (`NotifyIpInterfaceChange`, `GetAdaptersAddresses`), and `computenetwork.dll` (HCN).
- **Android guest (`6.6.162-openwsa+`)**
  - Wi-Fi: `CONFIG_VIRT_WIFI=y` is compiled in and `/sys/class/ieee80211/phy0` is present.
  - Bluetooth: currently ships the AOSP simulated HAL `/vendor/bin/hw/android.hardware.bluetooth@1.1-service.sim`; `CONFIG_BT` / `CONFIG_BT_VHCI` are not yet enabled in the kernel.

**What "baseline" means for each side:**

| Capability | Host side (Windows) | Guest side (Android) | Overall status in v2.3.0 |
| :--- | :---: | :---: | :--- |
| `HostBluetoothBridge` on vsock `22510` | Implemented, live-verified | — | **Available on host** (`--test-bridges`) |
| `HostWifiBridge` on vsock `22511` | Implemented, live-verified | — | **Available on host** (`--test-bridges`) |
| Android Bluetooth apps using host Bluetooth | — | Simulated HAL only | **Planned** (Stage 1F) |
| Android apps seeing host Wi-Fi state as `virt_wifi` | — | `virt_wifi` `phy0` present; no sync daemon | **Planned** (Stage 1F) |
| Raw HCI / virtio-BT passthrough | — | Not enabled | **Planned / optional** |
| Bidirectional LAN / port forwarding | HCN + WFP today | — | **Opt-in design; LAN switch available** |

---

## 2. Windows Bluetooth bridge

Two complementary modes behind a setting in `OpenWsaSettings` (`BluetoothMode = SharedProxy | RawHci`):

### Mode A — Shared host Bluetooth proxy (default, no driver takeover)

Windows and Android share the same Bluetooth adapter simultaneously, so headphones, speakers, keyboards, and mice stay connected to Windows while Android apps can use Bluetooth.

```text
Android App (BluetoothManager / GATT / RFCOMM / Audio)
  -> OpenWsa Bluetooth HAL (android.hardware.bluetooth@1.1-service.openwsa / AIDL)
       -> HvSocket VSOCK channel: port 22510, length-prefixed HCI/binary bridge
Windows OpenWsaClient / OpenWsaService (HostBluetoothBridge)
  -> WinRT Windows.Devices.Bluetooth.Advertisement (BLE scan/advertise)
  -> WinRT Windows.Devices.Bluetooth.GenericAttributeProfile (GATT client/notify/write)
  -> Win32 BluetoothAPIs.dll / AF_BTH Winsock (classic RFCOMM / SPP / gamepad / serial)
  -> Audio routing integration (WASAPI endpoint, A2DP/HFP device state and metadata)
```

Why Mode A comes first:

- Does not disconnect existing Windows Bluetooth headphones, mice, or keyboards.
- Works with standard Windows laptop/desktop Bluetooth adapters (Intel, Realtek, Qualcomm, MediaTek) with no custom kernel driver or WinUSB swap.
- Covers most Android Bluetooth use cases: BLE smart devices, RFCOMM/SPP accessories, Bluetooth audio metadata, and game controllers.

**Host-side RPC surface in v2.3.0** (`src/Client/HostBluetoothBridge.cpp`, protocol `openwsa-bt-v1`):

| Command | Purpose |
| :--- | :--- |
| `PING` | Liveness and protocol banner: returns `{"ok":true,"proto":"openwsa-bt-v1"}` |
| `GET_STATUS` | Radio/adapter status and readiness |
| `LIST_DEVICES` | Paired / known Bluetooth devices |
| `RFCOMM_CONNECT` | Connect to a paired device over classic RFCOMM |

```json
{"cmd":"PING"}
{"ok":true,"proto":"openwsa-bt-v1"}
```

**The command dispatch in [`src/Client/HostBluetoothBridge.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Client/HostBluetoothBridge.cpp):**

```cpp
if (cmd == "PING") {
    return "{\"ok\":true,\"proto\":\"openwsa-bt-v1\"}\n";
}
if (cmd == "GET_STATUS" || cmd == "LIST_DEVICES") {
    const bool inquiry = ExtractJsonBoolField(jsonLine, "inquiry", false);
    return SerializeSnapshotJson(QuerySnapshot(inquiry));
}
if (cmd == "RFCOMM_CONNECT") {
    const std::string addrStr = ExtractJsonStrField(jsonLine, "address");
    const uint32_t ch = ExtractJsonUintField(jsonLine, "channel", 1u);
```

The host bridge runs inside `WsaClient.exe`, listens on **HvSocket vsock port `22510`**, and is wired into the `VmHostSession` lifecycle, the `--self-test` run, and the `--test-bridges` self-test mode. In v2.3.0, **no guest-side component connects to it yet** — the Android Bluetooth stack still uses the simulated HAL.

> [!IMPORTANT]
> Treat the command list above as the **verified host-side surface**. The JSON-RPC methods are fixed and tested; additional optional parameters or new methods would be added in Stage 1F together with the guest client and documented here.

### Mode B — Exclusive raw HCI / virtio-BT passthrough (optional power-user mode)

For users with a dedicated USB Bluetooth dongle (or who choose to dedicate the radio to Android) and need raw L2CAP/BLE advertising or proprietary HCI packets:

```text
Android Bluetooth stack (Fluoride / Gabeldorsche)
  -> /dev/vhci or Virtio-BT (PCI 1AF4:1068 on VirtioPciTransport)
       -> OpenWsaService (WinUSB / USB-HCI bridge -> dedicated USB BT dongle)
```

This reuses `VirtioPciTransport` (`src/Service/VirtioPciTransport.{h,cpp}`) with `VirtioDeviceId() = 40` (`VIRTIO_ID_BT`, PCI `0x1068`) and kernel options `CONFIG_BT=y`, `CONFIG_BT_VIRTIO=y` (or `CONFIG_BT_VHCI=y`).

**Mode B is planned, not available in v2.3.0.** It depends on:

- Enabling `CONFIG_BT` and `CONFIG_BT_VHCI` / `CONFIG_BT_VIRTIO` in the guest kernel (not in the current fragment).
- A WinUSB / USB-HCI bridge in the service that binds a dedicated dongle.
- An explicit opt-in setting so Windows never loses its own Bluetooth stack without consent.

**Mode comparison:**

| Property | Mode A — Shared proxy (default) | Mode B — Raw HCI (planned) |
| :--- | :--- | :--- |
| Keeps Windows headphones / mouse / keyboard connected | **Yes** | No — radio is dedicated to Android |
| Extra hardware required | None (uses the PC's Bluetooth adapter) | A dedicated USB Bluetooth dongle |
| Custom kernel driver / WinUSB swap | No | Yes, for the dedicated dongle |
| Typical Android use cases | BLE devices, RFCOMM/SPP, device list, status | Raw L2CAP, BLE advertising, proprietary HCI packets |
| Status in v2.3.0 | Host bridge available; guest HAL planned (Stage 1F) | Planned |

---

## 3. Host Wi-Fi mirroring and bidirectional networking (opt-in)

Designed as opt-in toggles in `OpenWsaSettings → System / Advanced Networking`, keeping loopback-only security by default.

### 3.1 Host Wi-Fi mirroring (`MirrorHostWifiToAndroid`)

- **Host side** (`HostWifiMonitor` in `OpenWsaService` / `OpenWsaClient`): uses `wlanapi.dll` (`WlanRegisterNotification` + `WlanQueryInterface(wlan_intf_opcode_current_connection)`) to watch host Wi-Fi state: connection state, SSID, BSSID, RSSI/signal quality (0–100), link speed (Mbps), frequency (2.4/5/6 GHz), security type. Falls back cleanly on Ethernet/USB-NCM.
- **Guest side** (`WsaBridge` + `virt_wifi` `phy0`): receives snapshots over the existing `WsaBridge` HvSocket channel and reflects connection state, SSID, signal bars, and link speed into Android `virt_wifi` (`wlan0`) / `WifiManager`, so apps checking `TRANSPORT_WIFI` (cloud backup, large downloads, LAN cast, smart-home setup) see Wi-Fi.

**Host-side RPC surface in v2.3.0** (`src/Client/HostWifiBridge.cpp`, protocol `openwsa-wifi-v1`, vsock `22511`):

| Command | Purpose |
| :--- | :--- |
| `PING` | Liveness and protocol banner |
| `GET_STATUS` | Overall host network / Wi-Fi status |
| `SCAN` | Request a scan snapshot (active RF scans are cooldown-protected: ≥ 2 s between active scans) |
| `LIST_NETWORKS` | Visible networks with SSID, signal, and capabilities |
| `GET_NETWORK_MODE` | Current network mode |

The host bridge is **strictly read-only**: it calls query APIs and never connects, disconnects, enables, or disables any adapter. It reads SSIDs as UTF-8, RSSI in dBm, and preserves the host uplink. This host side is implemented and verified; the guest-side sync into `virt_wifi` (`phy0` / `wlan0`) is **planned** (Stage 1F).

> [!NOTE]
> Android already sees a `virt_wifi` interface (`phy0` → `wlan0`) because `CONFIG_VIRT_WIFI=y` is compiled in. What is missing in v2.3.0 is the **guest daemon** that asks the host bridge for snapshots and feeds them into `WifiManager`. Until then, apps that check for a Wi-Fi transport may see the interface as disconnected or unavailable.

### 3.2 Bidirectional internal ↔ external networking (opt-in)

1. **Internal → external (Android accesses the Windows host and LAN):**
   - Default NAT (`HcnNetworkManager`): Android reaches the internet and the host gateway.
   - Optional `LocalNetworkAccess` + host loopback reflection: routes LAN subnets and forwards selected host services via the HvSocket bridge (opt-in loopback allowlist). Optional mDNS (`224.0.0.251:5353`) / SSDP (`239.255.255.250:1900`) relay for Cast/DLNA/printers/smart devices.
2. **External → internal (Windows and LAN access Android services):**
   - **Loopback mode (default, safe):** ADB (`127.0.0.1:58526`) and user-configured port rules bind strictly to `127.0.0.1` / `[::1]` and relay over HvSocket.
   - **LAN / mirrored mode (opt-in):** user enables `ExposePortsToLan` (per-port rules) or `MirroredNetworkingMode` (shared IPv4/IPv6 space via an HCN mirrored endpoint + Windows Firewall allowlist rules). All exposed rules remain visible and revocable in `OpenWsaSettings`.

**What exists today vs what is designed:**

| Feature | v2.3.0 | Design intent |
| :--- | :--- | :--- |
| Android → internet via HCN NAT | **Available** | Default |
| Local network access switch (removes WFP isolation) | **Available** (Advanced → Bridging & sharing) | Opt-in; restart VM after toggling |
| mDNS / SSDP relay | **Planned** | Would help Cast, DLNA, printers, smart devices |
| ADB loopback relay (`127.0.0.1:58526`) | **Available** | Default-safe external → internal path |
| Per-port LAN exposure (`ExposePortsToLan`) | **Planned** | Explicit, visible, revocable rules |
| Mirrored networking (`MirroredNetworkingMode`) | **Planned** | Shared IPv4/IPv6 space with firewall allowlist |

---

## 4. Delivery order

1. **Stage 1C:** `HdvDeviceHostApi`, `VirtioPciTransport`, `VirtioFsEngine`, and DAX (`BAR4`) — **done and benchmarked**.
2. **Stage 1E (host bridges — done and live-verified):**
   - `src/Client/HostBluetoothBridge.{h,cpp}`: dynamically loads `bthprops.cpl` + `AF_BTH` RFCOMM, listens on HvSocket `vsock:22510` (`openwsa-bt-v1` JSON-RPC: `PING`, `GET_STATUS`, `LIST_DEVICES`, `RFCOMM_CONNECT`). Verified on live test hardware with paired devices.
   - `src/Client/HostWifiBridge.{h,cpp}`: dynamically loads `wlanapi.dll` + `iphlpapi.dll` (strictly read-only, never disables or modifies any NIC), listens on HvSocket `vsock:22511` (`openwsa-wifi-v1` JSON-RPC: `PING`, `GET_STATUS`, `SCAN`, `LIST_NETWORKS`, `GET_NETWORK_MODE`). Verified with live AP scan, UTF-8 SSIDs, RSSI dBm, and uplink preserved.
   - Wired into `VmHostSession` lifecycle, `OpenWsaClient.exe --self-test`, and `OpenWsaClient.exe --test-bridges`.
3. **Stage 1F (guest-side HAL/daemon and Settings UI — planned):**
   - Build Android guest `openwsa-bt-bridge` / Bluetooth HAL client connecting to `vsock:22510` and `openwsa-wifi-bridge` syncing `vsock:22511` into `virt_wifi` (`phy0` / `wlan0`), plus Settings toggles for opt-in bidirectional LAN/port forwarding.

**Stage map:**

```mermaid
flowchart LR
    S1C["Stage 1C<br/>VirtioPciTransport · VirtioFsEngine · DAX<br/>DONE"] --> S1E["Stage 1E<br/>HostBluetoothBridge 22510 · HostWifiBridge 22511<br/>DONE · live-verified"]
    S1E --> S1F["Stage 1F<br/>Guest BT HAL client · Wi-Fi sync daemon · Settings toggles<br/>PLANNED"]
    S1F --> S1G["Later stages<br/>Raw HCI / virtio-BT · mDNS/SSDP relay · LAN port exposure<br/>PLANNED / research"]
```

> [!TIP]
> Want to help with Stage 1F? The host RPC protocol is already stable and testable with `WsaClient.exe --test-bridges`, so the guest client can be developed independently against a documented JSON-RPC surface. Open an issue to coordinate before starting.

---

## What is available in v2.3.0 (and what is not)

| You want to… | v2.3.0 status | How to check or use it |
| :--- | :--- | :--- |
| Verify the host Bluetooth bridge is alive | **Available** | `WsaClient.exe --test-bridges` |
| Verify the host Wi-Fi bridge is alive | **Available** | `WsaClient.exe --test-bridges` |
| Read host Bluetooth status/device list from a host tool | **Available** | Host RPC `vsock:22510` (`openwsa-bt-v1`) |
| Read host Wi-Fi scan/status from a host tool | **Available** | Host RPC `vsock:22511` (`openwsa-wifi-v1`) |
| Use Bluetooth from an Android app | **Not yet** — simulated HAL only | Tracked as Stage 1F |
| See host Wi-Fi networks in Android | **Not yet** — `virt_wifi` present but unsynced | Tracked as Stage 1F |
| Dedicate a USB Bluetooth dongle to Android (raw HCI) | **Not yet** — planned Mode B | Design in [§ Mode B](#mode-b--exclusive-raw-hci--virtio-bt-passthrough-optional-power-user-mode) |
| Let Android reach LAN smart devices | **Available via the LAN switch** | **OpenWsa Settings → Advanced → Bridging & sharing → Local network access** |

---

## HTML and CSS in this guide

Here is the mode comparison as pure HTML that GitHub renders without any stylesheet:

<table>
  <tr>
    <th align="left" width="24%">Aspect</th>
    <th align="left">Mode A — shared proxy</th>
    <th align="left">Mode B — raw HCI (planned)</th>
  </tr>
  <tr>
    <td><strong>Windows devices stay connected</strong></td>
    <td>Yes</td>
    <td>No — the radio is dedicated to Android</td>
  </tr>
  <tr>
    <td><strong>Hardware</strong></td>
    <td>Built-in or USB Bluetooth adapter, shared</td>
    <td>A dedicated USB Bluetooth dongle</td>
  </tr>
  <tr>
    <td><strong>v2.3.0</strong></td>
    <td>Host bridge available on vsock <code>22510</code></td>
    <td>Not available; kernel options not enabled</td>
  </tr>
</table>

**The HTML source of that card:**

```html
<table>
  <tr>
    <th align="left" width="24%">Aspect</th>
    <th align="left">Mode A — shared proxy</th>
    <th align="left">Mode B — raw HCI (planned)</th>
  </tr>
  <tr>
    <td><strong>Windows devices stay connected</strong></td>
    <td>Yes</td>
    <td>No — the radio is dedicated to Android</td>
  </tr>
  <tr>
    <td><strong>Hardware</strong></td>
    <td>Built-in or USB Bluetooth adapter, shared</td>
    <td>A dedicated USB Bluetooth dongle</td>
  </tr>
  <tr>
    <td><strong>v2.3.0</strong></td>
    <td>Host bridge available on vsock <code>22510</code></td>
    <td>Not available; kernel options not enabled</td>
  </tr>
</table>
```

**Optional CSS for a stage roadmap in your own renderer** (fenced `css`; GitHub strips `<style>` and inline styles, and the docs website uses only its Jekyll theme):

```css
.ow-stage-track {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 14px;
  margin: 22px 0;
}

.ow-stage {
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--grad-card-soft);
}

.ow-stage strong {
  display: block;
  margin-bottom: 6px;
  color: var(--text-strong);
  font-size: 0.9rem;
}

.ow-stage span {
  color: var(--muted);
  font-size: 0.82rem;
  line-height: 1.55;
}

.ow-stage--done {
  border-color: var(--good-border);
  background: var(--good-bg);
}

.ow-stage--planned {
  border-color: var(--info-border);
  background: var(--callout-bg);
}
```

> [!NOTE]
> **GitHub renders:** the HTML table, headings, bold lead-ins, and inline code. **GitHub strips:** the `.ow-stage` classes and colors. For the live stage diagram on GitHub, the Mermaid flowchart above is rendered natively.

---

## Security notes

- The host bridges listen on **HvSocket vsock** only; nothing on the LAN can reach `22510` or `22511`.
- The Wi-Fi bridge is **read-only** and never changes host network configuration.
- The Bluetooth bridge shares the Windows adapter; **Stage 1F must keep a user-visible opt-in** before Android can initiate connections to paired devices.
- Raw HCI mode (Mode B) would remove the adapter from Windows; it is planned as an explicit opt-in with clear warnings.
- Report security issues privately per [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md).

---

## Related guides

- [Networking and bridges](NETWORKING_AND_BRIDGES.md) — ports, isolation, shared folder, and test commands
- [Architecture](ARCHITECTURE.md) — where the bridges sit in the host/guest channel map
- [Building from source](BUILDING.md) — building host and guest components
- [Glossary](GLOSSARY.md) — HvSocket, vsock, HCN, VirtioFS
- [Documentation components](DOCS_COMPONENTS.md) — the HTML and CSS kit used on this page
- [PTPDA](PTPDA.md) — the documentation architecture every project Markdown file follows
