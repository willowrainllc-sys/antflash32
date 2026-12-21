# Firmware Stub Seating Checklist

How every cataloged-but-not-yet-live package in the AntFlash 32 firmware
catalog gets seated, and what still stands between each stub and a live,
bench-verified flash.

- Index of record: `firmware/README.md`. If this checklist and the index
  disagree, the index wins and this file gets fixed.
- Catalog size: **79 manifests — 5 house + 12 Bit Pirate + 62 Super
  Library** (14 open-source projects).
- Status words carry the index meanings exactly: **live slot** (manifest
  wired, binary seats from the house build pipeline) and **stub**
  (cataloged, no binary seated; the flasher visibly labels stubs and
  refuses to write them).
- Where the index does not state a fact, this checklist says
  **"not stated in index"** rather than guessing. Filling those cells is
  part of seating work.

## How a stub seats

A stub becomes a live, recommendable package only when every step below
is done, in this order:

1. **Binary sourced and hash-recorded.** House packages build at the
   house build seat. Bit Pirate seats the per-board build (one binary
   per board, every mode inside). Super Library seats the project's
   confirmed upstream release binary. Record the binary's hash with the
   seating change.
2. **License text and attribution attached.** A stub seats only with
   its license text and attribution, per the project's terms. Seating a
   binary without its license text is a catalog defect, not a shortcut.
   GPL-family entries also carry the corresponding-source offer (see
   the source-offer column).
3. **Manifest seated.** The manifest carries `name`, `version`, and
   `builds[]` with `chipFamily` and `parts[]` (`path`, `offset`). The
   `"stub": true` flag comes off only after the binary is seated with
   its license and attribution — never before.
4. **Naming law checked.** The package's display name is identical on
   its library card, in the manifest's `name` field, and in the
   AntFlash 32 app list. Any surface that disagrees with the index is
   wrong and gets fixed to match.
5. **Bench-verified on real hardware.** Cataloged is not
   bench-verified. The first flash runs on a bench board of the target
   chip family through the AntFlash Web Serial protocol: chip family
   read from the silicon, guard matched against the manifest builds,
   parts written at their offsets, boot confirmed over the same serial
   session. A package earns a flash recommendation only after this
   verify-flash run passes on real hardware.
6. **Index and catalog updated.** The package's line in
   `firmware/README.md` moves from stub to live, and any skill or
   catalog text that described it as a stub is updated in the same
   change.

Until step 6 lands, the flasher keeps refusing the package, visibly.
The flasher loads manifests from the house catalog only — never from
third-party flasher sites.

## House packages (Willow Rain Company LLC)

| Package | Manifest(s) | Chip family | License | Source-offer requirement | Binary status | License-text status | Bench verification | Seating steps remaining | Owner seat |
|---|---|---|---|---|---|---|---|---|---|
| Ant Pod Firmware | `esp32-ant-esp32s3.json`, `esp32-ant-esp32.json` | S3, ESP32 | House (Willow Rain Company LLC) | None stated in index | Live slot — binary seats from the house build pipeline | Not stated in index | Not stated in index | None for seating; record bench-verification evidence in the index | House build seat |
| ANT_3SP Packages | `esp32-ant-esp32c5.json` | C5 | House (Willow Rain Company LLC) | None stated in index | Stub — no C5 binary until the house build seat produces it | Not stated in index | Not bench-verified | Produce C5 binary at the build seat; hash-record; seat manifest and drop the stub flag; naming-law check; bench-verify on a C5 board (ANT_3SP pod target); update index line to live | House build seat (binary), bench (verify) |
| Anthony ASI Pod | `anthony-asi-pod-esp32s3.json` | S3 | House (Willow Rain Company LLC) | None stated in index | Stub — binary not yet published | Not stated in index | Not bench-verified | Build from the ESP32-ANT package and hash-record; seat binary with license and attribution; drop stub flag; first flash verified on a bench S3; update index line from stub to live | House build seat (ESP32-ANT build), bench (verify) |
| Sensor Starter Pack | `sensor-starter-pack-esp32s3.json` | S3 | House (Willow Rain Company LLC) | None stated in index | Stub | Not stated in index | Not bench-verified | Target spec and package contents are not stated in index — confirm the sensor set and build source first; then build, hash-record, seat with license and attribution, drop stub flag, bench-verify on S3, update index | Not stated in index |

## ESP32 Bit Pirate (MIT — geo-tp and contributors)

One firmware build per board, every mode inside; the flagship and each
package entry seat the same per-board binary. All 12 manifests are stub
until the binaries seat with the MIT license text and attribution.

| Package | Manifests | Chip family | License | Source-offer requirement | Binary status | License-text status | Bench verification | Seating steps remaining | Owner seat |
|---|---|---|---|---|---|---|---|---|---|
| ESP32 Bit Pirate (flagship) | `bit-pirate-esp32s3.json`, `bit-pirate-esp32c6.json` | S3, C6 | MIT | None — MIT requires license text and attribution | Stub | Not seated — MIT text and attribution attach at seating | Not bench-verified | Seat per-board S3 and C6 binaries with MIT text and attribution; drop stub flags; naming-law check; bench-verify each board build; update index | Not stated in index |
| Bit Pirate Bus Interface | `bit-pirate-bus-esp32s3.json`, `bit-pirate-bus-esp32c6.json` | S3, C6 | MIT | None — MIT requires license text and attribution | Stub | Not seated — MIT text and attribution attach at seating | Not bench-verified | Same per-board binaries as the flagship; seat manifests with MIT text and attribution; drop stub flags; bench-verify; update index | Not stated in index |
| Bit Pirate — Wireless | `bit-pirate-wireless-esp32s3.json`, `bit-pirate-wireless-esp32c6.json` | S3, C6 | MIT | None — MIT requires license text and attribution | Stub | Not seated — MIT text and attribution attach at seating | Not bench-verified | Same per-board binaries as the flagship; seat manifests with MIT text and attribution; drop stub flags; bench-verify; update index | Not stated in index |
| Bit Pirate — Modules & Chips | `bit-pirate-modules-esp32s3.json`, `bit-pirate-modules-esp32c6.json` | S3, C6 | MIT | None — MIT requires license text and attribution | Stub | Not seated — MIT text and attribution attach at seating | Not bench-verified | Same per-board binaries as the flagship; seat manifests with MIT text and attribution; drop stub flags; bench-verify; update index | Not stated in index |
| Bit Pirate — Web Tools | `bit-pirate-webtools-esp32s3.json`, `bit-pirate-webtools-esp32c6.json` | S3, C6 | MIT | None — MIT requires license text and attribution | Stub | Not seated — MIT text and attribution attach at seating | Not bench-verified | Same per-board binaries as the flagship; seat manifests with MIT text and attribution; drop stub flags; bench-verify; update index | Not stated in index |
| Bit Pirate — Automation | `bit-pirate-automation-esp32s3.json`, `bit-pirate-automation-esp32c6.json` | S3, C6 | MIT | None — MIT requires license text and attribution | Stub | Not seated — MIT text and attribution attach at seating | Not bench-verified | Same per-board binaries as the flagship; seat manifests with MIT text and attribution; drop stub flags; bench-verify; update index | Not stated in index |

## Super Library (open-source ESP32 firmware)

62 manifests across 14 projects, cataloged from repo evidence — license
read from each project, release binaries confirmed upstream. Every
manifest is a stub; binaries activate only when seated per each
project's terms. GPL entries carry the corresponding-source offer.
Cataloged is not bench-verified. Per-project manifest filenames and
counts are not stated in the index.

| Project | Chip families | License | Source-offer requirement | Binary status | License-text status | Bench verification | Seating steps remaining | Owner seat |
|---|---|---|---|---|---|---|---|---|---|
| ESPHome | ESP32 / S3 / C3 / C6 | GPL-3.0 | Yes — corresponding-source offer | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries per GPL-3.0 terms with license text, attribution, and source offer; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| Tasmota | ESP32 / C2 / C3 / C5 / C6 / P4 / S2 / S3 | GPL-3.0 | Yes — corresponding-source offer | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries per GPL-3.0 terms with license text, attribution, and source offer; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| ESPEasy | ESP32 / S2 / S3 / C3 / C6 / C2 | GPL-3.0+ | Yes — corresponding-source offer | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries per GPL-3.0+ terms with license text, attribution, and source offer; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| OpenMQTTGateway | ESP32 / C3 / S3 | GPL-3.0 | Yes — corresponding-source offer | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries per GPL-3.0 terms with license text, attribution, and source offer; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| WLED | ESP32 / S2 / S3 / C3 | EUPL-1.2 | Not stated in index — confirm EUPL-1.2 source terms at seating | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Confirm EUPL-1.2 source-availability terms; seat upstream release binaries with license text and attribution; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| Retro-Go | ESP32 / S2 / S3 | GPL-2.0 | Yes — corresponding-source offer | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries per GPL-2.0 terms with license text, attribution, and source offer; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| FujiNet | ESP32 / S3 | GPL-3.0 | Yes — corresponding-source offer | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries per GPL-3.0 terms with license text, attribution, and source offer; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| CrossPoint Reader | C3 / S3 | MIT | None — MIT requires license text and attribution | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries with MIT text and attribution; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| Meshtastic | ESP32 / S3 / C3 / C6 | GPL-3.0 | Yes — corresponding-source offer | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries per GPL-3.0 terms with license text, attribution, and source offer; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| ExpressLRS | ESP32 / C3 | GPL-3.0 | Yes — corresponding-source offer | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries per GPL-3.0 terms with license text, attribution, and source offer; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| MicroPython | ESP32 / C2 / C3 / C5 / C6 / S2 / S3 / P4 | MIT | None — MIT requires license text and attribution | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries with MIT text and attribution; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| CircuitPython | ESP32 / S2 / S3 / C3 | MIT | None — MIT requires license text and attribution | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries with MIT text and attribution; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| ESP-AT | ESP32 / S2 / C2 / C3 / C6 / C5 | Espressif MIT | None stated in index — license text and attribution per Espressif MIT terms | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries with license text and attribution; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |
| XiaoZhi AI Chatbot | ESP32 / C3 / C5 / C6 / S3 / P4 | MIT | None — MIT requires license text and attribution | Stub (release binaries confirmed upstream) | License recorded in index; text attachment not stated in index | Not bench-verified | Seat upstream release binaries with MIT text and attribution; drop stub flags; naming-law check; bench-verify per chip family; update index | Not stated in index |

## Recommended seating order

1. **Anthony ASI Pod (S3)** — the house flagship pod. Its skill already
   carries the target spec and a publish seating checklist, so seating
   is a one-step event the moment the ESP32-ANT build publishes.
2. **ESP32 Bit Pirate flagship (S3 + C6)** — MIT is the simplest license
   path in the catalog, and the flagship plus every package entry seat
   the same per-board binary, so one seating pattern unlocks all 12
   Bit Pirate manifests.
3. **ANT_3SP Packages (C5)** — the pod hardware and skill already
   exist; the only blocker named in the index is the house build seat
   producing the C5 binary. Seating it completes the house pod line.
4. **MicroPython (MIT)** — the broadest chip coverage of any MIT Super
   Library project (8 families). Seating it proves the Super Library
   pattern — upstream binary, MIT text, attribution, bench verify —
   without GPL source-offer work in the critical path.
5. **ESPHome (GPL-3.0)** — the first GPL seat establishes the
   corresponding-source offer pattern that the other eight GPL-family
   projects reuse, on a four-chip bench matrix instead of Tasmota's
   eight.

Sensor Starter Pack waits until its target spec exists — the index
names the package but not its contents or build source, and there is
no skill folder for it yet.
