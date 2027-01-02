---
description: "Open WSA Next networking: WFP isolation by default, opt-in LAN access, VirtioFS shared folder, host ports, and Bluetooth and Wi-Fi bridges."
---

# Networking and bridges

**Open WSA Next connects Android to Windows through virtual networking, HvSocket channels, VirtioFS, and two host-device bridges — with privacy and loopback-only defaults.** This guide covers the default security posture, LAN access, the shared folder, every port Open WSA Next uses, and the Bluetooth and Wi-Fi bridges.

<p align="center">
  <img src="assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

> [!TIP]
> **Just want the LAN switch?** Open **OpenWsa Settings → Advanced → Bridging & sharing → Local network access**. It is off by default; turn it on only while an app needs it, and turn it off again afterwards.

**In this guide**

1. [Network isolation by default](#network-isolation-by-default)
2. [How the network is built](#how-the-network-is-built)
3. [The WFP isolation filters](#the-wfp-isolation-filters)
4. [Host ports used by Open WSA Next](#host-ports-used-by-open-wsa-next)
5. [Shared folder (VirtioFS)](#shared-folder-virtiofs)
6. [Bluetooth bridge](#bluetooth-bridge)
7. [Wi-Fi bridge](#wi-fi-bridge)
8. [Local network access in practice](#local-network-access-in-practice)
9. [Verification tools](#verification-tools)
10. [Security recommendations](#security-recommendations)
11. [HTML and CSS in this guide](#html-and-css-in-this-guide)
12. [Troubleshooting](#troubleshooting)

---

## Network isolation by default

The service enables **Windows Filtering Platform (WFP) isolation** by default:

- Android apps **can reach the public internet**.
- **Unsolicited traffic between Android and the Windows host**, and traffic to private LAN ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `100.64.0.0/10`), is **blocked**.
- Required internal paths stay reachable: **DNS** (`:53`), **ADB**, and the Open WSA Next SystemUI host bridge (`:58532`).

To allow LAN access, enable **OpenWsa Settings → Advanced → Bridging & sharing → Local network access**. Turn it off again when you no longer need casting, local servers, or smart-device discovery.

> [!WARNING]
> While **Local network access** is on, Android apps can reach devices on your LAN (routers, NAS shares, printers, smart-home hubs, other PCs). Keep it off for apps you do not trust, and switch it off when you finish the task that needed it.

**What is allowed with isolation ON (the default):**

| Destination | Allowed? | Path |
| :--- | :---: | :--- |
| Public internet (any IPv4 destination outside private ranges) | **Yes** | HCN NAT adapter → host network |
| DNS | **Yes** | Guest → host gateway `:53` UDP/TCP (weight 10 permit) |
| ADB | **Yes** | `127.0.0.1:58526` → HvSocket relay → `adbd` |
| Open WSA Next SystemUI bridge | **Yes** | TCP `58532` host ↔ guest (weight 10 permit) |
| Windows host services (SMB, RDP, HTTP servers on the host, other loopback ports) | **No** | Blocked by `OpenWSA Block Guest to Host` |
| Private LAN ranges (routers, NAS, printers, smart devices, other PCs) | **No** | Blocked pre-NAT and forwarded (`kPrivateRanges`) |
| Host → Android unsolicited connections | **No** | Blocked by `OpenWSA Block Host to Guest` |
| Shared folder `/sdcard/Windows` | **Yes** | VirtioFS — not IP traffic at all |
| Bluetooth and Wi-Fi host bridges | **Yes** | vsock `22510` / `22511` — not IP traffic at all |

The last three rows are the reason isolation does not break daily use: file sharing, Bluetooth, Wi-Fi status, keyboard, display, and audio all travel over channels that are **not** the guest's IP network.

---

## How the network is built

```mermaid
flowchart LR
    subgraph GUEST["Android 15 guest"]
        APP["Android apps"] --> STACK["Guest network stack<br/>wlan0 / virt_wifi phy0"]
        STACK --> DNS["DNS client"]
    end
    subgraph HOST["Windows host"]
        HCN["HCN virtual network<br/>+ NAT gateway + DNS proxy"]
        WFP["WFP filters<br/>isolation ON / OFF"]
        LAN["LAN / internet"]
        BR["HvSocket bridges<br/>vsock 22510 / 22511, TCP 58532"]
        ADB["ADB relay<br/>127.0.0.1:58526"]
        VFS["VirtioFsEngine<br/>9p shares"]
    end
    STACK -->|"virtual NIC"| HCN
    HCN --> WFP
    WFP -->|"public internet"| LAN
    DNS -->|":53 to gateway"| HCN
    APP -.->|"SystemUI bridge"| BR
    APP -.->|"ADB"| ADB
    APP -.->|"files"| VFS
```

**The network stack has three layers:**

1. **HCN virtual network** (`src/Service/HcnNetworkManager.cpp`) creates the virtual adapter, the NAT gateway, and the DNS proxy the guest uses to reach the internet.
2. **WFP filters** (`src/Service/HcnNetworkManager.cpp`, `src/Service/VmConfigBuilder.cpp`) implement the isolation policy on top of that network. They are installed when the VM starts and depend on the **Local network access** setting.
3. **Non-IP channels** — HvSocket (vsock), VirtioFS, and loopback TCP relays — carry everything that is not general internet traffic.

**Why use WFP at all if there is a NAT?** A NAT alone only rewrites addresses; it does not decide who may talk to whom. The guest can still send packets to the host's LAN IP or to other LAN hosts unless a packet filter blocks them. WFP gives the host a kernel-level, per-layer policy that can block traffic **before NAT** and **after forwarding**, which is what the next section is about.

---

## The WFP isolation filters

The isolation is implemented as a short, ordered list of WFP filters in `src/Service/HcnNetworkManager.cpp`, applied whenever **Local network access** is off (`const bool firewallApplied = !allowLocalNetwork;`). Higher weight wins; the permits for DNS and the SystemUI bridge sit at weight 10, the blocks at weight 5.

**Blocks and the pre-NAT reasoning:**

```cpp
// 2. Block all other Android -> Windows Host traffic (TCP, UDP, ICMP to any host IP/port) at weight 5
if (rc == ERROR_SUCCESS) {
    std::vector<FWPM_FILTER_CONDITION0> c(1);
    c[0].fieldKey = FWPM_CONDITION_IP_REMOTE_ADDRESS;
    c[0].matchType = FWP_MATCH_EQUAL;
    c[0].conditionValue.type = FWP_V4_ADDR_MASK;
    c[0].conditionValue.v4AddrMask = &guestMask;
    rc = addFilter(L"OpenWSA Block Guest to Host", FWPM_LAYER_INBOUND_TRANSPORT_V4, FWP_ACTION_BLOCK, 5, c);
}

// 3. Block Windows Host -> Android unsolicited connections (ALE_AUTH_CONNECT_V4)
if (rc == ERROR_SUCCESS) {
    std::vector<FWPM_FILTER_CONDITION0> c(1);
    c[0].fieldKey = FWPM_CONDITION_IP_REMOTE_ADDRESS;
    c[0].matchType = FWP_MATCH_EQUAL;
    c[0].conditionValue.type = FWP_V4_ADDR_MASK;
    c[0].conditionValue.v4AddrMask = &guestMask;
    rc = addFilter(L"OpenWSA Block Host to Guest", FWPM_LAYER_ALE_AUTH_CONNECT_V4, FWP_ACTION_BLOCK, 5, c);
}

// 4. Pre-NAT isolation on FWPM_LAYER_INBOUND_IPPACKET_V4 (runs BEFORE winnat.sys SNATs guestIp!):
//    - Weight 10: PERMIT guestIp -> gatewayIp (so gateway DNS :53 reaches INBOUND_TRANSPORT_V4,
//      where non-DNS gateway ports are blocked by filter #2 above).
//    - Weight 5:  BLOCK  guestIp -> ANY private/LAN range (10/8, 172.16/12, 192.168/16, 169.254/16, 100.64/10),
//      blocking both the Windows host's LAN IP (e.g. 10.x / 192.168.x) and all LAN peers BEFORE NAT!
//    - Public internet destinations pass straight through to winnat.sys untouched.

// 5. Block pre-NAT (INBOUND_IPPACKET_V4) AND forwarded (IPFORWARD_V4) traffic between Android
//    and ALL private LAN subnets (RFC1918 + Link-Local + CGNAT).
struct PrivateRange { uint32_t addr; uint32_t mask; };
static constexpr PrivateRange kPrivateRanges[] = {
    { 0x0A000000u, 0xFF000000u }, // 10.0.0.0/8
    { 0xAC100000u, 0xFFF00000u }, // 172.16.0.0/12
    { 0xC0A80000u, 0xFFFF0000u }, // 192.168.0.0/16
    { 0xA9FE0000u, 0xFFFF0000u }, // 169.254.0.0/16
    { 0x64400000u, 0xFFC00000u }, // 100.64.0.0/10
};
```

*Excerpt from [`src/Service/HcnNetworkManager.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Service/HcnNetworkManager.cpp).*

**And the two permits that keep the internal bridges alive:**

```cpp
// 1. Permit Android -> Host NAT DNS proxy (gatewayIp:53 UDP & TCP) at higher weight (10)
rc = addDnsPermit(IPPROTO_UDP, L"OpenWSA Permit Guest DNS UDP");
if (rc == ERROR_SUCCESS) rc = addDnsPermit(IPPROTO_TCP, L"OpenWSA Permit Guest DNS TCP");

// 1b. Permit OpenWsaSystemUI internal host<->guest bridge (TCP port 58532 only)
rc = addFilter(L"OpenWSA Permit Host to SysUiBridge 58532", FWPM_LAYER_ALE_AUTH_CONNECT_V4, FWP_ACTION_PERMIT, 10, c);
```

**Why filter *before* NAT?** Windows' NAT (`winnat.sys`) rewrites the guest's source address to the host's address before forwarding. A filter that only looked at post-NAT traffic could no longer tell "guest → LAN" from "host → LAN". By also filtering at `INBOUND_IPPACKET_V4` (pre-NAT) and `IPFORWARD_V4` (routed), the isolation holds even for traffic bound to the Windows host's own LAN IP.

### WFP filter names added by `HcnNetworkManager.cpp`

Use this table when reading `OpenWsaService.log` or Windows Firewall diagnostic output:

| Filter name | Layer | Action | Weight |
| :--- | :--- | :---: | :---: |
| `OpenWSA Permit Guest DNS UDP` / `OpenWSA Permit Guest DNS TCP` | `FWPM_LAYER_INBOUND_TRANSPORT_V4` | Permit | 10 |
| `OpenWSA Permit Host to SysUiBridge 58532` | `FWPM_LAYER_ALE_AUTH_CONNECT_V4` | Permit | 10 |
| `OpenWSA Permit SysUiBridge 58532 Reply` | `FWPM_LAYER_INBOUND_TRANSPORT_V4` | Permit | 10 |
| `OpenWSA Permit Guest to Gateway PreNAT` | `FWPM_LAYER_INBOUND_IPPACKET_V4` | Permit | 10 |
| `OpenWSA Block Guest to Host` | `FWPM_LAYER_INBOUND_TRANSPORT_V4` | Block | 5 |
| `OpenWSA Block Host to Guest` | `FWPM_LAYER_ALE_AUTH_CONNECT_V4` | Block | 5 |
| `OpenWSA Block Guest to LAN PreNAT` | `FWPM_LAYER_INBOUND_IPPACKET_V4` | Block | 5 |
| `OpenWSA Block Guest to LAN` | `FWPM_LAYER_IPFORWARD_V4` | Block | 5 |
| `OpenWSA Block LAN to Guest` | `FWPM_LAYER_IPFORWARD_V4` | Block | 5 |

If **Local network access** is enabled, the isolation filters are not applied; restart the VM after toggling the switch so the new policy takes effect.

> [!NOTE]
> The filter names keep the historical `OpenWSA` spelling because they are literal Windows Filtering Platform display names created by the service. The product name in documentation is **Open WSA Next**.

---

## Host ports used by Open WSA Next

| Port | Protocol | Purpose |
| :--- | :--- | :--- |
| `58526` | TCP (loopback) | ADB connection to Android (`adb connect 127.0.0.1:58526`) |
| `5554` | TCP | Fastboot / `fastbootd` (`fastboot -s tcp:127.0.0.1:5554 …`) |
| `58532` | TCP (internal) | SystemUI host bridge on the host side |
| `22510` | vsock | Host Bluetooth bridge (`openwsa-bt-v1` JSON-RPC) |
| `22511` | vsock | Host Wi-Fi bridge (`openwsa-wifi-v1` JSON-RPC) |

Ports are bound to **loopback or internal virtual channels** by default. Do not expose them to untrusted networks.

**Binding details:**

- **`58526` (ADB)** — the MSIX manifest declares an inbound firewall rule for `WsaClient.exe` on TCP `58526` for the **private** profile, and the relay listens on loopback. It is a host-side relay to the guest's `adbd` over HvSocket; it is not a direct guest socket.
- **`5554` (fastbootd)** — served by `OpenWsaRecovery.exe` (`RecoveryNetServer.cpp`) while in bootloader / `fastbootd` mode. The standard `fastboot` client needs `-s tcp:127.0.0.1:5554` on every command.
- **`58532` (SystemUI bridge)** — internal only; permitted through WFP by the two weight-10 rules above. It carries locale, theme, volume, SMTC media metadata, Windows Hello, and privacy-indicator messages.
- **`22510` / `22511` (vsock)** — Hyper-V sockets on the VM bus, not IP sockets. Nothing on your LAN can reach them even if it knows the port numbers.

**Check which of these ports are listening on Windows:**

```powershell
Get-NetTCPConnection -State Listen |
  Where-Object { $_.LocalPort -in 58526, 5554, 58532 } |
  Select-Object LocalAddress, LocalPort, OwningProcess,
    @{ n = "Process"; e = { (Get-Process -Id $_.OwningProcess -ErrorAction SilentlyContinue).ProcessName } }
```

---

## Shared folder (VirtioFS)

| Side | Path |
| :--- | :--- |
| **Windows** | Your Windows user folder |
| **Android** | `/sdcard/Windows` |

The mount is provided by `openwsa_mount_shared` in the guest and the **VirtioFS engine** (`VirtioFsEngine`) in the service. Files are shared directly through the host filesystem integration — nothing is duplicated into a disk image, and changes on either side appear immediately on the other.

**How the share is declared on the host** — `src/Service/VmConfigBuilder.cpp` adds four 9p/VirtioFS shares when the VM starts:

```cpp
AddPlan9Share(activeDeviceGuid_, L"shared_tmp", 0, false, params.sharedTmpPath.c_str());
if (!params.windowsUserPath.empty()) {
    AddPlan9Share(activeDeviceGuid_, L"windows_user", 1, true, params.windowsUserPath.c_str());
}
AddPlan9Share(activeDeviceGuid_, L"shared_anr", 2, true, params.sharedAnrPath.c_str());
AddPlan9Share(activeDeviceGuid_, L"shared_tombstone", 2, true, params.sharedTombstonePath.c_str());
```

| Share tag | Backing path | Purpose |
| :--- | :--- | :--- |
| `shared_tmp` | `SharedTemp` under the package `LocalCache` | Scratch exchange directory |
| `windows_user` | Your Windows user folder | The `/sdcard/Windows` shared folder |
| `shared_anr` | Diagnostics folder | Crash / ANR traces for troubleshooting |
| `shared_tombstone` | Diagnostics folder | Native tombstones for troubleshooting |

**How the guest mounts it** — the complete mount helper is small enough to read; here is the core of `guest/tools/openwsa_mount_shared.c`:

```c
int main(int argc, char** argv) {
    if (argc < 3) {
        klog("<3>openwsa_mount_shared: usage: <virtiofs_tag> <target_dir> [selinux_ref_dir]\n");
        return 1;
    }
    const char* tag = argv[1];
    const char* target = argv[2];
    const char* ref_dir = (argc >= 4) ? argv[3] : NULL;

    mkdir(target, 02770);

    char ctx[256];
    memset(ctx, 0, sizeof(ctx));
    char opts[384];
    memset(opts, 0, sizeof(opts));

    if (ref_dir && ref_dir[0] != '\0') {
        ssize_t n = getxattr(ref_dir, "security.selinux", ctx, sizeof(ctx) - 1);
        if (n > 0) {
            while (n > 0 && (ctx[n - 1] == '\0' || ctx[n - 1] == '\n')) --n;
            ctx[n] = '\0';
            // Quote SELinux context when it contains commas (e.g. :s0:c64,c256,c512,c768),
            // otherwise Linux mount(2) splits on commas and fails with EINVAL (22)!
            if (strchr(ctx, ',') != NULL) {
                snprintf(opts, sizeof(opts), "context=\"%s\"", ctx);
            } else {
                snprintf(opts, sizeof(opts), "context=%s", ctx);
            }
        }
    }
    if (opts[0] == '\0') {
        snprintf(opts, sizeof(opts), "context=u:object_r:media_rw_data_file:s0");
    }

    if (mount(tag, target, "virtiofs", MS_NOSUID | MS_NODEV | MS_NOATIME, opts) != 0) {
        if (errno == EBUSY) {
            klog("<6>openwsa_mount_shared: %s already mounted on %s\n", tag, target);
            return 0;
        }
        int first_err = errno;
        const char* fallback_opts = "context=u:object_r:media_rw_data_file:s0";
        if (strcmp(opts, fallback_opts) != 0 &&
            mount(tag, target, "virtiofs", MS_NOSUID | MS_NODEV | MS_NOATIME, fallback_opts) == 0) {
            klog("<6>openwsa_mount_shared: mounted virtiofs '%s' -> %s (%s, fallback after errno=%d)\n",
                 tag, target, fallback_opts, first_err);
            return 0;
        }
        klog("<4>openwsa_mount_shared: mount(%s -> %s, %s) failed errno=%d\n", tag, target, opts, first_err);
        return 0; // non-fatal when user folder sharing is disabled
    }
    klog("<6>openwsa_mount_shared: mounted virtiofs '%s' -> %s (%s)\n", tag, target, opts);
    return 0;
}
```

*Excerpt from [`guest/tools/openwsa_mount_shared.c`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/guest/tools/openwsa_mount_shared.c).*

**Why the quoting branch matters:** Android's SELinux MLS categories look like `:s0:c64,c256,c512,c768`. The kernel's `mount(2)` option parser splits on commas before the filesystem ever sees the option, so an unquoted `context=u:object_r:…:s0:c64,c256` becomes two bogus options and fails with `EINVAL`. v2.3.0 added the quoting branch and a fallback to the plain `media_rw_data_file` context — see the [changelog](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CHANGELOG.md).

If the shared folder is missing:

1. Restart Open WSA Next.
2. Confirm the VM has finished booting.
3. Check `C:\ProgramData\OpenWsaService\OpenWsaService.log` for VirtioFS mount errors and include the log in a report.

> [!NOTE]
> v2.3.0 fixed a `openwsa_mount_shared` quoting bug that broke `/sdcard/Windows` when the SELinux MLS context contained a comma. If the folder is missing on an older build, update to the current v2.3.0 archive.

**What the mount helper does *not* do:** it does not copy files, and it does not enforce Windows permissions beyond what the host folder already has. Any Android app with storage access that can read `/sdcard/Windows` can read the files in your Windows user profile that are accessible to your user. Treat it as a shared folder, not a sandbox.

---

## Bluetooth bridge

The host bridge (`src/Client/HostBluetoothBridge.cpp`) uses Windows Bluetooth APIs and exposes a JSON-RPC service over HvSocket on **vsock port `22510`**:

- Supported RPC commands: `PING`, `GET_STATUS`, `LIST_DEVICES`, `RFCOMM_CONNECT`.
- The shared-proxy design lets Windows and Android use the same adapter without disconnecting Windows headphones, keyboards, or mice.
- The host bridge is implemented and verified on live hardware (`OpenWsaClient.exe --test-bridges`).
- **Guest-side** Bluetooth HAL integration is staged separately — see the [Bluetooth and Wi-Fi bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) for the staged design and the current AOSP simulated-HAL baseline.

**The protocol's entry point** (from `src/Client/HostBluetoothBridge.cpp`):

```cpp
if (cmd == "PING") {
    return "{\"ok\":true,\"proto\":\"openwsa-bt-v1\"}\n";
}
if (cmd == "GET_STATUS" || cmd == "LIST_DEVICES") {
    // … enumerate adapters / paired devices …
}
if (cmd == "RFCOMM_CONNECT") {
    // … connect to a paired device over RFCOMM …
}
```

**The host self-test uses the same JSON-RPC surface** (`OpenWsaClient.exe --test-bridges`):

```cpp
const std::string ping = bridge.HandleJsonCommand("{\"cmd\":\"PING\"}");
if (ping.find("\"openwsa-bt-v1\"") == std::string::npos) {
    // bridge did not answer with the expected protocol banner
}
const std::string statusJson = bridge.HandleJsonCommand("{\"cmd\":\"GET_STATUS\"}");
```

**Example request and response:**

```json
{"cmd":"PING"}
{"ok":true,"proto":"openwsa-bt-v1"}
```

**Why a shared proxy rather than a raw adapter hand-off?** Handing the Bluetooth radio exclusively to Android would disconnect the Windows headphones, mouse, keyboard, and game controllers that are already paired to the PC. The shared proxy keeps Windows in charge of the radio while exposing scan, status, device list, and RFCOMM connection requests to the guest. The raw-HCI passthrough design for dedicated dongles is **planned** in Stage 1F of the [bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md); it is not available in v2.3.0.

---

## Wi-Fi bridge

The host Wi-Fi monitor (`src/Client/HostWifiBridge.cpp`) uses read-only Windows wireless and network APIs and exposes a JSON-RPC service over HvSocket on **vsock port `22511`**:

- Supported commands: `PING`, `GET_STATUS`, `SCAN`, `LIST_NETWORKS`, `GET_NETWORK_MODE`.
- The bridge **never disables or modifies host network adapters** — it only reads.
- It reports connection state, SSID, signal, link speed, and related metadata so the guest side can present Wi-Fi state to apps.

**Scan throttling in the host bridge** — active scans are rate-limited so Windows Wi-Fi drivers never stall under scan bursts:

```cpp
// Cooldown active RF scans (minimum 2s) so USB/PCIe Wi-Fi drivers across all user hardware
// never stall or drop connections under concurrent scan bursts.
const bool allowActiveScan = triggerActiveScan &&
    (lastActiveScanTickMs_ == 0 || (lockedNow - lastActiveScanTickMs_) >= 2000ull);
if (allowActiveScan) {
    lastActiveScanTickMs_ = lockedNow;
}
```

*Excerpt from [`src/Client/HostWifiBridge.cpp`](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/src/Client/HostWifiBridge.cpp).*

**Safety properties of the Wi-Fi bridge:**

| Property | Guarantee |
| :--- | :--- |
| Read-only APIs | Uses `wlanapi.dll` / `iphlpapi.dll` queries only; never connects, disconnects, enables, or disables an adapter |
| Scan cooldown | Active RF scan requests are accepted at most once every 2 seconds |
| Host uplink untouched | Windows networking continues normally; the Android VM uses its own HCN NAT adapter |
| Guest-side integration | **Planned** (Stage 1F) — the host bridge is available and testable today; the guest `virt_wifi` sync daemon is not yet shipped |

Both bridges, their verified behavior, and the planned guest integration are documented in the [Bluetooth and Wi-Fi bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md).

---

## Local network access in practice

Turning on **Local network access** (in **OpenWsa Settings → Advanced → Bridging & sharing**) re-creates the VM's firewall policy without the isolation blocks, so Android can reach LAN peers and the Windows host. Restart the VM after toggling it so the new WFP filters are installed.

**Use it for:**

- Casting to a TV or Chromecast on the same network.
- Talking to a NAS, printer, router admin page, or local development server.
- Smart-home device discovery (mDNS, SSDP) when an app needs it.
- Local multiplayer games.

**Do not leave it on for:**

- Untrusted apps or apps you only use occasionally for internet content.
- Banking or work-profile apps that have no LAN feature.
- Everyday browsing and messaging.

**Turn it on only for the task:** open the switch, start the app that needs LAN, do the task, stop the app, switch it back off, and restart the VM. Every internal channel (display, input, audio, shared folder, ADB, SystemUI bridge, bridges) keeps working with it off.

---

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

**Check ADB connectivity and the network state from the host:**

```powershell
adb connect 127.0.0.1:58526
adb devices
adb -s 127.0.0.1:58526 shell getprop ro.build.version.release
adb -s 127.0.0.1:58526 shell ip addr show
```

**Check that isolation filters are present in the service log** (filter names come from the table above):

```powershell
Select-String -Path "C:\ProgramData\OpenWsaService\OpenWsaService.log" -Pattern "WFP|OpenWSA (Permit|Block)"
```

**Test internet vs LAN reachability from inside Android** (with ADB enabled):

```powershell
# Should succeed with isolation ON
adb -s 127.0.0.1:58526 shell ping -c 2 8.8.8.8

# Should fail (timeout / unreachable) with isolation ON, succeed with Local network access ON
adb -s 127.0.0.1:58526 shell ping -c 1 192.168.1.1
```

> [!NOTE]
> `ping` from the Android shell may be restricted by SELinux or missing in minimal images; a failed `ping` alone is not proof of network policy. Use a real app (browser, Play Store, or a LAN client) for the final check.

---

## Security recommendations

- Keep **Local network access** disabled unless needed.
- Avoid running untrusted Android apps while **Local network access** is enabled.
- Do not forward ADB (`58526`), fastboot (`5554`), or internal bridge ports to external interfaces. ADB and fastboot are loopback-bound by design; keep them that way.
- Review firewall rules before changing WFP or HCN settings manually.
- Report suspected firewall bypasses privately through [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md).

---

## HTML and CSS in this guide

Here is the port table from above as pure HTML that GitHub renders without any stylesheet — a `<table>` with a header row and `<code>` cells:

<table>
  <tr>
    <th align="left">Port</th>
    <th align="left">Protocol</th>
    <th align="left">Purpose</th>
    <th align="center">Exposed to LAN?</th>
  </tr>
  <tr>
    <td><code>58526</code></td>
    <td>TCP loopback</td>
    <td>ADB relay to Android</td>
    <td align="center"><strong>No</strong></td>
  </tr>
  <tr>
    <td><code>5554</code></td>
    <td>TCP loopback</td>
    <td>Fastboot / <code>fastbootd</code></td>
    <td align="center"><strong>No</strong></td>
  </tr>
  <tr>
    <td><code>58532</code></td>
    <td>TCP internal</td>
    <td>SystemUI host bridge</td>
    <td align="center"><strong>No</strong></td>
  </tr>
  <tr>
    <td><code>22510</code></td>
    <td>vsock</td>
    <td>Bluetooth bridge JSON-RPC</td>
    <td align="center"><strong>No</strong> (VM bus)</td>
  </tr>
  <tr>
    <td><code>22511</code></td>
    <td>vsock</td>
    <td>Wi-Fi bridge JSON-RPC</td>
    <td align="center"><strong>No</strong> (VM bus)</td>
  </tr>
</table>

**The HTML source of that table:**

```html
<table>
  <tr>
    <th align="left">Port</th>
    <th align="left">Protocol</th>
    <th align="left">Purpose</th>
    <th align="center">Exposed to LAN?</th>
  </tr>
  <tr>
    <td><code>58526</code></td>
    <td>TCP loopback</td>
    <td>ADB relay to Android</td>
    <td align="center"><strong>No</strong></td>
  </tr>
  <tr>
    <td><code>5554</code></td>
    <td>TCP loopback</td>
    <td>Fastboot / <code>fastbootd</code></td>
    <td align="center"><strong>No</strong></td>
  </tr>
  <tr>
    <td><code>58532</code></td>
    <td>TCP internal</td>
    <td>SystemUI host bridge</td>
    <td align="center"><strong>No</strong></td>
  </tr>
  <tr>
    <td><code>22510</code></td>
    <td>vsock</td>
    <td>Bluetooth bridge JSON-RPC</td>
    <td align="center"><strong>No</strong> (VM bus)</td>
  </tr>
  <tr>
    <td><code>22511</code></td>
    <td>vsock</td>
    <td>Wi-Fi bridge JSON-RPC</td>
    <td align="center"><strong>No</strong> (VM bus)</td>
  </tr>
</table>
```

**Optional CSS for a "default-safe" banner in your own renderer** (fenced `css`; GitHub strips `<style>` and inline styles, and the docs website uses only its Jekyll theme):

```css
.ow-safe-banner {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 20px 0;
  padding: 16px 18px;
  border: 1px solid var(--good-border);
  border-radius: var(--radius-md);
  background: var(--good-bg);
}

.ow-safe-banner__dot {
  flex: none;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--good);
  box-shadow: 0 0 0 5px rgba(52, 211, 153, 0.16);
}

.ow-safe-banner strong {
  display: block;
  color: var(--text-strong);
  font-size: 0.92rem;
}

.ow-safe-banner span {
  color: var(--muted);
  font-size: 0.84rem;
}
```

> [!NOTE]
> **GitHub renders:** the table, alignment attributes, bold words, and inline code. **GitHub strips:** the `.ow-safe-banner` styling and all CSS classes. See [DOCS_COMPONENTS.md](DOCS_COMPONENTS.md) for the full component catalogue.

---

## Troubleshooting

| Symptom | Likely cause | What to do |
| :--- | :--- | :--- |
| App cannot see LAN / smart devices | Isolation is ON (expected default) | Enable **Local network access**, restart Open WSA Next, and turn it off when done |
| App cannot reach the internet | DNS or NAT issue | Check `OpenWsaService.log` for HCN/WFP errors; restart Open WSA Next; confirm the host has internet |
| `/sdcard/Windows` missing | VirtioFS mount failed | Restart; check the service log for `openwsa_mount_shared`; update to the v2.3.0 build that fixes context quoting |
| ADB connection refused | ADB disabled in settings, or VM not booted | Enable ADB in OpenWsa Settings, wait for Android to finish booting, `adb connect 127.0.0.1:58526` |
| `adb devices` shows `offline` | Android booting or ADB key not accepted | Wait, then `adb disconnect` / `adb connect`; confirm on-device prompts if any |
| `--test-bridges` fails Bluetooth | Bluetooth adapter unavailable or radio off | Turn Bluetooth on in Windows; check `%TEMP%\OpenWsaClient.log` |
| `--test-bridges` fails Wi-Fi | No wireless adapter (Ethernet-only PC) | Expected — the Wi-Fi bridge needs a WLAN interface |
| Bluetooth in Android does nothing | Guest-side integration is planned (Stage 1F) | Host bridge only in v2.3.0; see the [bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) |
| `SystemUI` locale/theme not syncing | Bridge port `58532` blocked or client not running | Confirm the `OpenWSA Permit … 58532` WFP rules in the service log; restart Open WSA Next |
| Fastboot cannot see device | Not in bootloader/`fastbootd`, or missing `-s` | `fastboot -s tcp:127.0.0.1:5554 getvar all` |

---

## Related guides

- [Bluetooth and Wi-Fi bridge plan](BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) — host/guest bridge architecture and stages
- [Architecture § Security model](ARCHITECTURE.md#security-model) — how isolation fits into the host stack
- [FAQ § Networking and bridges](FAQ.md#networking-and-bridges) — common fixes
- [Glossary](GLOSSARY.md) — HCN, HvSocket, WFP, VirtioFS, vsock
- [Documentation components](DOCS_COMPONENTS.md) — the HTML and CSS kit used on this page
- [PTPDA](PTPDA.md) — the documentation architecture every project Markdown file follows
