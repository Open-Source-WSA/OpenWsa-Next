# Third-party licenses and compliance notice

**Open WSA Next's own code is Apache-2.0. The open-source and optional proprietary components distributed with it keep their own licenses.** This page explains exactly what is covered by Apache-2.0 and what is not.

<p align="center">
  <img src="docs/assets/logo-animated.svg" width="104" height="104" alt="Animated Open WSA Next logo" />
</p>

**In this notice**

1. [Scope of Apache-2.0](#1-scope-of-apache-20)
2. [Permissive open-source components](#2-permissive-open-source-components-release-bundles)
3. [Copyleft (GPL) components](#3-copyleft-gpl-components-shipped-in-release-bundles)
4. [Optional proprietary binaries and trademarks](#4-optional-proprietary-binaries-and-trademarks)
5. [Documentation and template credits](#5-documentation-and-template-credits)
6. [Summary and questions](#6-summary-and-questions)

> [!IMPORTANT]
> This page is a plain-language summary for users and contributors. It is not legal advice, and it does not replace the actual license texts. The complete texts for host dependencies are also bundled in the `Licenses/` directory of every release archive.

---

## 1. Scope of Apache-2.0

The **Apache License, Version 2.0** ([LICENSE](LICENSE)) applies to **all original source code, build scripts, documentation, and configurations authored in this repository** (`src/`, `guest/`, `OpenWsaSystemUI/`, `android/`, `sepolicy/`, `kernel/openwsa_x86_64.fragment`, `packaging/`, `scripts/`, `tools/`, `docs/`).

The Apache-2.0 license does **not** relicense third-party open-source components or optional preinstalled components bundled in release archives. Those components remain governed by their own licenses or copyright holders.

**What is covered by what:**

<table>
  <tr>
    <th align="left">Item</th>
    <th align="left">License</th>
    <th align="left">Where it lives</th>
  </tr>
  <tr>
    <td><strong>Open WSA Next original source, scripts, and documentation</strong></td>
    <td><strong>Apache-2.0</strong></td>
    <td>This repository (<code>LICENSE</code>)</td>
  </tr>
  <tr>
    <td>Third-party open-source dependencies (gfxstream, ANGLE, Windows App SDK, and others)</td>
    <td>Their own permissive licenses</td>
    <td>Release bundles + <code>Licenses/</code> directory</td>
  </tr>
  <tr>
    <td>Linux kernel and Magisk</td>
    <td><strong>GPL-2.0-only</strong> / <strong>GPL-3.0-only</strong></td>
    <td>Prebuilt guest images in release bundles only</td>
  </tr>
  <tr>
    <td>Optional proprietary binaries (Minimal GMS, Intel Houdini)</td>
    <td>Proprietary (Google LLC / Intel Corporation)</td>
    <td>Specific release archives only; <strong>not in Git</strong></td>
  </tr>
</table>

**The HTML source of that table:**

```html
<table>
  <tr>
    <th align="left">Item</th>
    <th align="left">License</th>
    <th align="left">Where it lives</th>
  </tr>
  <tr>
    <td><strong>Open WSA Next original source, scripts, and documentation</strong></td>
    <td><strong>Apache-2.0</strong></td>
    <td>This repository (<code>LICENSE</code>)</td>
  </tr>
  <tr>
    <td>Third-party open-source dependencies (gfxstream, ANGLE, Windows App SDK, and others)</td>
    <td>Their own permissive licenses</td>
    <td>Release bundles + <code>Licenses/</code> directory</td>
  </tr>
  <tr>
    <td>Linux kernel and Magisk</td>
    <td><strong>GPL-2.0-only</strong> / <strong>GPL-3.0-only</strong></td>
    <td>Prebuilt guest images in release bundles only</td>
  </tr>
  <tr>
    <td>Optional proprietary binaries (Minimal GMS, Intel Houdini)</td>
    <td>Proprietary (Google LLC / Intel Corporation)</td>
    <td>Specific release archives only; <strong>not in Git</strong></td>
  </tr>
</table>
```

> [!NOTE]
> **GitHub renders:** the table, column headers, bold and inline code. **GitHub strips:** CSS classes and inline styles. The un-styled table is intentional so the notice stays readable everywhere, including in release archives and plain Markdown viewers.

---

## 2. Permissive open-source components (release bundles)

Full license texts for host graphics/runtime dependencies are also bundled in the `Licenses/` directory of every release archive.

| Component | License | Upstream source |
| :--- | :--- | :--- |
| **Android Open Source Project (AOSP 15 QPR2)** | Apache-2.0 (with BSD/MIT/GPL submodules) | https://source.android.com/ |
| **gfxstream / vulkan-cereal** | Apache-2.0 | https://android.googlesource.com/platform/hardware/google/gfxstream |
| **ANGLE (Almost Native Graphics Layer Engine)** | BSD-3-Clause | https://chromium.googlesource.com/angle/angle |
| **Vulkan-Loader / Vulkan-Headers** | Apache-2.0 | https://github.com/KhronosGroup/Vulkan-Loader |
| **Windows App SDK / WinUI 3 / C++/WinRT** | MIT | https://github.com/microsoft/WindowsAppSDK |
| **Android Platform Tools (`adb` / `fastboot`)** | Apache-2.0 | https://developer.android.com/tools/releases/platform-tools |
| **Abseil / Protobuf / LZ4 / zlib / libpng / libjpeg-turbo / RapidJSON / jsoncpp / astc-encoder / stb** | Apache-2.0 / BSD / MIT / Zlib | See `Licenses/` inside release archives |

**Where each category is used:**

| Component | Role in Open WSA Next |
| :--- | :--- |
| **AOSP 15 QPR2** | The Android guest operating system inside the virtual machine |
| **gfxstream / vulkan-cereal** | Guest-to-host graphics command streaming (host DLL `gfxstream_backend.dll`) |
| **ANGLE** | OpenGL ES → Direct3D 11 translation when **Vulkan driver → None** or when the host uses the ANGLE path |
| **Vulkan-Loader / Vulkan-Headers** | Vulkan loader and headers for the guest graphics stack |
| **Windows App SDK / WinUI 3 / C++/WinRT** | `OpenWsaSettings.exe` windows and controls |
| **Android Platform Tools** | `adb` and `fastboot` commands used for debugging and recovery |
| **Supporting libraries** | Compression, JSON, image, and graphics helper code in the host and guest builds |

---

## 3. Copyleft (GPL) components shipped in release bundles

The following independent open-source components are distributed in prebuilt release archives as separate guest kernel/partition binaries isolated across VM/process boundaries. They remain licensed strictly under their respective **GPL** licenses (not Apache-2.0):

| Component | License | Upstream source |
| :--- | :--- | :--- |
| **Linux 6.6 LTS Kernel** (`Tools/kernel`, built with [`kernel/openwsa_x86_64.fragment`](kernel/openwsa_x86_64.fragment)) | **GPL-2.0-only** | https://www.kernel.org/ and https://android.googlesource.com/kernel/common |
| **Magisk v31.1** (included only in `Magisk`, `GMS-Magisk`, and `Boot-Tools` archives) | **GPL-3.0-only** | https://github.com/topjohnwu/Magisk |

- **Source availability:** our kernel configuration fragment is published in [`kernel/openwsa_x86_64.fragment`](kernel/openwsa_x86_64.fragment). Magisk v31.1 is used unmodified from official upstream releases.
- **No relicensing:** nothing in this repository restricts any rights granted to you under GPLv2 or GPLv3 for those components.

**Where they appear:** the Linux kernel ships with the installable release archives and `Boot-Tools`; Magisk v31.1 appears only in the `Magisk`, `GMS-Magisk`, and `Boot-Tools` archives; Minimal GMS appears only in `GMS`, `GMS-Magisk`, and `Addon-MinimalGMS`.

> [!NOTE]
> The v2.3.0 archives are being prepared for upload to the [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page. Package names and sizes are listed in the [v2.3.0 release notes](RELEASE_NOTES_v2.3.0.md). The `Licenses/` folder inside each archive is authoritative for that archive.

---

## 4. Optional proprietary binaries and trademarks

- **Zero proprietary blobs in the Git source:** this Git source repository contains **0 proprietary binaries** (no Google Play/GMS APKs, no Intel Houdini libraries, no Microsoft WSA closed-source binaries).
- **Optional third-party binaries in specific release archives:**
  - **Minimal GMS / Google Play Services** (present only in `GMS`, `GMS-Magisk`, and `Addon-MinimalGMS` archives) is proprietary software owned by **Google LLC**.
  - **Intel Houdini** (ARM-to-x86_64 binary translation libraries inside guest images) is proprietary software owned by **Intel Corporation**.
- **Educational and interoperability use:** these optional components are provided strictly for personal educational, testing, and interoperability research, without warranty or endorsement.

**Trademarks:** Android and Google Play are trademarks of Google LLC. Linux is the registered trademark of Linus Torvalds. Windows and WinUI 3 are trademarks of Microsoft Corporation. Intel is a trademark of Intel Corporation. Magisk and other marks belong to their respective owners.

If any rights holder objects to the inclusion of a proprietary binary in a release archive, please open an issue and the affected archive will be removed promptly.

> [!WARNING]
> **No affiliation or endorsement.** Open WSA Next is an independent open-source project. It is **not affiliated with, endorsed by, or sponsored by** Microsoft Corporation, Google LLC, Intel Corporation, or the Magisk project. Optional components are included only for interoperability, and their inclusion does not imply any endorsement.

**What is not in the Git repository — and where it comes from if you use it:**

```mermaid
flowchart LR
    GIT["Git repository<br/>Apache-2.0 original source + docs<br/>0 proprietary binaries"] --> BUILD["Your own build<br/>host binaries + guest components"]
    GIT --> REL["Official release archives<br/>host binaries + Android 15 images"]
    REL --> STOCK["Stock / Magisk<br/>no GMS"]
    REL --> GMS["GMS / GMS-Magisk / Addon-MinimalGMS<br/>Minimal GMS by Google LLC"]
    REL --> BT["Boot-Tools<br/>boot images + kernel"]
    STOCK --> HOUDINI["Intel Houdini (ARM translation)<br/>in guest images"]
    GMS --> HOUDINI
```

---

## 5. Documentation and template credits

The documentation and repository templates also build on the work of other open-source projects:

| Work | Author | License | How it is used |
| :--- | :--- | :--- | :--- |
| **Best-README-Template** | [othneildrew](https://github.com/othneildrew) | Unlicense | README structure inspired by it |
| **awesome-design-md** | [VoltAgent](https://github.com/VoltAgent/awesome-design-md) | MIT | The plain-text `DESIGN.md` format inspired [DESIGN.md](DESIGN.md); no text, tokens, fonts, or artwork were copied |

> **README structure inspired by Best-README-Template by othneildrew, Unlicense. The `DESIGN.md` format is inspired by VoltAgent/awesome-design-md (MIT); no text, brand assets, fonts, or design tokens from that collection were copied. The documentation website uses the standard GitHub Pages `jekyll-theme-slate` theme and contains no adapted third-party site template.**

These credits apply only to the layout and structure of the documentation; they do not change the licensing of Open WSA Next source code, which remains Apache-2.0.

**Where the credits apply:**

<table>
  <tr>
    <th align="left">Area</th>
    <th align="left">Credit</th>
    <th align="left">Files affected</th>
  </tr>
  <tr>
    <td>README structure</td>
    <td>Inspired by <strong>Best-README-Template</strong> by othneildrew (Unlicense)</td>
    <td><code>README.md</code>, <code>README.hi.md</code>, <code>README.zh-CN.md</code>, <code>README.es.md</code></td>
  </tr>
  <tr>
    <td>Design system format</td>
    <td>Inspired by <strong>awesome-design-md</strong> by VoltAgent (MIT); no assets copied</td>
    <td><code>DESIGN.md</code></td>
  </tr>
</table>

**The HTML source of that credits table:**

```html
<table>
  <tr>
    <th align="left">Area</th>
    <th align="left">Credit</th>
    <th align="left">Files affected</th>
  </tr>
  <tr>
    <td>README structure</td>
    <td>Inspired by <strong>Best-README-Template</strong> by othneildrew (Unlicense)</td>
    <td><code>README.md</code>, <code>README.hi.md</code>, <code>README.zh-CN.md</code>, <code>README.es.md</code></td>
  </tr>
  <tr>
    <td>Design system format</td>
    <td>Inspired by <strong>awesome-design-md</strong> by VoltAgent (MIT); no assets copied</td>
    <td><code>DESIGN.md</code></td>
  </tr>
</table>
```

**Optional CSS used for the license-type badge row in your own renderer** (fenced `css`; GitHub strips `<style>` blocks and inline `style` attributes, and the docs website uses only its Jekyll theme):

```css
.ow-license-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 20px 0;
}

.ow-license-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-pill);
  background: var(--chip-bg);
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 600;
}

.ow-license-badge::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
}

.ow-license-badge--apache::before { background: var(--good); }
.ow-license-badge--mit::before    { background: var(--accent-bright); }
.ow-license-badge--gpl::before    { background: var(--warn); }
.ow-license-badge--prop::before   { background: #fb7185; }
```

> [!NOTE]
> **GitHub renders:** the credits table, links to both projects, bold names, and inline code. **GitHub strips:** the `.ow-license-badge` styling; the license names in the table carry the same information as text.

---

## 6. Summary and questions

**The one-paragraph version:** everything in this repository is Apache-2.0 unless a file says otherwise. Release archives bundle other people's software under their own licenses: permissive open-source components (with license texts in `Licenses/`), the Linux kernel under GPL-2.0-only, Magisk under GPL-3.0-only when included, and optional proprietary Minimal GMS and Intel Houdini binaries in the specific archives that list them. The README structure is inspired by Best-README-Template (Unlicense), and the docs website uses the standard GitHub Pages Slate theme with no adapted third-party site template.

**Licensing questions:**

- **Can I fork and modify Open WSA Next?** Yes — Apache-2.0 permits modification, redistribution, and commercial use, provided you keep the license and attribution notices.
- **Can I redistribute a release archive?** You may redistribute it as-is, but the third-party components inside remain under their own licenses. Do not strip the `Licenses/` folder or `NOTICE`.
- **Why is Magisk GPL-3.0?** Magisk is a separate GPL-3.0 project. It ships as a prebuilt boot image in the Magisk archives; it is not linked into Apache-2.0 code.
- **Is Google Play Services open source?** No. Minimal GMS is proprietary software owned by Google LLC and only appears in GMS archives. Stock and Magisk archives contain no Google services.
- **I am a rights holder and want something removed.** Open an [issue](https://github.com/Open-Source-WSA/Open-WSA-Next/issues) and the affected archive will be removed promptly.

If you are unsure how a particular use interacts with these licenses, open an issue so the answer can be recorded publicly for everyone.

---

## Related documents

- [NOTICE](NOTICE) — required copyright and attribution notices
- [LICENSE](LICENSE) — the Apache License 2.0 text
- [SOURCE_INVENTORY.md](SOURCE_INVENTORY.md) — what is in the source tree
- [SECURITY.md](SECURITY.md) — signing and reporting policy
- [RELEASE_NOTES_v2.3.0.md](RELEASE_NOTES_v2.3.0.md) — what each release archive contains
- [Documentation components](docs/DOCS_COMPONENTS.md) — the HTML and CSS kit used in this page
- [Design system](DESIGN.md) — visual tokens, diagram rules, and asset credits
- [PTPDA](docs/PTPDA.md) — the documentation architecture every project Markdown file follows
