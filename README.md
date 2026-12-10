# Nexus Studio plugin distribution

This repository hosts Nexus Studio's signed plugin releases. The catalog is `v2/index.json`, which names a digest-named index file in `v2/`. Each entry lists one release zip under `packages/`, with its size, SHA-256 digest and an Ed25519 signature by the Nexus Studio market key. Nexus Studio installs a release only when its bytes match the digest and the signature verifies. Catalog icons are in `v2/assets/`, named by their SHA-256 digest.

The plugins are licensed under the Apache License 2.0. They are modified versions of the upstream OhMyGame plugins, and each package includes its `LICENSE` and a `MODIFICATIONS.md` that lists the changes. The upstream licence texts are also in `licenses/`.

Older files from earlier catalogs are kept in this repository, but the current catalog does not list them.
