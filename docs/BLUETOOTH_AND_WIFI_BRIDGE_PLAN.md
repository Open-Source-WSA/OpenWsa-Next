# Bluetooth and Wi-Fi host bridge plan

**Status:** **Host-side `HostBluetoothBridge` (vsock `22510`) and `HostWifiBridge` (vsock `22511`) are implemented and verified on live hardware** (`/W4 /WX`, 0 warnings, 0 errors; host network uplink untouched).

This page is the design and delivery record for bringing Windows Bluetooth and Wi-Fi into Android apps. The host bridges are done; the guest-side HAL and daemon, and the Settings toggles that opt into advanced modes, are planned in Stage 1F. For the user-facing summary, see [Networking and bridges](NETWORKING_AND_BRIDGES.md).

> [!NOTE]
> Until Stage 1F lands, Android's Bluetooth stack runs on the AOSP simulated HAL (`/vendor/bin/hw/android.hardware.bluetooth@1.1-service.sim`), and the host bridges can be exercised directly with `WsaClient.exe --test-bridges` and `WsaClient.exe --self-test`.

---

## 1. Baseline

- **Windows host**
  - Bluetooth APIs: Win32 `BluetoothAPIs.dll` / WinRT `Windows.Devices.Bluetooth` (GATT/BLE, RFCOMM, A2DP/AVRCP/HFP).
  - Network/Wi-Fi APIs: `wlanapi.dll` (`WlanOpenHandle`, `WlanEnumInterfaces`, `WlanQueryInterface`), `iphlpapi.dll` (`NotifyIpInterfaceChange`, `GetAdaptersAddresses`), and `computenetwork.dll` (HCN).
- **Android guest (`6.6.162-openwsa+`)**
  - Wi-Fi: `CONFIG_VIRT_WIFI=y` is compiled in and `/sys/class/ieee80211/phy0` is present.
  - Bluetooth: currently ships the AOSP simulated HAL `/vendor/bin/hw/android.hardware.bluetooth@1.1-service.sim`; `CONFIG_BT` / `CONFIG_BT_VHCI` are not yet enabled in the kernel.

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

### Mode B — Exclusive raw HCI / virtio-BT passthrough (optional power-user mode)

For users with a dedicated USB Bluetooth dongle (or who choose to dedicate the radio to Android) and need raw L2CAP/BLE advertising or proprietary HCI packets:

```text
Android Bluetooth stack (Fluoride / Gabeldorsche)
  -> /dev/vhci or Virtio-BT (PCI 1AF4:1068 on VirtioPciTransport)
       -> OpenWsaService (WinUSB / USB-HCI bridge -> dedicated USB BT dongle)
```

This reuses `VirtioPciTransport` (`src/Service/VirtioPciTransport.{h,cpp}`) with `VirtioDeviceId() = 40` (`VIRTIO_ID_BT`, PCI `0x1068`) and kernel options `CONFIG_BT=y`, `CONFIG_BT_VIRTIO=y` (or `CONFIG_BT_VHCI=y`).

## 3. Host Wi-Fi mirroring and bidirectional networking (opt-in)

Designed as opt-in toggles in `OpenWsaSettings → System / Advanced Networking`, keeping loopback-only security by default.

### 3.1 Host Wi-Fi mirroring (`MirrorHostWifiToAndroid`)

- **Host side** (`HostWifiMonitor` in `OpenWsaService` / `OpenWsaClient`): uses `wlanapi.dll` (`WlanRegisterNotification` + `WlanQueryInterface(wlan_intf_opcode_current_connection)`) to watch host Wi-Fi state: connection state, SSID, BSSID, RSSI/signal quality (0–100), link speed (Mbps), frequency (2.4/5/6 GHz), security type. Falls back cleanly on Ethernet/USB-NCM.
- **Guest side** (`WsaBridge` + `virt_wifi` `phy0`): receives snapshots over the existing `WsaBridge` HvSocket channel and reflects connection state, SSID, signal bars, and link speed into Android `virt_wifi` (`wlan0`) / `WifiManager`, so apps checking `TRANSPORT_WIFI` (cloud backup, large downloads, LAN cast, smart-home setup) see Wi-Fi.

### 3.2 Bidirectional internal ↔ external networking (opt-in)

1. **Internal → external (Android accesses the Windows host and LAN):**
   - Default NAT (`HcnNetworkManager`): Android reaches the internet and the host gateway.
   - Optional `LocalNetworkAccess` + host loopback reflection: routes LAN subnets and forwards selected host services via the HvSocket bridge (opt-in loopback allowlist). Optional mDNS (`224.0.0.251:5353`) / SSDP (`239.255.255.250:1900`) relay for Cast/DLNA/printers/smart devices.
2. **External → internal (Windows and LAN access Android services):**
   - **Loopback mode (default, safe):** ADB (`127.0.0.1:58526`) and user-configured port rules bind strictly to `127.0.0.1` / `[::1]` and relay over HvSocket.
   - **LAN / mirrored mode (opt-in):** user enables `ExposePortsToLan` (per-port rules) or `MirroredNetworkingMode` (shared IPv4/IPv6 space via an HCN mirrored endpoint + Windows Firewall allowlist rules). All exposed rules remain visible and revocable in `OpenWsaSettings`.

## 4. Delivery order

1. **Stage 1C:** `HdvDeviceHostApi`, `VirtioPciTransport`, `VirtioFsEngine`, and DAX (`BAR4`) — **done and benchmarked**.
2. **Stage 1E (host bridges — done and live-verified):**
   - `src/Client/HostBluetoothBridge.{h,cpp}`: dynamically loads `bthprops.cpl` + `AF_BTH` RFCOMM, listens on HvSocket `vsock:22510` (`openwsa-bt-v1` JSON-RPC: `PING`, `GET_STATUS`, `LIST_DEVICES`, `RFCOMM_CONNECT`). Verified on live test hardware with paired devices.
   - `src/Client/HostWifiBridge.{h,cpp}`: dynamically loads `wlanapi.dll` + `iphlpapi.dll` (strictly read-only, never disables or modifies any NIC), listens on HvSocket `vsock:22511` (`openwsa-wifi-v1` JSON-RPC: `PING`, `GET_STATUS`, `SCAN`, `LIST_NETWORKS`, `GET_NETWORK_MODE`). Verified with live AP scan, UTF-8 SSIDs, RSSI dBm, and uplink preserved.
   - Wired into `VmHostSession` lifecycle, `OpenWsaClient.exe --self-test`, and `OpenWsaClient.exe --test-bridges`.
3. **Stage 1F (guest-side HAL/daemon and Settings UI — planned):**
   - Build Android guest `openwsa-bt-bridge` / Bluetooth HAL client connecting to `vsock:22510` and `openwsa-wifi-bridge` syncing `vsock:22511` into `virt_wifi` (`phy0` / `wlan0`), plus Settings toggles for opt-in bidirectional LAN/port forwarding.

## Related guides

- [Networking and bridges](NETWORKING_AND_BRIDGES.md) — ports, isolation, shared folder, and test commands
- [Architecture](ARCHITECTURE.md) — where the bridges sit in the host/guest channel map
- [Building from source](BUILDING.md) — building host and guest components
- [Glossary](GLOSSARY.md) — HvSocket, vsock, HCN, VirtioFS
