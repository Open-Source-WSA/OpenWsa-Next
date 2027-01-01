# Networking and bridges

**OpenWsa Next connects Android to Windows through virtual networking, HvSocket channels, VirtioFS, and two host-device bridges — with privacy and loopback-only defaults.** This guide covers the default security posture, LAN access, the shared folder, every port OpenWsa Next uses, and the Bluetooth and Wi-Fi bridges.

> [!TIP]
> **Just want the LAN switch?** Open **OpenWsa Settings → Advanced → Bridging & sharing → Local network access**. It is off by default; turn it on only while an app needs it.

---

## Network isolation by default

The service enables **Windows Filtering Platform (WFP) isolation** by default:

- Android apps **can reach the public internet**.
- **Unsolicited traffic between Android and the Windows host**, and traffic to private LAN ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), is **blocked**.
- Required internal paths stay reachable: **DNS** (`:53`), **ADB**, and the OpenWsa SystemUI host bridge (`:58532`).

To allow LAN access, enable **OpenWsa Settings → Advanced → Bridging & sharing → Local network access**. Turn it off again when you no longer need casting, local servers, or smart-device discovery.

> [!WARNING]
> While **Local network access** is on, Android apps can reach devices on your LAN (routers, NAS shares, printers, smart-home hubs, other PCs). Keep it off for apps you do not trust, and switch it off when you finish the task that needed it.

## Host ports used by OpenWsa Next

| Port | Protocol | Purpose |
| :--- | :--- | :--- |
| `58526` | TCP (loopback) | ADB connection to Android (`adb connect 127.0.0.1:58526`) |
| `5554` | TCP | Fastboot / `fastbootd` (`fastboot -s tcp:127.0.0.1:5554 …`) |
| `58532` | TCP (internal) | SystemUI host bridge on the host side |
| `22510` | vsock | Host Bluetooth bridge (`openwsa-bt-v1` JSON-RPC) |
| `22511` | vsock | Host Wi-Fi bridge (`openwsa-wifi-v1` JSON-RPC) |

Ports are bound to **loopback or internal virtual channels** by default. Do not expose them to untrusted networks.

## Shared folder (VirtioFS)

| Side | Path |
| :--- | :--- |
| **Windows** | Your Windows user folder |
| **Android** | `/sdcard/Windows` |

The mount is provided by `openwsa_mount_shared` in the guest and the **VirtioFS engine** (`VirtioFsEngine`) in the service. Files are shared directly through the host filesystem integration — nothing is duplicated into a disk image, and changes on either side appear immediately on the other.

If the shared folder is missing:

1. Restart OpenWsa Next.
2. Confirm the VM has finished booting.
3. Check `C:\ProgramData\OpenWsaService\OpenWsaService.log` for VirtioFS mount errors and include the log in a report.

> [!NOTE]
> v2.3.0 fixed a `openwsa_mount_shared` quoting bug that broke `/sdcard/Windows` when the SELinux MLS context contained a comma. If the folder is missing on an older build, update to the current v2.3.0 archive.

## Bluetooth bridge

The host bridge (`src/Client/HostBluetoothBridge.cpp`) uses Windows Bluetooth APIs and exposes a JSON-RPC service over HvSocket on **vsock port `22510`**:

- Supported RPC commands: `PING`, `GET_STATUS`, `LIST_DEVICES`, `RFCOMM_CONNECT`.
- The shared-proxy design lets Windows and Android use the same adapter without disconnecting Windows headphones, keyboards, or mice.
- The host bridge is implemented and verified on live hardware (`OpenWsaClient.exe --test-bridges`).
- **Guest-side** Bluetooth HAL integration is staged separately — see the [Bluetooth and Wi-Fi bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) for the staged design and the current AOSP simulated-HAL baseline.

## Wi-Fi bridge

The host Wi-Fi monitor (`src/Client/HostWifiBridge.cpp`) uses read-only Windows wireless and network APIs and exposes a JSON-RPC service over HvSocket on **vsock port `22511`**:

- Supported commands: `PING`, `GET_STATUS`, `SCAN`, `LIST_NETWORKS`, `GET_NETWORK_MODE`.
- The bridge **never disables or modifies host network adapters** — it only reads.
- It reports connection state, SSID, signal, link speed, and related metadata so the guest side can present Wi-Fi state to apps.

Both bridges, their verified behavior, and the planned guest integration are documented in the [Bluetooth and Wi-Fi bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md).

## Verification tools

The client binary provides self-test entry points useful when debugging networking and bridges:

```powershell
WsaClient.exe --self-test
WsaClient.exe --test-bridges
```

Use these together with the logs below when reporting bridge issues:

- `%TEMP%\OpenWsaClient.log`
- `%TEMP%\OpenWsaDeviceHost.log`
- `C:\ProgramData\OpenWsaService\OpenWsaService.log`

## Security recommendations

- Keep **Local network access** disabled unless needed.
- Avoid running untrusted Android apps while **Local network access** is enabled.
- Do not forward ADB (`58526`), fastboot (`5554`), or internal bridge ports to external interfaces. ADB and fastboot are loopback-bound by design; keep them that way.
- Review firewall rules before changing WFP or HCN settings manually.
- Report suspected firewall bypasses privately through [SECURITY.md](../SECURITY.md).

## Related guides

- [Bluetooth and Wi-Fi bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) — host/guest bridge architecture and stages
- [Architecture § Security model](ARCHITECTURE.md#security-model) — how isolation fits into the host stack
- [FAQ § Networking and bridges](FAQ.md#networking-and-bridges) — common fixes
- [Glossary](GLOSSARY.md) — HCN, HvSocket, WFP, VirtioFS, vsock
