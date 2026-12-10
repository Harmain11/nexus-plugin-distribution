# Modifications

This package is derived from an earlier plugin (its version 0.1.0) that is
licensed under the Apache License, Version 2.0, and was modified by Nexus Studio.
It is distributed under the same licence (see `LICENSE`).

Changes made by Nexus Studio:

- The plugin manifest is `.nexus-studio-plugin/plugin.json`; its API range is
  declared under `engines["nexus-studio-api"]` and its `$schema` names the Nexus
  Studio schema.
- The plugin id, settings and tool names are unchanged; the version number changed.
- Product-name text was changed to Nexus Studio.
- **Icon replaced.** `assets/icon.svg` is now a neutral icon drawn by Nexus Studio
  for this package: an upload arrow over a tray, white on a plain grey rounded square. It is
  original artwork under this package's Apache-2.0 licence and uses no brand shape
  or colour. It replaces the TapTap app artwork (TapTap brand-resource terms);
  the files that came with that logo are no longer included: `assets/NOTICE.md`.
- The panel loads the app UI from `/_nexus-studio/`. Upload packages are written under the project's `.nexus-studio/local/taptap/` (the app's local folder), and the README and skill say so.
- The README's development section, which described the upstream repository's own release process and test setup, was shortened.
- `docs/panel.png` and `docs/versions.png`: only the 32 × 32 brand slot in the panel header (at 24,24) was repainted with the new icon; every other pixel is unchanged.
- Version 0.2.1 (2026-12-10): the package is named `@nexus-studio/taptap` and marked
  `"private": true`, as it ships as a signed release and not through npm;
  the README names the new package name.
  This notice was reworded. The plugin's behaviour is unchanged.

Files changed, added or removed by Nexus Studio:

- `.nexus-studio-plugin/plugin.json` (moved from the earlier manifest folder)
- `README.md`
- `assets/NOTICE.md` (removed)
- `assets/icon.svg` (replaced)
- `docs/panel.png`
- `docs/versions.png`
- `native/service.mjs`
- `package.json`
- `panel/index.html`
- `panel/main.js`
- `skills/taptap-h5-publish/SKILL.md`

`LICENSE` and the notices that came with the plugin (`NOTICE.md`, `assets/NOTICE.md`,
`assets/LICENSE`, `dist/THIRD-PARTY-NOTICES.txt`, where present) are unchanged,
apart from the files listed above.
