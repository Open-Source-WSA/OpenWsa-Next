# Open WSA Next v2.3.0 — Release Notes

**Android 15 QPR2 (API 35 / `x86_64` + ARM `arm64-v8a` / `armeabi-v7a` binary translation) · Linux 6.6 LTS · C++20 / WinUI 3 · 8 Languages · Signed**

<p align="center">
  <img src="docs/assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

**Published:** 2026-11-29

> [!NOTE]
> **Release status:** the v2.3.0 archives are being uploaded to the new repository's [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page. The names, sizes, and hashes below describe the official v2.3.0 release matrix so you can recognise and verify the files as soon as they appear.

<table>
  <tr>
    <td align="center" width="25%"><h3>v2.3.0</h3><sub>current baseline</sub></td>
    <td align="center" width="25%"><h3>API 35</h3><sub>Android 15 QPR2 · x86_64</sub></td>
    <td align="center" width="25%"><h3>0</h3><sub>display hot-plugs during live resize</sub></td>
    <td align="center" width="25%"><h3>8 + 1</h3><sub>UI languages + Follow Windows</sub></td>
  </tr>
</table>

**In these notes**

1. [Startup Hotfix Patch 1](#startup-hotfix-patch-1)
2. [What's new in v2.3.0](#whats-new-in-v230)
3. [Download guide](#download-guide)
4. [Quick install](#quick-install)
5. [Verification and hashes](#verification-and-hashes)
6. [Known issues and limitations](#known-issues-and-limitations)
7. [Package contents at a glance](#package-contents-at-a-glance)

---

## Startup Hotfix Patch 1

> [!IMPORTANT]
> ### Startup Hotfix Patch 1 (186 KB)
>
> **Known issues in the initial v2.3.0 archives:**
> 1. **Stuck on boot / `0x80070002`** — the initial `Install.ps1` did not copy the seed `userdata.vhdx` and `metadata.vhdx` into `LocalCache`, so fresh machines could not find the data disks on first boot.
> 2. **`0xC0350005` (`ERROR_HV_INVALID_PARAMETER`) on AMD Ryzen and some Intel systems** — the initial `WsaService.exe` enabled Intel-specific `EnablePerfmonPmu` / `EnablePerfmonLbr` parameters that some CPUs or virtualization environments reject.
> 3. **Older VMware conflicts** — if a window flashes and closes, make sure Windows **Virtual Machine Platform** is enabled and update VMware to a version that supports Hyper-V coexistence.
>
> **Why a lightweight patch?** The source fix is already on `main`. For existing installs, download **`OpenWSA-v2.3.0-Hotfix-Patch1.zip`** (SHA-256: `2C8D9E8A61B5375767390E25CCAB35C5F6A8E7B5D67993587FE154FE51C0365A`), extract it, and run **`Run-Hotfix.cmd`**. It never overwrites existing user data.
>
> A text-only alternative, **`Fix-OpenWsa-Startup.ps1`** (SHA-256: `7CD999BF003624054E297D3A233E671DF5C00824A242B521874573B95A05F8CC`), fixes `0x80070002` and performs environment checks without replacing any executable.
>
> If startup problems persist, run the included `Collect-OpenWsa-Diag.ps1` and report the result in [Issues](https://github.com/Open-Source-WSA/Open-WSA-Next/issues). No patch can cover every combination of CPU, GPU driver, Windows build, and virtualization environment.

**Which one should you use?**

| Your situation | What to do |
| :--- | :--- |
| Fresh install from the **current** v2.3.0 archive | Nothing — the fixes are already included |
| You have an **initial** v2.3.0 archive and want the service fix | Apply `OpenWSA-v2.3.0-Hotfix-Patch1.zip` (`Run-Hotfix.cmd`) |
| You only want the `0x80070002` fix and environment checks, no binary replacement | Run `Fix-OpenWsa-Startup.ps1` |
| You hit `0xC0350005` on an initial archive | Download the current build, or apply Hotfix Patch 1 |
| You just want to be sure | Download the current archive from [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) |

**Verify the hotfix before running it:**

```powershell
Get-FileHash .\OpenWSA-v2.3.0-Hotfix-Patch1.zip -Algorithm SHA256
# Expected: 2C8D9E8A61B5375767390E25CCAB35C5F6A8E7B5D67993587FE154FE51C0365A

Get-FileHash .\Fix-OpenWsa-Startup.ps1 -Algorithm SHA256
# Expected: 7CD999BF003624054E297D3A233E671DF5C00824A242B521874573B95A05F8CC
```

> [!WARNING]
> Run the hotfix only from the official release assets. If the hashes above do not match, do not run the file — delete it and re-download.

---

## What's new in v2.3.0

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Zero-rebuild live resize</h3>
      <p>Monitor-ceiling DirectComposition swap chain with <code>SetClip</code> and native Android Freeform live reflow: <strong>0 hot-plugs</strong> during drag, sub-millisecond frame presentation, no cold-boot black bar.</p>
    </td>
    <td width="50%" valign="top">
      <h3>8-language UI + Follow Windows</h3>
      <p>简体中文, 繁體中文, English, 日本語, 한국어, Deutsch, Français, Español, plus automatic Windows → Android first-boot locale sync — working even under default WFP firewall isolation.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>One-click installer</h3>
      <p><code>Run-Install.cmd</code> trusts <code>OpenWsa.cer</code>, registers the package, opens OpenWsa Settings, and boots Android Settings so apps and HD icons sync automatically.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Full code signing</h3>
      <p>All host executables and DLLs are signed with <code>CN=OpenWsa</code> (RSA-4096 / SHA-256) and DigiCert RFC3161 timestamps (thumbprint <code>BA9CDD33F937F4DC41C05C72512557AAD21499E6</code>).</p>
    </td>
  </tr>
</table>

- **Smooth zero-rebuild live window resize** — monitor-ceiling DirectComposition swap chain with `SetClip` and native Android Freeform live reflow: `0` hot-plugs during drag, sub-millisecond frame presentation, no cold-boot black bar.
- **8-language native UI + Follow Windows** — 简体中文, 繁體中文, English, 日本語, 한국어, Deutsch, Français, Español, plus automatic Windows → Android first-boot locale sync (works even under the default WFP firewall isolation).
- **1-click zero-touch installer (`Run-Install.cmd`)** — automatically trusts `OpenWsa.cer`, registers the package, opens OpenWsa Settings, and boots Android Settings so apps and HD icons sync automatically.
- **Full code signing (`CN=OpenWsa`)** — all host executables and DLLs are signed with RSA-4096 / SHA-256 and DigiCert RFC3161 timestamps (thumbprint `BA9CDD33F937F4DC41C05C72512557AAD21499E6`).
- **4 full variants + standalone Boot-Tools + Recovery add-ons** — Magisk builds install **Magisk Manager v31.1** as a normal updatable/hideable user app on first boot.
- **Stability and bug fixes** — fixed `WsaService` shutdown crashes, the VirtioFS `/sdcard/Windows` mount, dual-window resize bleed, Mouse4/5 and titlebar input handling, and switched to native Windows 11 `Segoe Fluent Icons`.

**Additional fixes in the changelog:**

- Fixed `WsaService.exe` `0xc0000005` shutdown use-after-free.
- Fixed dual-window concurrent resize crash and cross-window texture bleed.
- Fixed `openwsa_mount_shared` quoting for SELinux MLS contexts containing commas.
- Fixed Mouse4/Mouse5 double-fire, titlebar right/middle-click leak, FPS raw mouse capture cleanup and 360° edge recentering, `Alt+F4` / `Alt+Space` forwarding, and `Alt+Tab` stuck keys.
- Fixed portable desktop shortcut path resolution and removed the legacy WSA Uninstall registry fallback.
- Replaced UI glyphs with `Segoe Fluent Icons`; renamed the Android device model to `OpenWsa`.
- Added GitHub Repository (Star), Contribute / Feedback cards to the About page, and a Start OpenWsa button on the empty Apps state.

For the full list, see [CHANGELOG.md](CHANGELOG.md).

---

## Download guide

| File | Size | Best for |
| :--- | ---: | :--- |
| **`OpenWSA-v2.3.0-Stock-x64.zip`** | 1304.6 MB | Cleanest AOSP setup — no GMS, no Magisk |
| **`OpenWSA-v2.3.0-GMS-x64.zip`** | 1304.7 MB | Minimal Google Play Store + Services, no Magisk (recommended for daily use) |
| **`OpenWSA-v2.3.0-Magisk-x64.zip`** | 1304.8 MB | No GMS + pre-patched **Magisk v31.1** |
| **`OpenWSA-v2.3.0-GMS-Magisk-x64.zip`** | 1304.9 MB | Minimal GMS + pre-patched **Magisk v31.1** |
| **`OpenWSA-v2.3.0-Boot-Tools-x64.zip`** | 100.9 MB | Standalone `stock_boot.img`, `magisk_v31.1_patched_boot.img`, VHDX files, and kernel |
| **`OpenWSA-v2.3.0-Addon-MinimalGMS-x64.zip`** | 529.2 MB | Recovery-flashable Minimal GMS add-on |
| **`OpenWSA-v2.3.0-Addon-RemoveGMS-x64.zip`** | 529.2 MB | Recovery-flashable no-GMS restore add-on |

Verify integrity using **`SHA256SUMS.txt`**.

**Chooser in one line each:**

- **Stock** — no Google services, no root. Simplest, most private.
- **GMS** — Play Store and Play Services only, no root. Recommended for most people.
- **Magisk** — no Google services, root via Magisk v31.1.
- **GMS-Magisk** — Play Store and Play Services plus root.
- **Boot-Tools** — not an installer; images for manual boot flashing and repair.
- **Addon-MinimalGMS** — flash in Recovery to turn Stock into GMS without losing data (unless the add-on requires it).
- **Addon-RemoveGMS** — flash in Recovery to remove Google services from a GMS install.

---

## Quick install

1. Extract the archive to a permanent folder (for example `D:\OpenWSA`).
2. Double-click **`Run-Install.cmd`** and confirm the administrator prompt.
3. Wait for Android Settings to open and sync apps automatically — the release notes estimate about 20 seconds for Android Settings to open and start syncing; the very first Android boot can take one to three minutes overall.

> [!WARNING]
> **Magisk note:** Never re-lock the bootloader while using a Magisk-patched boot image. Zygisk is disabled by default, matching official Magisk behavior (enable it in Magisk → Settings → Zygisk, then restart Open WSA Next).

<details>
<summary><strong>What the installer does, in five steps</strong></summary>

| Step | Action | Why |
| :---: | :--- | :--- |
| 1 | Imports `OpenWsa.cer` into `LocalMachine\Root` and `LocalMachine\TrustedPeople` | Windows trusts the signed binaries and package |
| 2 | Clears stale per-user HKCU COM overrides and enables sideloading policy | Prevents "app not found" errors from older/moved installs |
| 3 | Registers `AppxManifest.xml` as `OpenWsa.AndroidSubsystem` | Makes Open WSA Next a proper Windows package |
| 4 | Copies missing `userdata.vhdx` and `metadata.vhdx` into the package `LocalCache` | Gives Android writable storage on first boot |
| 5 | Launches `wsa-settings:` and `wsa://com.android.settings` | Zero-touch first run with apps and icons synced |

The full script excerpt and explanation is in [docs/INSTALLATION.md § What the installer does](docs/INSTALLATION.md#what-the-installer-does).

</details>

**First boot expectations:**

| What | Typical experience |
| :--- | :--- |
| First boot duration | 1–3 minutes while Android initializes |
| Later boots | Faster — warm start resumes from the ready VM where the lifecycle mode allows |
| Magisk builds | Magisk Manager v31.1 appears as a user app on first boot; Zygisk off by default |
| Local network access | **Off** by default; turn it on only in Advanced → Bridging & sharing when needed |
| Screen | `OpenWsa Settings` opens, then Android Settings opens to start app and icon sync |

---

## Verification and hashes

**1. Check the archive against `SHA256SUMS.txt`:**

```powershell
Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "GMS-x64.zip"
```

**2. Check a host binary signature after installing:**

```powershell
Get-AuthenticodeSignature .\OpenWsaSettings\OpenWsaSettings.exe |
  Format-List Status, SignerCertificate, TimeStamperCertificate
```

Expected: `Status : Valid`, subject `CN=OpenWsa`, thumbprint `BA9CDD33F937F4DC41C05C72512557AAD21499E6`, valid until 2031-11-29, timestamped by DigiCert RFC3161.

**3. Hotfix hashes (repeated for convenience):**

| File | SHA-256 |
| :--- | :--- |
| `OpenWSA-v2.3.0-Hotfix-Patch1.zip` | `2C8D9E8A61B5375767390E25CCAB35C5F6A8E7B5D67993587FE154FE51C0365A` |
| `Fix-OpenWsa-Startup.ps1` | `7CD999BF003624054E297D3A233E671DF5C00824A242B521874573B95A05F8CC` |

Full signing and reporting policy: [SECURITY.md](SECURITY.md).

---

## Known issues and limitations

| Area | Limitation | What you can do |
| :--- | :--- | :--- |
| **Windows 10 / ARM64 / 32-bit hosts** | Not supported by the current host stack | Use Windows 11 x64; ARM64 host support is a roadmap item |
| **Initial v2.3.0 archives** | `0x80070002` on first boot; `0xC0350005` on AMD and some Intel CPUs | Use the current archive or Hotfix Patch 1 |
| **Play Integrity / banking apps / Widevine L1** | Hardware-backed attestation cannot be guaranteed in a VM | Not fixable by a setting; use apps that allow virtual environments |
| **Strict anti-cheat games** | May refuse to start in a VM or translated environment | Not fixable by a setting |
| **AMD Radeon / Intel Arc / remote desktop graphics** | Less tested than the NVIDIA + Intel baseline; may hit keyed-mutex or shared-resource issues | Set **Vulkan driver → None**; report with logs per the [GPU compatibility plan](docs/GPU_COMPATIBILITY_PLAN.md) |
| **Play Store language** | Minimal GMS ships a lightweight base store; it may open in English at first | Sign in and let Play Store update its language resources |
| **Zygisk** | Disabled by default | Enable in Magisk → Settings → Zygisk, then restart |
| **Guest Bluetooth / Wi-Fi integration** | Host bridges are done; guest-side HAL/daemon is planned (Stage 1F) | Test host bridges with `WsaClient.exe --test-bridges`; see the [bridge plan](docs/BLUETOOTH_AND_WIFI_BRIDGE_PLAN.md) |
| **Release uploads** | v2.3.0 archives are not yet on the new repository's Releases page | Track the [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page |

---

## Package contents at a glance

| Item | Stock / GMS / Magisk / GMS-Magisk | Boot-Tools | Addon-MinimalGMS / Addon-RemoveGMS |
| :--- | :---: | :---: | :---: |
| Windows host binaries | ✔ | — | — |
| `Run-Install.cmd` + `Install.ps1` | ✔ | — | — |
| `OpenWsa.cer` + `AppxManifest.xml` | ✔ | — | — |
| `userdata.vhdx`, `metadata.vhdx` seed | ✔ | — | — |
| Android system VHDX files | ✔ | — | — |
| `stock_boot.img` | ✔ (patched on Magisk builds) | ✔ | — |
| `magisk_v31.1_patched_boot.img` | Magisk builds only | ✔ | — |
| Kernel + initrd tools | ✔ | ✔ | — |
| `SHA256SUMS.txt` | ✔ | ✔ | ✔ |
| Recovery-flashable payload | — | — | ✔ |

> [!TIP]
> **Need more detail?** [Installation](docs/INSTALLATION.md) · [Flashing and recovery](docs/FLASHING_AND_RECOVERY.md) · [FAQ](docs/FAQ.md) · [Full changelog](CHANGELOG.md) · [PTPDA](docs/PTPDA.md)

If you find Open WSA Next useful, consider giving the repository a **Star** at [github.com/Open-Source-WSA/Open-WSA-Next](https://github.com/Open-Source-WSA/Open-WSA-Next)!
