# Networking and bridges

OpenWsa Next connects Android to Windows through virtual networking, HvSocket channels, and virtiofs. This guide covers the default security posture, LAN access, shared folders, and host device bridges.

## Network isolation by default

The service enables **Windows Filtering Platform (WFP) isolation** by default:

- Android apps can reach the public internet.
- Unsolicited traffic between Android and the Windows host, or private LAN ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), is blocked.
- Required internal paths stay reachable, including DNS, ADB, and the OpenWsa UI host bridge.

To allow LAN access, enable **OpenWsa Settings → Advanced → Bridging & sharing → Local network access**. Turn it off again when you no longer need casting, local servers, or smart-device discovery.

## Host ports used by OpenWsa Next

| Port | Protocol | Purpose |
| :--- | :--- | :--- |
| `58526` | TCP (loopback) | ADB connection to Android |
| `5554` | TCP | Fastboot / `fastbootd` (`fastboot -s tcp:127.0.0.1:5554`) |
| `58532` | TCP (internal) | SystemUI host bridge on the host side |
| `22510` | vsock | Host Bluetooth bridge (`openwsa-bt-v1` JSON RPC) |
| `22511` | vsock | Host Wi-Fi bridge (`openwsa-wifi-v1` JSON RPC) |

Ports are bound to loopback or internal virtual channels by default. Do not expose them to untrusted networks.

## Shared folder (VirtioFS)

- Windows side: your Windows user folder.
- Android side: `/sdcard/Windows`.

The mount is provided by `openwsa_mount_shared` in the guest and the VirtioFS engine in the service. Files are shared directly through the host filesystem integration without duplicating a disk image. If the shared folder is missing:

1. Restart OpenWsa Next.
2. Confirm the VM has finished booting.
3. Check `OpenWsaService.log` for VirtioFS mount errors.

## Bluetooth bridge

The host bridge (`src/Client/HostBluetoothBridge.cpp`) uses Windows Bluetooth APIs and exposes a JSON-RPC service on vsock port `22510`:

- Supported RPC commands include `PING`, `GET_STATUS`, `LIST_DEVICES`, and `RFCOMM_CONNECT`.
- The mode is designed to share the host Bluetooth adapter without disconnecting Windows headphones, keyboards, or mice.
- Guest-side Bluetooth HAL integration is staged separately; see the project issues/roadmap for the current state.

## Wi-Fi bridge

The host Wi-Fi monitor (`src/Client/HostWifiBridge.cpp`) uses read-only Windows wireless and network APIs and exposes a JSON-RPC service on vsock port `22511`:

- Supported commands include `PING`, `GET_STATUS`, `SCAN`, `LIST_NETWORKS`, and `GET_NETWORK_MODE`.
- The bridge never disables or modifies host network adapters.
- It reports connection state, SSID, signal, link speed, and related metadata to support guest-side Wi-Fi presentation.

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
- Avoid running untrusted Android apps with LAN access enabled.
- Do not forward ADB (`58526`), fastboot (`5554`), or internal bridge ports to external interfaces.
- Review firewall rules before changing WFP or HCN settings manually.
