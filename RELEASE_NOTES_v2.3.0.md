# OpenWsa Next v2.3.0 — Release Notes

**Android 15 QPR2 (API 35 / `x86_64` + ARM `arm64-v8a` / `armeabi-v7a` binary translation) · Linux 6.6 LTS · C++20 / WinUI 3 · 8 Languages · Signed**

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
> If startup problems persist, run the included `Collect-OpenWsa-Diag.ps1` and report the result in [Issues](https://github.com/Open-Source-WSA/OpenWsa-Next/issues). No patch can cover every combination of CPU, GPU driver, Windows build, and virtualization environment.

---

## What's new in v2.3.0

- **Smooth zero-rebuild live window resize** — monitor-ceiling DirectComposition swap chain with `SetClip` and native Android Freeform live reflow: `0` hot-plugs during drag, sub-millisecond frame presentation, no cold-boot black bar.
- **8-language native UI + Follow Windows** — 简体中文, 繁體中文, English, 日本語, 한국어, Deutsch, Français, Español, plus automatic Windows → Android first-boot locale sync (works even under the default WFP firewall isolation).
- **1-click zero-touch installer (`Run-Install.cmd`)** — automatically trusts `OpenWsa.cer`, registers the package, opens OpenWsa Settings, and boots Android Settings so apps and HD icons sync automatically.
- **Full code signing (`CN=OpenWsa`)** — all host executables and DLLs are signed with RSA-4096 / SHA-256 and DigiCert RFC3161 timestamps (thumbprint `BA9CDD33F937F4DC41C05C72512557AAD21499E6`).
- **4 full variants + standalone Boot-Tools + Recovery add-ons** — Magisk builds install **Magisk Manager v31.1** as a normal updatable/hideable user app on first boot.
- **Stability and bug fixes** — fixed `WsaService` shutdown crashes, the VirtioFS `/sdcard/Windows` mount, dual-window resize bleed, Mouse4/5 and titlebar input handling, and switched to native Windows 11 `Segoe Fluent Icons`.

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

### Quick install

1. Extract the archive to a permanent folder (for example `D:\OpenWSA`).
2. Double-click **`Run-Install.cmd`** and confirm the administrator prompt.
3. Wait about 20 seconds for Android Settings to open and sync apps automatically.

> [!WARNING]
> **Magisk note:** Never re-lock the bootloader while using a Magisk-patched boot image. Zygisk is disabled by default, matching official Magisk behavior (enable it in Magisk → Settings → Zygisk, then restart OpenWsa Next).

---

**Need more detail?** [Installation](docs/INSTALLATION.md) · [Flashing and recovery](docs/FLASHING_AND_RECOVERY.md) · [FAQ](docs/FAQ.md) · [Full changelog](CHANGELOG.md)

If you find OpenWsa Next useful, consider giving the repository a **Star** at [github.com/Open-Source-WSA/OpenWsa-Next](https://github.com/Open-Source-WSA/OpenWsa-Next)!
