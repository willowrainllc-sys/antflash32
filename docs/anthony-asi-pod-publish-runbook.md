# Anthony ASI Pod — Publish Runbook

Status at writing: **binary not yet published.** The Anthony ASI Pod
manifest (`anthony-asi-pod-esp32s3.json`) is a labeled stub in the
firmware catalog, and the flasher refuses it. This runbook turns the
seating checklist in `skills/anthony-asi-pod/SKILL.md` into an ordered
publish path, so the publish is a one-step event when the ESP32-ANT
build seat produces the binary. Nothing in this document claims the
build exists until every step below is complete: a stub is a promise,
not a product.

Sources this runbook is grounded in: `skills/anthony-asi-pod/SKILL.md`
(target spec and seating checklist), `skills/antflash-web-serial/SKILL.md`
(manifest shape, chip guard, stub refusal, boot verification),
`skills/ant-3sp-pod/SKILL.md` (gateway registration and credential
pattern), and `firmware/README.md` (catalog status words and seating
rules). Where a fact is not stated in those sources, it is marked
**DECISION** for the owning seat rather than filled in by guess.

## Roles

| Role | Owns |
|---|---|
| Build seat (ESP32-ANT) | Producing the binary, build provenance, hashes |
| Bench | First flash and verification on a real ESP32-S3 board |
| Reviewer / catalog owner | Manifest and catalog changes, publish sign-off |
| Gateway seat (Anthony ASI) | Gateway endpoint readiness and registration checks |

One person may hold several roles; the sign-offs in the checklist are
still recorded per role.

## Phase 0 — Decisions to close before the build is cut

Close these first; each one blocks a later phase if left open.

1. **DECISION — part layout.** Which binary parts the package ships
   (bootloader, partition table, application, and any data parts) and
   the flash offset of each. The manifest needs `parts[]` with `path`
   and `offset` per part; the offsets come from the ESP32-ANT build,
   not from this runbook.
2. **DECISION — version scheme.** The `version` string the manifest
   carries and how it maps to the ESP32-ANT build (release tag, build
   number, or date). The build seat records the mapping with the hash.
3. **DECISION — license and attribution text.** House packages are
   Willow Rain Company LLC packages, but the catalog index does not
   state the license terms for this package. The catalog owner states
   the license text and attribution line that seat with the binary.
   Per house rules, licenses stay attached and a stub seats only with
   its license text and attribution.
4. **DECISION — gateway configuration.** The Anthony ASI gateway
   endpoint the pod registers with, configured per seat. The endpoint
   and any credentials seat in the git-ignored device config on the
   build machine only — never in this repo, never by email.
5. **DECISION — tailnet seating.** The target spec says tailnet seating
   follows the ANT_3SP pattern where the build supports it. Decide
   whether the S3 build carries a tailnet client; if it does, the pod
   joins as its own node with its own hostname (the ANT_3SP pattern
   uses hostname `ant-3sp` for the C5 pod; the S3 hostname is the
   build seat's call).

## Phase 1 — Build and hash (build seat)

1. Build the Anthony ASI Pod binary from the ESP32-ANT package.
2. Record build provenance with the artifact: source commit or release
   tag, toolchain version, build date, and the version string chosen
   in Phase 0.
3. Compute a SHA-256 hash for every part and for the assembled package.
   Record the hashes in the publish notes that accompany the handoff.
   Hashes are how the bench and the catalog owner prove the binary
   they verified is the binary that shipped.
4. Hand off to the bench and catalog owner: parts, offsets, hashes,
   provenance, license text. No credentials travel with the handoff.

## Phase 2 — Seat the binary and license (catalog owner)

Order matters. The public catalog keeps refusing the package until
Phase 4 completes.

1. Seat the binary parts in the house catalog hosting with the license
   text and attribution attached. The flasher loads manifests from the
   house catalog only, never from third-party flasher sites.
2. Complete the manifest `anthony-asi-pod-esp32s3.json` in the
   standard shape: `name`, `version`, `builds[]` with `chipFamily`
   `esp32s3` and `parts[]` (`path`, `offset`) from Phase 0.
3. Apply the naming law: the display name **Anthony ASI Pod** is
   identical on the library card, in the manifest `name` field, and
   in the AntFlash 32 app list. Any surface that disagrees is wrong
   and gets fixed to match the index.
4. Keep `"stub": true` on the public manifest. The stub flag comes
   off only after the binary is seated with its license and
   attribution **and** the bench pass in Phase 3 is clean. Bench
   verification uses a bench-seat copy of the manifest with the flag
   off, so the public catalog never serves an unverified package.
   **DECISION:** the catalog owner confirms this bench-copy approach
   or names the pre-release route the house prefers.

## Phase 3 — Bench verification (bench)

Run on a real ESP32-S3 board the bench owns, following the Web Serial
protocol end to end. The flash is not done until the boot check
passes.

1. **Load** the bench-seat manifest for the Anthony ASI Pod package.
2. **Connect** over Web Serial (Chromium-based browser) and read the
   chip family from the silicon itself — never from the board label
   or the operator's pick.
3. **Guard** — confirm the silicon reads ESP32-S3 and matches the
   manifest build. No matching build, no write. Also confirm the
   guard refuses the package on a non-S3 board if one is on the bench.
4. **Write** each part at its manifest offset; watch per-part
   progress complete without error.
5. **Verify boot** — reset the target and confirm the boot over the
   same serial session.
6. **First-boot join** — confirm the pod joins the house Wi-Fi at
   first boot, per the target spec.
7. **Tailnet seating (if the build supports it)** — confirm the pod
   joins the tailnet as its own node under its Phase 0 hostname. If
   the tailnet client does not fit the build, the substitution (the
   ANT_3SP pattern falls back to a WireGuard client through a house
   gateway) is reported with compile evidence, never silent.
8. **Gateway registration** — with credentials seated only in the
   git-ignored device config, confirm the pod registers with the
   Anthony ASI gateway: the health endpoint answers, and a chat
   completion round trip returns a brain answer.
9. **Pod law check** — confirm the pod executes a brain-validated
   task and does not act on an unvalidated command. Pod law applies
   in full: senses and bridge on the pod, thinking on the brain side,
   commands validated before the pod acts.
10. **Record evidence** — board model and revision, manifest version,
    part hashes flashed, boot log, gateway check results, and the
    date. **DECISION:** where bench evidence lives (publish PR, issue,
    or bench log) is the reviewer's call; it must be findable from the
    publish PR.

A failed step stops the publish. Fix, rebuild if needed (new hashes),
and restart from the failed phase. An untested or failed step is
labeled as such; a labeled stub beats a confident guess.

## Phase 4 — Publish (catalog owner)

1. Remove `"stub": true` from `anthony-asi-pod-esp32s3.json`. This is
   the moment the flasher starts serving the package.
2. Update the catalog line in `firmware/README.md`: Anthony ASI Pod
   moves from `stub` to `live slot`.
3. Update `skills/anthony-asi-pod/SKILL.md` in the same publish PR:
   the status line no longer says binary not yet published, and
   Supported operations moves from "None until publish" to the
   verified gateway ask/answer and brain-validated edge tasks. Only
   claim operations the bench actually verified.
4. Announce the package with the version, hashes, and bench evidence
   link. The announcement goes out only after steps 1–3 are merged.

## Rollback — re-stub procedure

If a published build misbehaves on house hardware:

1. Set `"stub": true` on the manifest first. The flasher refuses
   stubs visibly and immediately; this is the fastest safe state.
2. Update the `firmware/README.md` line back to `stub` with a short
   reason.
3. Notify the benches and pod seats that the package is re-stubbed;
   pods already running the build keep running until re-flashed —
   **DECISION:** whether a bad build also needs a forced re-flash
   notice depends on the failure mode and is the reviewer's call.
4. Open an issue with the failure evidence. Re-publish restarts at
   Phase 1 with new hashes; a re-stubbed package never silently
   returns to live.

## Pre-publish checklist

| # | Item | Owner role | Done |
|---|---|---|---|
| 1 | Part layout and offsets decided and recorded | Build seat | [ ] |
| 2 | Version scheme decided; provenance recorded | Build seat | [ ] |
| 3 | License text and attribution stated | Catalog owner | [ ] |
| 4 | Binary built from ESP32-ANT; SHA-256 per part and package recorded | Build seat | [ ] |
| 5 | Binary seated in house catalog hosting with license attached | Catalog owner | [ ] |
| 6 | Manifest completed (`esp32s3`, parts, offsets); naming law checked | Catalog owner | [ ] |
| 7 | Public manifest still stubbed during bench phase | Catalog owner | [ ] |
| 8 | Bench flash: guard, write, boot verify all pass on S3 | Bench | [ ] |
| 9 | First-boot Wi-Fi join confirmed | Bench | [ ] |
| 10 | Tailnet seating confirmed or substitution reported with evidence | Bench | [ ] |
| 11 | Gateway health + chat round trip confirmed; credentials only in device config | Bench + gateway seat | [ ] |
| 12 | Pod law check: validated task executes, unvalidated does not | Bench | [ ] |
| 13 | Bench evidence recorded and linked | Bench | [ ] |
| 14 | Stub flag removed; catalog line moved to live slot | Catalog owner | [ ] |
| 15 | Skill status and Supported operations updated to verified facts | Reviewer | [ ] |
| 16 | Announcement sent with version, hashes, evidence link | Catalog owner | [ ] |

## Open decisions summary

- Part layout and flash offsets for the S3 package (build seat).
- Version scheme and provenance record format (build seat).
- License terms and attribution line for the house package (catalog
  owner).
- Gateway endpoint configuration per seat, and where registration
  evidence is recorded (gateway seat).
- Tailnet client in the S3 build, and the pod hostname if seated
  (build seat).
- Bench-manifest route for pre-publish verification (catalog owner).
- Re-flash notice policy after a rollback (reviewer).
