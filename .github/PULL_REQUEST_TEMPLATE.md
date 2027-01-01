## Summary

<p align="center">
  <img src="https://raw.githubusercontent.com/Open-Source-WSA/Open-WSA-Next/main/docs/assets/logo-animated.svg" width="72" height="72" alt="Open WSA Next logo" />
</p>

<!-- What does this PR change, and why? Link the related issue if there is one (e.g. "Fixes #123"). -->

## Type of change

- [ ] Bug fix
- [ ] New feature or integration
- [ ] Documentation or translation
- [ ] Graphics / display
- [ ] Build, packaging, or release tooling

## How it was tested

<!-- Describe the setup and steps. Include live test notes, screenshots, or log snippets for UI, rendering, input, audio, networking, or VM lifecycle changes. -->

- **Open WSA Next version / variant:**
- **Windows build:**
- **GPU / driver:**
- **Test steps and result:**

## Checklist

- [ ] Builds cleanly on Windows 11 x64 (`Release|x64`) with zero errors or warnings
- [ ] Tested live on Open WSA Next (screenshot or log snippet attached if UI/rendering related)
- [ ] If adding or modifying UI text, updated `src/Common/OpenWsaI18n.cpp` across all supported languages and passed `--i18n-selftest`
- [ ] If changing graphics or display code, ran the validation checklist in `docs/GPU_COMPATIBILITY_PLAN.md`
- [ ] Documentation updated in English first following [PTPDA](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/docs/PTPDA.md) (and translations refreshed where practical)
- [ ] No private keys (`.pfx`, `.key`), large disk images (`.vhdx`, `.img`, `.apk`), or build outputs (`bin/`, `obj/`) committed
- [ ] Followed the [Code of Conduct](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CODE_OF_CONDUCT.md) and [Contributing guide](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/CONTRIBUTING.md)

> **Security issues:** do not open a public PR or issue — report privately per [SECURITY.md](https://github.com/Open-Source-WSA/Open-WSA-Next/blob/main/SECURITY.md).
