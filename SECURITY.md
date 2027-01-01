# Security and code signing policy

## Official code signing certificate

All official OpenWsa Next `v2.3.0` Windows host binaries (`WsaClient.exe`, `OpenWsaDeviceHost.exe`, `OpenWsaMediaProxy.exe`, `WsaService.exe`, `OpenWsaSettings.exe`, `OpenWsaRecovery.exe`, `gfxstream_backend.dll`, `WsaProxy.dll`) are Authenticode-signed and RFC3161-timestamped:

- **Subject**: `CN=OpenWsa`
- **Algorithm**: RSA-4096 / SHA-256
- **SHA-1 Thumbprint**: `BA9CDD33F937F4DC41C05C72512557AAD21499E6`
- **Valid Until**: `2031-11-29`
- **Timestamp Authority**: DigiCert SHA256 RSA4096 Timestamp Responder (RFC3161)

### Verifying downloads

1. **Verify the ZIP SHA-256** against `SHA256SUMS.txt` published in [GitHub Releases](https://github.com/Open-Source-WSA/OpenWsa-Next/releases):

   ```powershell
   Get-FileHash .\OpenWSA-v2.3.0-GMS-x64.zip -Algorithm SHA256
   ```

2. **Verify binary signatures** after running `Run-Install.cmd`:

   ```powershell
   Get-AuthenticodeSignature .\OpenWsaSettings\OpenWsaSettings.exe |
     Format-List Status, SignerCertificate, TimeStamperCertificate
   ```

   Expected: `Status : Valid` and `SignerCertificate.Thumbprint : BA9CDD33F937F4DC41C05C72512557AAD21499E6`.

## Network isolation by default

OpenWsa Next enables **Windows Filtering Platform (WFP) firewall isolation** by default (`Local network access = Off`):

- Android apps can access the public internet.
- Unsolicited traffic between Android and the Windows host or LAN private ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) is blocked at the kernel level, except DNS (`:53`) and OpenWsa's internal SystemUI host bridge (`:58532`).
- Users who need LAN access can toggle **Advanced settings → Bridging & sharing → Local network access**.

## Reporting a vulnerability

If you discover a security vulnerability in OpenWsa Next, please report it privately using [GitHub Security Advisories](https://github.com/Open-Source-WSA/OpenWsa-Next/security/advisories/new). Do not open a public issue for sensitive vulnerabilities.

Please include:

- Affected version and package variant
- A description of the vulnerability and its impact
- Steps to reproduce, proof-of-concept, or relevant logs
- Any suggested mitigation

We will acknowledge reports as soon as possible and coordinate disclosure with you.
