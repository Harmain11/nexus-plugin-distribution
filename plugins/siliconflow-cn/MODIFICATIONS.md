# Modifications

This package is derived from an earlier plugin (its version 0.2.1) that is
licensed under the Apache License, Version 2.0, and was modified by Nexus Studio.
It is distributed under the same licence (see `LICENSE`).

Changes made by Nexus Studio:

- The plugin manifest is `.nexus-studio-plugin/plugin.json`; its API range is
  declared under `engines["nexus-studio-api"]` and its `$schema` names the Nexus
  Studio schema.
- The plugin id, settings and tool names are unchanged; the version number changed.
- Product-name text was changed to Nexus Studio.
- `package.json` no longer lists `scripts.check` and `scripts.pack`, which ran the previous plugin CLI.
- `package.json` no longer lists the development dependency on the previous plugin CLI (no registry package is named in its place).
- Added `LICENSE`, the upstream repository's root `LICENSE` (Apache-2.0) unchanged: the upstream package had none.
- Added `assets/NOTICE.md`, the MIT notice for the LobeHub icon in `assets/icon.svg`.
- Version 0.3.1 (2026-12-10): the package is named `@nexus-studio/siliconflow-cn` and marked
  `"private": true`, as it ships as a signed release and not through npm;
  the README names the new package name.
  This notice was reworded. The plugin's behaviour is unchanged.

Files changed, added or removed by Nexus Studio:

- `.nexus-studio-plugin/plugin.json` (moved from the earlier manifest folder)
- `LICENSE` (added)
- `README.md`
- `assets/NOTICE.md` (added)
- `locales/en.json`
- `locales/zh-CN.json`
- `media/adapter.js`
- `package.json`

`LICENSE` and the notices that came with the plugin (`NOTICE.md`, `assets/NOTICE.md`,
`assets/LICENSE`, `dist/THIRD-PARTY-NOTICES.txt`, where present) are unchanged,
apart from the files listed above.
