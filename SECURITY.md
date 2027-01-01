# Security and code signing policy

**Open WSA Next ships signed binaries, runs Android isolated from your LAN by default, and welcomes private vulnerability reports.** This page explains how to verify what you download, what the default security posture is, and how to report a problem responsibly.

<p align="center">
  <img src="docs/assets/logo-animated.svg" width="120" height="120" alt="Animated Open WSA Next logo" />
</p>

**Contents**

1. [Official code signing certificate](#official-code-signing-certificate)
2. [Verifying downloads](#verifying-downloads)
3. [Network isolation by default](#network-isolation-by-default)
4. [Other security properties](#other-security-properties)
5. [Reporting a vulnerability](#reporting-a-vulnerability)
6. [Scope](#scope)
7. [Disclosure policy](#disclosure-policy)
8. [Hardening checklist for users](#hardening-checklist-for-users)

---

## Official code signing certificate

All official Open WSA Next `v2.3.0` Windows host binaries — `WsaClient.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaMediaProxy.exe`, `WsaService.exe`, `OpenWsaSettings.exe`, `OpenWsaRecovery.exe`, `gfxstream_backend.dll`, `WsaProxy.dll` — are Authenticode-signed and RFC3161-timestamped:

| Property | Value |
| :--- | :--- |
| **Subject** | `CN=OpenWsa` |
| **Algorithm** | RSA-4096 / SHA-256 |
| **SHA-1 thumbprint** | `BA9CDD33F937F4DC41C05C72512557AAD21499E6` |
| **Valid until** | `2031-11-29` |
| **Timestamp authority** | DigiCert SHA256 RSA4096 Timestamp Responder (RFC3161) |

The installer trusts the bundled `OpenWsa.cer` certificate so Windows can run the binaries and register the package. You can inspect it after installing:

```powershell
Get-ChildItem Cert:\LocalMachine\Root, Cert:\LocalMachine\TrustedPeople |
  Where-Object { $_.Subject -eq "CN=OpenWsa" } |
  Format-List Subject, Thumbprint, NotAfter
```

**Check a single binary end to end:**

```powershell
$exe = ".\OpenWsaSettings\OpenWsaSettings.exe"
$sig = Get-AuthenticodeSignature $exe
$sig | Format-List Status, StatusMessage, SignerCertificate, TimeStamperCertificate

# Expected signer thumbprint for official v2.3.0 binaries
if ($sig.SignerCertificate.Thumbprint -ne "BA9CDD33F937F4DC41C05C72512557AAD21499E6") {
    Write-Warning "Unexpected signer - stop and re-download from Releases"
}
```

> [!NOTE]
> The package identity is `OpenWsa.AndroidSubsystem`, the certificate subject is `CN=OpenWsa`, and some historical file names use `OpenWsaClient` / `OpenWsaService` in the build tree. The product name in this documentation is **Open WSA Next**; those strings are code and certificate identifiers that cannot be renamed without breaking package upgrades and signatures.

### What is signed, and what is not

| Artifact | Signed with `CN=OpenWsa`? | How to verify |
| :--- | :---: | :--- |
| `OpenWsaSettings.exe`, `WsaClient.exe`, `OpenWsaDeviceHost.exe`, `WsaService.exe`, `OpenWsaRecovery.exe`, `OpenWsaMediaProxy.exe` | **Yes** | `Get-AuthenticodeSignature` |
| `gfxstream_backend.dll`, `WsaProxy.dll` | **Yes** | `Get-AuthenticodeSignature` |
| Release archive (`.zip`) | No Authenticode | SHA-256 against `SHA256SUMS.txt` |
| `Install.ps1`, `Run-Install.cmd` | No Authenticode | Covered by the archive's SHA-256; read the script before running |
| `OpenWsa.cer` (public certificate) | Not applicable | Compare thumbprint with the value above |
| Guest Android images (`.vhdx`, `boot.img`) | Android boot verification / manifest SHA-256 | Package `manifest.json` during Recovery flash |

---

## Verifying downloads

### 1. Verify the ZIP SHA-256

Compare the archive hash against `SHA256SUMS.txt` published with [GitHub Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases):

```powershell
Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "GMS-x64.zip"
```

The two hashes must match (case-insensitive). If they do not, delete the file and download again.

> [!IMPORTANT]
> **Release status:** the v2.3.0 archives are being prepared for upload to the repository's [Releases](https://github.com/Open-Source-WSA/Open-WSA-Next/releases) page. Until the files and `SHA256SUMS.txt` are published there, treat any mirror or third-party copy as unverified. The installer and hotfix hashes published in the [v2.3.0 release notes](RELEASE_NOTES_v2.3.0.md) apply once those files are available.

**Verify every archive in a folder against `SHA256SUMS.txt`:**

```powershell
$dir = "D:\Downloads\OpenWSA"
Get-Content (Join-Path $dir "SHA256SUMS.txt") | ForEach-Object {
    if ($_ -match '^([0-9A-Fa-f]{64})\s+\*?(.+)$') {
        $expected = $Matches[1].ToUpperInvariant()
        $file = Join-Path $dir $Matches[2].Trim()
        if (Test-Path -LiteralPath $file) {
            $actual = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash
            "{0,-52} {1}" -f $Matches[2].Trim(), $(if ($actual -eq $expected) { "OK" } else { "MISMATCH" })
        } else {
            "{0,-52} {1}" -f $Matches[2].Trim(), "MISSING"
        }
    }
}
```

### 2. Verify binary signatures

After running `Run-Install.cmd` (or after extracting), check the host binaries:

```powershell
Get-AuthenticodeSignature .\OpenWsaSettings\OpenWsaSettings.exe |
  Format-List Status, SignerCertificate, TimeStamperCertificate
```

Expected: `Status : Valid` and `SignerCertificate.Thumbprint : BA9CDD33F937F4DC41C05C72512557AAD21499E6`.

> [!NOTE]
> Self-built binaries use a different certificate and will not match this thumbprint. Builds signed with your own certificate are expected to show their own signer. See [docs/BUILDING.md](docs/BUILDING.md#signing-and-packaging).

### 3. Read the installer before trusting it

`Install.ps1` is a plain-text PowerShell script inside the release archive. Before running it, open it in a text editor or inspect it without executing:

```powershell
Get-Content .\Install.ps1 -TotalCount 60
```

What a legitimate v2.3.0 `Install.ps1` does is limited to: importing `OpenWsa.cer` into `LocalMachine\Root` and `LocalMachine\TrustedPeople`, removing a fixed list of stale HKCU COM override keys, setting `AllowAllTrustedApps` and `AllowDevelopmentWithoutDevLicense` under `AppModelUnlock`, registering `AppxManifest.xml`, copying `userdata.vhdx` / `metadata.vhdx` into the package's `LocalCache` if missing, and launching `wsa-settings:` and `wsa://com.android.settings`. It does not need internet access.

---

## Network isolation by default

Open WSA Next enables **Windows Filtering Platform (WFP) firewall isolation** by default (`Local network access = Off`):

- Android apps **can access the public internet**.
- **Unsolicited traffic between Android and the Windows host or LAN private ranges** (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `100.64.0.0/10`) is **blocked at the kernel level**, except DNS (`:53`) and Open WSA Next's internal SystemUI host bridge (`:58532`).
- Users who need LAN access can toggle **Advanced settings → Bridging & sharing → Local network access**. Turn it off again when finished, and restart the VM so the new policy is applied.

The complete list of WFP filters and layers is in [docs/NETWORKING_AND_BRIDGES.md § The WFP isolation filters](docs/NETWORKING_AND_BRIDGES.md#the-wfp-isolation-filters). The short version:

| Direction | Default | Exception |
| :--- | :---: | :--- |
| Android → public internet | **Allowed** | — |
| Android → DNS | **Allowed** | UDP/TCP port 53 to the NAT gateway |
| Android → Windows host services | **Blocked** | SystemUI bridge TCP `58532` |
| Android → private LAN ranges | **Blocked** pre-NAT and forwarded | — |
| Windows host → Android (unsolicited) | **Blocked** | SystemUI bridge TCP `58532` reply |
| Host management ports | Loopback only | ADB `127.0.0.1:58526`, fastboot `127.0.0.1:5554` |
| Shared folder, input, display, audio, Bluetooth/Wi-Fi bridges | Separate non-IP channels | VirtioFS, HvSocket, vsock |

---

## Other security properties

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Loopback-only management ports</h3>
      <p>ADB (<code>127.0.0.1:58526</code>), fastbootd (<code>5554</code>), and the internal SystemUI bridge (<code>58532</code>) are bound to loopback or internal channels, not exposed to the network by default.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Read-only Wi-Fi bridge</h3>
      <p><code>HostWifiBridge</code> uses read-only APIs and never disables, modifies, connects, or disconnects host network adapters. Active scans are cooldown-protected.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Opt-in extras</h3>
      <p>Google services only exist in GMS packages; root only exists in Magisk packages; LAN access is a switch you control and can revoke at any time.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Signed releases, clean source</h3>
      <p>Official host binaries are Authenticode-signed and timestamped. Private keys are never committed. The source tree contains only source code and documentation — no proprietary binaries.</p>
    </td>
  </tr>
</table>

**Other properties in list form:**

- **SELinux enforcing** — the Android guest runs with an enforcing policy, including modular mappings for the WSA-derived vendor image (`sepolicy/`).
- **Read-only system partitions** — `system`, `vendor`, `system_ext`, and `product` are attached as read-only VHDX disks; system changes go through the bootloader and Recovery, which snapshot before writing.
- **Rollback snapshots** — modern bootloader tracks the active boot image and supports rollback through Recovery (`C:\ProgramData\OpenWsaService\rollback\latest\`).
- **No proprietary binaries in Git** — the source tree contains only source code and documentation.
- **Private-key hygiene** — signing keys (`.pfx`, `.key`) are listed in `.gitignore` and are never committed or published.
- **Logs may contain personal data** — `OpenWsaClient.log`, `OpenWsaDeviceHost.log`, and `OpenWsaService.log` can contain user names, device names, and app package names. Trim them before posting publicly.

See [docs/NETWORKING_AND_BRIDGES.md](docs/NETWORKING_AND_BRIDGES.md) for the complete port and bridge reference, and [docs/ARCHITECTURE.md § Security model](docs/ARCHITECTURE.md#security-model) for how these pieces fit together.

---

## Reporting a vulnerability

If you discover a security vulnerability in Open WSA Next, please report it **privately** using [GitHub Security Advisories](https://github.com/Open-Source-WSA/Open-WSA-Next/security/advisories/new). **Do not open a public issue** for a sensitive vulnerability.

Please include:

- Affected version and package variant (for example `v2.3.0 GMS-Magisk`)
- A clear description of the vulnerability and its impact
- Steps to reproduce, a proof of concept, or relevant logs
- Any suggested mitigation

We will acknowledge reports as soon as possible and coordinate disclosure with you. Please give us a reasonable opportunity to investigate and release a fix before public disclosure.

**What to expect after you report:**

| Stage | What happens |
| :--- | :--- |
| **Acknowledgement** | The report is received privately through GitHub Security Advisories and reviewed by the maintainer |
| **Triage** | We confirm the affected versions, reproduce the issue, and agree on severity and scope with you |
| **Fix** | A fix is prepared in a private fork or advisory branch when appropriate |
| **Release** | The fix ships in a new build; the release notes describe the impact without exposing users before they can update |
| **Credit** | We are happy to credit reporters in the advisory unless you prefer to remain anonymous |

**Please do not:**

- Open a public issue, discussion, or pull request that describes an exploitable flaw.
- Post proof-of-concept code or exploit details publicly before a fix is available.
- Test against systems you do not own or have permission to test.

---

## Scope

**In scope:** the Windows host binaries and installer in this repository, the Android guest integration components, the recovery and flashing path, the default network isolation configuration, and release signing/packaging.

**Out of scope:** vulnerabilities in third-party components (report them upstream to the relevant project), issues that require an already-compromised host, and social engineering.

**Examples of in-scope reports:**

- A way for an Android app to bypass the default WFP isolation and reach the host or LAN without the user enabling **Local network access**.
- A path where a crafted `openwsa-rom-v1` package or boot image passes verification but writes outside the intended partitions.
- A way to make `OpenWsaRecovery.exe` accept commands from a non-loopback interface.
- A vulnerability in the `HostBluetoothBridge` / `HostWifiBridge` JSON-RPC handling reachable from the guest.
- A flaw in the installer or package registration that lets an unprivileged user influence what gets registered or trusted.

**Examples of out-of-scope reports:**

- An app refusing to run in a VM (Play Integrity, anti-emulator, banking checks) — a virtualization limitation, not a vulnerability in Open WSA Next.
- Missing security headers on the static documentation site (`docs/`), which hosts no user data and no login.
- Issues that require the attacker to already have administrator rights on the host.

---

## Disclosure policy

- We follow **coordinated disclosure**. We ask for a reasonable window to investigate and ship a fix before public details are shared.
- If a report is declined as out of scope or not a vulnerability, we will explain why.
- Once a fix is released, we may publish a GitHub Security Advisory with the affected versions, fixed version, and credit (if desired).
- The v2.3.0 baseline is the supported version for security fixes at this time; older archives should be updated.

---

## Hardening checklist for users

- [ ] Verify the SHA-256 of every archive against `SHA256SUMS.txt` before extracting.
- [ ] Check that host binaries report `Valid` with signer thumbprint `BA9CDD33F937F4DC41C05C72512557AAD21499E6`.
- [ ] Keep **Local network access** off unless an app truly needs it; restart the VM after toggling it.
- [ ] Do not forward ADB (`58526`), fastboot (`5554`), or bridge port `58532` to untrusted networks.
- [ ] Install APKs only from sources you trust, as you would on a phone.
- [ ] Do not expose the shared folder (`/sdcard/Windows`) to untrusted apps; it maps your Windows user folder.
- [ ] Stop Open WSA Next before copying `userdata.vhdx` for backup, and store backups securely.
- [ ] Read logs and redact personal information before posting them in issues.
- [ ] Remove the trusted certificate and delete the extracted folder when uninstalling for good. See [docs/INSTALLATION.md § Clean uninstall](docs/INSTALLATION.md#clean-uninstall).

---

## Related documents

- [Installation § Verify the signature](docs/INSTALLATION.md#verify-the-signature)
- [Networking and bridges](docs/NETWORKING_AND_BRIDGES.md)
- [Architecture § Security model](docs/ARCHITECTURE.md#security-model)
- [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)
- [NOTICE](NOTICE)
- [PTPDA](docs/PTPDA.md) — the documentation architecture every project Markdown file follows
