Open WSA Next v2.3.0 Startup Hotfix Patch 1
==========================================

GitHub: https://github.com/Open-Source-WSA/Open-WSA-Next

What this patch fixes
---------------------
This patch addresses known startup issues in the initial Open WSA Next v2.3.0 archives:

1. Missing writable disks on fresh installs (0x80070002 / LocalCache\userdata.vhdx & metadata.vhdx)
   - Copies the seed userdata.vhdx and metadata.vhdx into LocalCache if they are missing.
2. 0xC0350005 (ERROR_HV_INVALID_PARAMETER) on AMD and some Intel CPUs
   - Replaces WsaService.exe with the fixed signed build that no longer enables Intel-only
     EnablePerfmonPmu / EnablePerfmonLbr parameters, and ensures the seed VHDX files exist.
3. Hyper-V / vmcompute / hns service or COM registration issues and conflicts
   - Checks Virtual Machine Platform and Hyper-V components; updates older VMware
     installations that do not support Hyper-V coexistence.

How to use
----------
Option A (recommended; fixes both 0x80070002 and 0xC0350005)
  1. Extract OpenWSA-v2.3.0-Hotfix-Patch1.zip to a folder.
  2. Double-click Run-Hotfix.cmd and confirm the administrator prompt.
  3. Launch Open WSA Next again. Existing user data is not overwritten.

Option B (fix 0x80070002 only; does not replace any executable)
  - Run the text-only script from an elevated PowerShell prompt:
      powershell -ExecutionPolicy Bypass -File .\Fix-OpenWsa-Startup.ps1

Still having issues?
--------------------
Run Collect-OpenWsa-Diag.ps1. It produces OpenWsa_Diag_Report.txt with CPU, GPU, memory,
Hyper-V state, and other environment details. Attach the report to a GitHub issue:
https://github.com/Open-Source-WSA/Open-WSA-Next/issues
