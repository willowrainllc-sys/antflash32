# AntFlash 32 hosted flasher

Static site. No build step. Deploy the folder as-is.

- `index.html` — catalog, first-flash guide, safety. Flashing runs on
  esp-web-tools 10.1.1 (pinned CDN) over Web Serial.
- `catalog.json` — machine-readable mirror of the repo's
  `firmware/README.md` index of record (79 manifests).
- `firmware/` — manifests at `/firmware/<manifest>.json`. All ship as
  labeled stubs until binaries seat; see `firmware/INDEX.md`.
- `app.js` — catalog filters plus the house stub guard: a manifest marked
  stub, or with no seated parts, is refused visibly and its install button
  is removed. The chip-family guard reads the silicon before any write;
  the flash is not done until the boot check passes.

Source of truth for packages, licenses, and status:
https://github.com/willowrainllc-sys/antflash32/blob/main/firmware/README.md
