---
name: sensor-starter-pack
description: "The ESP32-S3 sensor package in the house firmware catalog. Stub: no binary seated yet; skill covers the target spec, seating checklist, and open questions."
---

# Sensor Starter Pack

The ESP32-S3 sensor package in the house firmware catalog — the starter
sensing build for house pods and benches, cataloged as manifest
`sensor-starter-pack-esp32s3.json` in `firmware/README.md`.

## Compatibility

- Hardware: ESP32-S3 carrier (see the Flash ESP32-S3 skill for seating a
  board).
- Catalog status: **stub.** The firmware index lists Sensor Starter Pack
  as a stub — cataloged, no binary seated yet. The flasher visibly labels
  it and refuses to write it.
- Verification status: **bench-unverified.** No binary exists to verify;
  nothing in this skill has been run on hardware.
- Sensors: the index does not state a sensor list. This skill names none
  until the team confirms one (see Open questions).

## Setup

### Target spec

- A starter sensing package for ESP32-S3 house builds: the sensing side
  of the house pod pattern, where the pod senses and bridges and the
  thinking stays on the brain side (see the ANT_3SP pod skill for pod
  law).
- The sensor set, bus wiring, and reporting shape are confirmed by the
  team at seating time. They are not assumed here, because the index
  does not state them.

### Seating checklist

1. The team confirms the sensor list, bus assumptions, build source
   seat, and bench owner (Open questions below).
2. Binary built from the confirmed source and hash-recorded.
3. Binary seated with its license text and attribution; the
   `sensor-starter-pack-esp32s3.json` stub flag is dropped only after
   the binary is seated.
4. Naming check: the display name is identical on the library card, in
   the manifest `name` field, and in the app list.
5. First flash verified on a bench ESP32-S3 through the AntFlash Web
   Serial protocol — chip-family guard, write, boot verification — with
   the confirmed sensors attached.
6. Catalog line updated from stub to live in `firmware/README.md`, and
   this skill's status lines updated to match.

## Safety

- A stub is a promise, not a product: nothing in this skill claims the
  pack senses anything until the seating checklist is complete and the
  build is bench-verified.
- Cataloged is not bench-verified. Do not recommend flashing this
  package while it is a stub; the flasher refuses it by design.
- Own hardware, own bench only: sensor wiring and testing happen on
  boards and networks the author runs.
- Seating a binary without its license text is a catalog defect, not a
  shortcut.
- Credentials seat on the build machine only, never in this repo.

## Supported operations

Today, while the package is a stub:

- Catalog inspection: confirm the stub status, manifest name, and chip
  family in `firmware/README.md` and the Firmware library skill.
- Seating preparation: work the checklist and open questions above.

Pending seating — not available until the binary seats and bench
verification passes:

- Flashing the pack to an ESP32-S3 through the Web Serial protocol.
- Sensor bring-up and readings on the team-confirmed sensor set.
- Reporting sensing results to the house brains in the pod pattern.

## Open questions for the team

1. Which sensors are in the pack? The index names none.
2. Bus assumptions: I2C addresses, bus speed, pull-ups, and pin map — or
   a different bus per sensor?
3. Build source: which seat produces the binary, and from what source
   tree?
4. Bench owner: who runs the first-flash verification, and on which
   ESP32-S3 board?
5. Reporting shape: how do readings reach the brains — a gateway client
   like the pod builds, or a simpler local report?
