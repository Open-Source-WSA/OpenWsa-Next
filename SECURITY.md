# Security and code signing policy

**OpenWsa Next ships signed binaries, runs Android isolated from your LAN by default, and welcomes private vulnerability reports.** This page explains how to verify what you download, what the default security posture is, and how to report a problem responsibly.

## Official code signing certificate

All official OpenWsa Next `v2.3.0` Windows host binaries — `WsaClient.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaMediaProxy.exe`, `WsaService.exe`, `OpenWsaSettings.exe`, `OpenWsaRecovery.exe`, `gfxstream_backend.dll`, `WsaProxy.dll` — are Authenticode-signed and RFC3161-timestamped:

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

### Verifying downloads

**1. Verify the ZIP SHA-256** against `SHA256SUMS.txt` published in [GitHub Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases):

```powershell
Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt | Select-String "GMS-x64.zip"
```

The two hashes must match (case-insensitive). If they do not, delete the file and download again.

**2. Verify binary signatures** after running `Run-Install.cmd`:

```powershell
Get-AuthenticodeSignature .\OpenWsaSettings\OpenWsaSettings.exe |
  Format-List Status, SignerCertificate, TimeStamperCertificate
```

Expected: `Status : Valid` and `SignerCertificate.Thumbprint : BA9CDD33F937F4DC41C05C72512557AAD21499E6`.

> [!NOTE]
> Self-built binaries use a different certificate and will not match this thumbprint. Builds signed with your own certificate are expected to show their own signer.

## Network isolation by default

OpenWsa Next enables **Windows Filtering Platform (WFP) firewall isolation** by default (`Local network access = Off`):

- Android apps **can access the public internet**.
- **Unsolicited traffic between Android and the Windows host or LAN private ranges** (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) is **blocked at the kernel level**, except DNS (`:53`) and OpenWsa's internal SystemUI host bridge (`:58532`).
- Users who need LAN access can toggle **Advanced settings → Bridging & sharing → Local network access**. Turn it off again when finished.

**Other security properties:**

- **Loopback-only management ports** — ADB (`127.0.0.1:58526`), fastbootd (`5554`), and the internal SystemUI bridge (`58532`) are not exposed to the network by default.
- **Read-only Wi-Fi bridge** — `HostWifiBridge` uses read-only APIs and never disables or modifies host network adapters.
- **Opt-in extras** — Google services only exist in GMS packages; root only exists in Magisk packages; LAN access is a switch you control.
- **Signed releases** — official host binaries are Authenticode-signed and timestamped. Private keys are never committed to the repository.
- **No proprietary binaries in Git** — the source tree contains only source code and documentation.

See [Networking and bridges](docs/NETWORKING_AND_BRIDGES.md) for the complete port and bridge reference.

## Reporting a vulnerability

If you discover a security vulnerability in OpenWsa Next, please report it **privately** using [GitHub Security Advisories](https://github.com/Open-Source-WSA/OpenWsa-Next/security/advisories/new). **Do not open a public issue** for a sensitive vulnerability.

Please include:

- Affected version and package variant (for example `v2.3.0 GMS-Magisk`)
- A clear description of the vulnerability and its impact
- Steps to reproduce, a proof of concept, or relevant logs
- Any suggested mitigation

We will acknowledge reports as soon as possible and coordinate disclosure with you. Please give us a reasonable opportunity to investigate and release a fix before public disclosure.

## Scope

**In scope:** the Windows host binaries and installer in this repository, the Android guest integration components, the recovery and flashing path, the default network isolation configuration, and release signing/packaging.

**Out of scope:** vulnerabilities in third-party components (report them upstream to the relevant project), issues that require an already-compromised host, and social engineering.

## Related documents

- [Installation § Verify the signature](docs/INSTALLATION.md#verify-the-signature)
- [Networking and bridges](docs/NETWORKING_AND_BRIDGES.md)
- [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)
- [NOTICE](NOTICE)
