---
name: flash-esp32c3
description: "ESP32-C3 boards: USB Serial/JTAG flashing with AntFlash 32, no bridge chip needed."
---

# Flash ESP32-C3

Flashing ESP32-C3 boards with AntFlash 32.

## Compatibility

- Chips: ESP32-C3 boards, including dev-kit and module carriers.
- Status: **bench-unverified.** This skill was drafted from Espressif's
  published USB Serial/JTAG and boot-mode documentation and the sibling
  chip skills; no C3 board has run it on a house bench yet. Every step
  below is unproven until a reviewer verifies it on real hardware.
- USB Serial/JTAG: the C3 carries a built-in, fixed-function USB
  Serial/JTAG controller on GPIO18/19. It presents a serial port
  directly — no USB-UART bridge chip — and can put the chip into
  download mode on its own when the flasher connects. This skill rides
  the AntFlash Web Serial protocol: the flasher reads the chip family
  from the silicon and the manifest `chipFamily` guard must match before
  any write.

## Setup

1. Connect a USB **data** cable to the board's USB port.
2. Open the flasher in a Chromium-based browser, pick the ESP32-C3
   family, and connect. The USB Serial/JTAG controller normally enters
   download mode automatically; let the guard read the chip before
   choosing a package.
3. If no port appears, enter download mode by hand: hold BOOT (GPIO9),
   tap EN/RESET — or replug the cable while holding BOOT — then release
   BOOT. The ROM brings the USB Serial/JTAG port back even when the
   running firmware has taken it down.

## Safety

- Bench-unverified means bench-unverified: on the first hardware run,
  stop at identification read-back and confirm the guard reports
  ESP32-C3 before attempting any write.
- Firmware that reconfigures GPIO18/19 or drops into deep sleep takes
  the USB port with it, and the board looks dead. It is not: recover
  first with the manual download-mode sequence above, then re-flash a
  known-good package.
- GPIO8 must be high at reset for download mode. A board that refuses
  download mode may be pulling GPIO8 low — check what is wired to that
  pin before suspecting the silicon.
- C3, C5, and C6 packages are not interchangeable even though the
  boards look alike on a bench. Trust the guard's read-back, not the
  silkscreen.
- Erasing flash wipes the running firmware. Confirm the package first;
  there is no undo after the write starts.

## Supported operations

- Board identification and chip-family read-back before any write.
- Full-package flash of C3 catalog builds as they publish. No live C3
  package is claimed by this skill; labeled stubs are refused by the
  flasher until a binary seats.
- Recovery re-flash after a failed boot or a vanished USB port, via
  manual download mode.
