# Modifications

This package is derived from an earlier plugin (its version 0.1.0) that is
licensed under the Apache License, Version 2.0, and was modified by Nexus Studio.
It is distributed under the same licence (see `LICENSE`).
Its `dist/` folder is the earlier plugin's own build, changed only as listed below.

Changes made by Nexus Studio:

- The plugin manifest is `.nexus-studio-plugin/plugin.json`; its API range is
  declared under `engines["nexus-studio-api"]` and its `$schema` names the Nexus
  Studio schema.
- The plugin id, settings and tool names are unchanged; the version number changed.
- Product-name text was changed to Nexus Studio.
- **Icon replaced.** `assets/icon.svg` is now a neutral icon drawn by Nexus Studio
  for this package: a speech bubble, white on a plain grey rounded square. It is
  original artwork under this package's Apache-2.0 licence and uses no brand shape
  or colour. It replaces the Feishu logo (taken from the Feishu website, no licence stated);
  the files that came with that logo are no longer included: `assets/icon.png`, `assets/NOTICE.md`.
  The manifest now points to `./assets/icon.svg`.
- The Feishu app-registration link now names `nexus-studio` as its source (`dist/index.mjs`), and the bot preset and texts name Nexus Studio.
- The README no longer links to the previous app's releases.
- Added `LICENSE`, the upstream repository's root `LICENSE` (Apache-2.0) unchanged: the upstream package had none.
- Version 0.2.1 (2026-12-10): the package is named `@nexus-studio/feishu` and marked
  `"private": true`, as it ships as a signed release and not through npm.
  This notice was reworded. The plugin's behaviour is unchanged.

Files changed, added or removed by Nexus Studio:

- `.nexus-studio-plugin/plugin.json` (moved from the earlier manifest folder)
- `LICENSE` (added)
- `README.md`
- `assets/NOTICE.md` (removed)
- `assets/icon.png` (removed)
- `assets/icon.svg` (added)
- `dist/index.mjs`
- `locales/en.json`
- `locales/zh-CN.json`
- `package.json`

`LICENSE` and the notices that came with the plugin (`NOTICE.md`, `assets/NOTICE.md`,
`assets/LICENSE`, `dist/THIRD-PARTY-NOTICES.txt`, where present) are unchanged,
apart from the files listed above.
