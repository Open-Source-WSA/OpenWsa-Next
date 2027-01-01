# Source code inventory

**How big is Open WSA Next, and what is it made of?** This page is the factual inventory of the repository's original source code: modules, languages, build targets, and the content policy.

<p align="center">
  <img src="docs/assets/logo-animated.svg" width="104" height="104" alt="Animated Open WSA Next logo" />
</p>

<table>
  <tr>
    <td align="center" width="25%"><h3>258</h3><sub>source files</sub></td>
    <td align="center" width="25%"><h3>103,818</h3><sub>lines of code</sub></td>
    <td align="center" width="25%"><h3>4.28 MB</h3><sub>plain text</sub></td>
    <td align="center" width="25%"><h3>6</h3><sub>host executables</sub></td>
  </tr>
</table>

| | |
| :--- | :--- |
| **Repository** | https://github.com/Open-Source-WSA/Open-WSA-Next (`Apache-2.0`) |
| **Scope** | Host C++20/WinUI 3 stack and Android guest source, excluding `bin/`, `obj/`, `third_party/`, `local_nuget/`, and `backups/` |
| **Total original source** | **258 source files · 103,818 lines of code (LOC) · 4.28 MB plain text** |

> [!NOTE]
> These counts cover the baseline source tree as recorded for **v2.3.0** (Android 15 QPR2 / API 35, Windows 11 x64 host). Documentation files are not counted in this inventory. The numbers are a static snapshot, not a live count that changes with every documentation edit.

**What the inventory covers:**

```mermaid
flowchart LR
    subgraph HOST["Windows host (C++20 / WinUI 3)"]
        APP["src/App · src/UI · src/Backend<br/>OpenWsaSettings.exe"]
        CLIENT["src/Client<br/>WsaClient.exe"]
        DH["src/DeviceHost<br/>OpenWsaDeviceHost.exe"]
        SVC["src/Service<br/>WsaService.exe"]
        REC["src/Recovery<br/>OpenWsaRecovery.exe"]
        MP["src/MediaProxy · src/Proxy<br/>OpenWsaMediaProxy.exe · WsaProxy.dll"]
        COMMON["src/Common · src/GuestInit · src/T8Shim<br/>shared i18n, IPC, bootloader state"]
    end
    subgraph GUEST["Android 15 guest"]
        SYS["OpenWsaSystemUI<br/>SystemUIApp.apk"]
        FW["guest/framework<br/>openwsa-system_server.jar"]
        HAL["guest/hals · guest/init · guest/tools<br/>HALs, init, shared-folder mounter"]
        AND["android<br/>WsaBridge.java"]
        SEP["sepolicy<br/>SELinux CIL"]
    end
    subgraph PACK["Kernel and packaging"]
        KP["kernel · packaging · scripts · tools<br/>kernel fragment, MSIX, release matrix, OTA"]
    end
    APP --> COMMON
    CLIENT --> COMMON
    DH --> COMMON
    SVC --> COMMON
    REC --> COMMON
    MP --> COMMON
    SVC --> HAL
    CLIENT --> SYS
    DH --> HAL
    GUEST --> SEP
```

---

## Module breakdown

| Module | Files | LOC | Responsibility | Representative files |
| :--- | ---: | ---: | :--- | :--- |
| Host · App (`src/App`) | 16 | 4,825 | `OpenWsaSettings.exe` entry, multi-tab shell, tray, single-instance, restart handoff, diagnostics | `App.cpp` (4,125) |
| Host · UI (`src/UI`) | 10 | 7,323 | WinUI 3 settings pages (Home/Apps/Widgets/System/Advanced/About), desktop App Box/floating launcher, Control Center | `DesktopWidgetWindow.cpp` (3,863), `UiTheme.h` (748), `AdvancedPage.cpp` (622) |
| Host · Backend (`src/Backend`) | 15 | 6,002 | Configuration, app list sync, silent APK install, SystemUI host bridge, COM communication | `CompatWsaBackend.cpp` (1,657), `SystemUiHostBridge.cpp` (1,345), `WsaAppsStore.cpp` (1,157) |
| Host · Client (`src/Client`) | 42 | 34,052 | `WsaClient.exe`: D3D11/DComp zero-rebuild live resize, boot splash and boot menu, TSF IME, Bluetooth/Wi-Fi/SystemUI bridges | `DisplayHost.cpp` (9,523), `RcmServer.cpp` (4,750), `BootSplashWindow.cpp` (4,402) |
| Host · DeviceHost (`src/DeviceHost`) | 7 | 3,660 | `OpenWsaDeviceHost.exe`: virtual display manager, gfxstream bridge, VirtioInput/Audio/Camera/Clipboard servers | `VirtualDisplayManager.cpp` (1,400), `DeviceHostIpcServer.cpp` (1,320), `DeviceHostMain.cpp` (353) |
| Host · Service (`src/Service`) | 28 | 10,976 | `WsaService.exe`: Hyper-V HCS VM lifecycle, VirtualBootloader, BCB, pause/resume | `VirtioFsEngine.cpp` (2,027), `HcsVmHost.cpp` (1,670), `VirtioPciTransport.cpp` (1,275) |
| Host · Recovery (`src/Recovery`) | 5 | 2,700 | `OpenWsaRecovery.exe`: Pixel-style bootloader, AOSP Recovery, fastbootd TCP flashing, one-click rollback | `RecoveryMain.cpp` (1,940), `RecoveryNetServer.cpp` (566) |
| Host · MediaProxy (`src/MediaProxy`) | 2 | 614 | `OpenWsaMediaProxy.exe`: host media codec proxy | `OpenWsaMediaProxy.cpp` (531) |
| Host · Proxy (`src/Proxy`) | 3 | 158 | `WsaProxy.dll`: COM interface proxy/stub | — |
| Host · Common (`src/Common`) | 18 | 5,109 | `OpenWsaI18n` (8 languages), dynamic brand icon, path resolution, IPC protocol, timezone sync | `RomFlasher.cpp` (1,259), `BootloaderState.cpp` (1,075), `OpenWsaBrandIcon.cpp` (953) |
| Host · GuestInit & T8Shim (`src/GuestInit`, `src/T8Shim`) | 8 | 1,347 | Host helper initialization and compatibility shims | `openwsa_init.c` (724), `WsaProxyShim.cpp` (194), `WSACodecsShim.cpp` (192) |
| Guest · OpenWsaSystemUI (`OpenWsaSystemUI`) | 21 | 6,748 | `SystemUIApp.apk`: Freeform shell window manager, theme/language/volume/SMTC/biometrics/privacy bridges | `OpenWsaSysUiBridge.java` (1,426), `OpenWsaKeyguardActivity.java` (1,249), `OpenWsaCoreChannels.java` (653) |
| Guest · SystemServer (`guest/framework`) | 12 | 921 | `openwsa-system_server.jar`: window launch size and freeform mode handling | `WsaLaunchParamsModifier.java` (268), `IWsaNotifications.java` (175) |
| Guest · HALs (`guest/hals`) | 16 | 10,585 | Android 15 custom hardware abstraction layers | `openwsa_camera_hal.c` (2,372), `openwsa_hwc2.c` (1,693), `openwsa_composer3_service.c` (1,292) |
| Guest · Init & Overlays (`guest/init`, `guest/overlays`) | 7 | 1,857 | Android boot scripts and system resource overlays | `openwsa_init.c` (660), `openwsa_ramdisk_init.c` (333), `openwsa_bridge_relay.c` (194) |
| Guest · Tools (`guest/tools`) | 4 | 233 | `openwsa_mount_shared` (VirtioFS `/sdcard/Windows` mounter) and native Android tools | — |
| Guest · Android Apps (`android`) | 1 | 1,784 | Android-side custom components such as `OpenWsaImeService` | `WsaBridge.java` (1,784) |
| Guest · SELinux Policy (`sepolicy`) | 10 | 2,216 | Android 15 custom SELinux policy rules | — |
| Kernel & Packaging (`kernel`, `packaging`, `scripts`, `tools`) | 33 | 2,708 | Linux 6.6 kernel configuration, MSIX packaging, build/deploy and operations scripts | — |
| **Total** | **258** | **103,818** | **Complete Open WSA Next host + Android 15 guest stack** | — |

**How the lines are distributed (approximate share of LOC):**

| Group | Modules | Files | LOC | Share |
| :--- | :--- | ---: | ---: | ---: |
| **Host C++ / WinUI 3** | `src/` (all host modules) | 154 | 76,766 | 73.9% |
| **Guest Java** | `OpenWsaSystemUI/`, `guest/framework/`, `android/` | 34 | 9,453 | 9.1% |
| **Guest C / HALs / init / tools** | `guest/hals/`, `guest/init/`, `guest/tools/`, `guest/overlays/` | 27 | 12,675 | 12.2% |
| **SELinux policy** | `sepolicy/` | 10 | 2,216 | 2.1% |
| **Kernel & packaging** | `kernel/`, `packaging/`, `scripts/`, `tools/` | 33 | 2,708 | 2.6% |

> [!NOTE]
> The totals above are the original counts from the v2.3.0 source inventory; header files and build files are counted in the language table below, so the group table is a module-based roll-up for orientation only.

---

## Language breakdown

| Language / file type | Files | LOC | Share |
| :--- | ---: | ---: | ---: |
| C++ | 64 | 66,845 | 64.4% |
| C | 20 | 11,733 | 11.3% |
| Java | 34 | 9,453 | 9.1% |
| C/C++ Header | 67 | 8,221 | 7.9% |
| SELinux Policy | 8 | 2,032 | 2.0% |
| Python | 12 | 1,661 | 1.6% |
| Shell | 21 | 1,324 | 1.3% |
| PowerShell | 7 | 950 | 0.9% |
| MSBuild | 6 | 742 | 0.7% |
| XML / XAML | 6 | 486 | 0.5% |
| Win32 / Android RC | 5 | 151 | 0.1% |
| IDL | 3 | 142 | 0.1% |
| Markdown | 2 | 66 | 0.1% |
| Win32 DEF | 3 | 12 | 0.0% |

*C++ and C together, including headers, make up the large majority of the original source — which is expected for a Windows host stack with D3D11/DirectComposition presentation, HCS VM management, HCN networking, and a WFP filter engine. Java accounts for the Android-side shell, framework hooks, and bridge classes; C accounts for the guest HALs, init, and tools.*

---

## Build targets and signed outputs

| Output | Source directory | Build tool | Signing (`CN=OpenWsa`, RSA-4096 / SHA-256) |
| :--- | :--- | :--- | :--- |
| `OpenWsaSettings.exe` | `src/App`, `src/UI`, `src/Backend`, `src/Common` | MSBuild v143 / WinUI 3 (Windows App SDK 2.7) | Signed + DigiCert RFC3161 timestamp |
| `WsaClient.exe` | `src/Client`, `src/Common` | MSBuild v143 / C++20 / D3D11 + DComp | Signed + DigiCert RFC3161 timestamp |
| `OpenWsaDeviceHost.exe` | `src/DeviceHost`, `src/Common` | MSBuild v143 / C++20 | Signed + DigiCert RFC3161 timestamp |
| `WsaService.exe` | `src/Service`, `src/Common` | MSBuild v143 / C++20 / HCS API | Signed + DigiCert RFC3161 timestamp |
| `OpenWsaRecovery.exe` | `src/Recovery`, `src/Common` | MSBuild v143 / C++20 / D2D1 + fastbootd | Signed + DigiCert RFC3161 timestamp |
| `OpenWsaMediaProxy.exe` | `src/MediaProxy` | MSBuild v143 / C++20 | Signed + DigiCert RFC3161 timestamp |
| `gfxstream_backend.dll` | `third_party/gfxstream` + custom patches | CMake / MSVC x64 | Signed + DigiCert RFC3161 timestamp |
| `WsaProxy.dll` | `src/Proxy` | MSBuild v143 / MIDL | Signed + DigiCert RFC3161 timestamp |
| `SystemUIApp.apk` | `OpenWsaSystemUI/` | javac / d8 / aapt2 / apksigner | Android 15 platform signature, deployed to `system_ext.vhdx` |
| `openwsa-system_server.jar` | `guest/framework/openwsa_system_server/` | javac / d8 | Deployed to `system.vhdx` (`/system/framework/`) |
| `openwsa_mount_shared` | `guest/tools/openwsa_mount_shared.c` | Android NDK / Clang x86_64 | Deployed to `system_ext.vhdx` (`/bin/`) |

> [!IMPORTANT]
> The signing column refers to the **official v2.3.0 release binaries**. Local builds are unsigned unless you sign them with your own certificate, as described in [docs/BUILDING.md § Signing and packaging](docs/BUILDING.md#signing-and-packaging). Only the official certificate thumbprint `BA9CDD33F937F4DC41C05C72512557AAD21499E6` identifies an official binary — see [SECURITY.md](SECURITY.md).

**Source tree at a glance:**

```text
src/                 C++20 host binaries: App, UI, Backend, Client, DeviceHost, Service, Recovery, MediaProxy, Proxy, Common
OpenWsaSystemUI/     Java Android 15 SystemUI shell and host bridge (SystemUIApp.apk)
guest/               framework/ (system_server JAR), hals/, init/, tools/, overlays/
android/             Java bridge classes (WsaBridge)
sepolicy/            Android 15 SELinux policy modules (CIL)
kernel/              Linux 6.6 LTS kernel configuration fragment
tools/               ROM packaging, OTA helpers, deployment scripts
scripts/             installer, release matrix builder, hotfix tools
packaging/           MSIX package manifest (AppxManifest.OpenWsa.xml)
docs/                Markdown guides, brand and hero SVG parts, Jekyll site config
.github/             issue and pull request templates, workflows
```

---

## Repository content policy

- **Committed to Git:** source files and documentation only (no `.vhdx`, `.img`, `.pfx`, `.pdb`, `bin/`, `obj/`, `local_nuget/`).
- **Published as GitHub Releases:** release archives, `SHA256SUMS.txt`, and `OpenWsa.cer`.
- **Never committed or published:** self-signed code-signing private keys (`*.pfx`) and private key notes; these are listed in `.gitignore`.

| Item | In Git? | In release archives? | Notes |
| :--- | :---: | :---: | :--- |
| Host and guest source code | **Yes** | — | Apache-2.0 original code |
| Documentation and diagrams | **Yes** | — | Markdown, SVG, Markdown-only GitHub Pages docs site |
| `.vhdx` / `.img` disk images | **No** | **Yes** | Seed images ship in release archives |
| Android APK / JAR outputs | **No** | **Yes** | Built to `system_ext.vhdx` / `system.vhdx` |
| `OpenWsa.cer` (public certificate) | — | **Yes** | Safe to publish; used to verify signatures |
| Code-signing private keys (`.pfx`, `.key`) | **Never** | **Never** | Listed in `.gitignore`; not backed up in the repository |
| `SHA256SUMS.txt` | — | **Yes** | Checksums for every archive in the release matrix |

**Check what is tracked in your checkout** (the inventory excludes build output folders):

```powershell
# Folders excluded from the inventory
$excluded = '\\\\(bin|obj|third_party|local_nuget|backups)\\\\'

Get-ChildItem -Recurse -File |
  Where-Object { $_.FullName -notmatch $excluded -and $_.Extension -in '.cpp','.c','.h','.hpp','.java','.ps1','.py','.sh','.cil' } |
  Group-Object Extension |
  Sort-Object Count -Descending |
  Select-Object Name, Count
```

> [!NOTE]
> This is a rough orientation script: it groups files by extension in your working tree and will differ from the published snapshot as source files change. The authoritative baseline is the table above.

---

## HTML and CSS in this page

The four headline numbers at the top are an HTML stat strip. On GitHub, a table with no CSS renders cleanly in both light and dark themes:

<table>
  <tr>
    <td align="center" width="25%"><h3>258</h3><sub>source files</sub></td>
    <td align="center" width="25%"><h3>103,818</h3><sub>lines of code</sub></td>
    <td align="center" width="25%"><h3>4.28 MB</h3><sub>plain text</sub></td>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>baseline snapshot</sub></td>
  </tr>
</table>

**The HTML source of that strip:**

```html
<table>
  <tr>
    <td align="center" width="25%"><h3>258</h3><sub>source files</sub></td>
    <td align="center" width="25%"><h3>103,818</h3><sub>lines of code</sub></td>
    <td align="center" width="25%"><h3>4.28 MB</h3><sub>plain text</sub></td>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>baseline snapshot</sub></td>
  </tr>
</table>
```

**Optional CSS for a stat strip in your own renderer** (fenced `css`; GitHub strips `<style>` blocks and inline `style` attributes, so the plain table is used on GitHub and the docs website uses only its Jekyll theme):

```css
.ow-stat-strip {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
  margin: 22px 0;
}

.ow-stat {
  padding: 16px 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--grad-card-soft);
  text-align: center;
}

.ow-stat strong {
  display: block;
  color: var(--text-strong);
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.ow-stat span {
  display: block;
  margin-top: 4px;
  color: var(--faint);
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.ow-stat--accent {
  border-color: var(--active-border);
  background: var(--active-bg);
}

.ow-stat--accent strong {
  color: var(--accent-bright);
}
```

> [!NOTE]
> **GitHub renders:** the four-column table, centered headings, and `<sub>` labels. **GitHub strips:** the `.ow-stat` classes, gradient backgrounds, and hover effects. See [docs/DOCS_COMPONENTS.md](docs/DOCS_COMPONENTS.md) for the full HTML and CSS component guide.

---

## Related documents

- [Architecture](docs/ARCHITECTURE.md) — how these modules fit together
- [Building from source](docs/BUILDING.md) — build targets and toolchains
- [Contributing](CONTRIBUTING.md) — repository layout and coding rules
- [Third-party licenses](THIRD_PARTY_LICENSES.md) — what is Apache-2.0 and what is not
- [Documentation components](docs/DOCS_COMPONENTS.md) — the HTML and CSS kit used in this page
- [PTPDA](docs/PTPDA.md) — the documentation architecture every project Markdown file follows
