# Firmware manifests on this site

Manifests are served from `/firmware/<manifest>.json` on this origin. The
index of record is `firmware/README.md` in the antflash32 repo; this folder
mirrors it.

Every manifest here currently ships with `"stub": true` and an empty
`parts` list: no binary is seated yet. The flasher refuses stubs visibly
and never writes one.

## Seating the first live package

1. Build the binary in the house build pipeline (Ant Pod Firmware first:
   `esp32-ant-esp32s3.json`, then `esp32-ant-esp32.json`).
2. Place the binary next to its manifest, e.g. `firmware/esp32-ant-esp32s3.bin`
   (merged single-file image for ESP-IDF v4+, per esp-web-tools).
3. Edit the manifest: set `"stub": false`, set the real `version`, and list
   `parts` with `path` and `offset` for the build's `chipFamily`.
4. Seat the license text and attribution with the binary. GPL entries carry
   the corresponding-source offer. A binary without its license text is a
   catalog defect, not a shortcut.
5. Run the house verify-flash plan on real hardware before recommending the
   package. Cataloged is not bench-verified.
6. Redeploy. The install button on the catalog card activates on its own —
   the page checks the manifest on load and only refuses while unseated.

Super Library manifests (62 across 14 projects) seat the same way, one
project at a time, per each project's terms.
