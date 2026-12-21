---
name: flash-esp32s2
description: "ESP32-S2 boards: native USB OTG flashing with AntFlash 32, download mode over the ROM USB console."
---

# Flash ESP32-S2

Flashing ESP32-S2 boards with AntFlash 32.

## Compatibility

- Chips: ESP32-S2 boards, including dev-kit and module carriers.
- Status: **bench-unverified.** This skill was drafted from Espressif's
  published USB and boot-mode documentation and the sibling chip skills;
  no S2 board has run it on a house bench yet. Every step below is
  unproven until a reviewer verifies it on real hardware.
- Native USB: the S2 carries a built-in USB OTG peripheral. In download
  mode the ROM presents a USB serial console, so a board wired straight
  to the native USB pins flashes with no USB-UART bridge chip. Boards
  with a bridge chip flash over UART instead. Either way, this skill
  rides the AntFlash Web Serial protocol: the flasher reads the chip
  family from the silicon and the manifest `chipFamily` guard must match
  before any write.

## Setup

1. Connect a USB **data** cable to the board's USB port — the native USB
   port on dual-port boards.
2. If no port appears, enter download mode by hand: hold BOOT (GPIO0),
   tap EN/RESET, then release BOOT. Bridge-equipped boards usually
   auto-enter download mode when the flasher connects; native-USB boards
   need the button sequence.
3. Open the flasher in a Chromium-based browser, pick the ESP32-S2
   family, connect, and let the guard read the chip before choosing a
   package.

## Safety

- Bench-unverified means bench-unverified: on the first hardware run,
  stop at identification read-back and confirm the guard reports ESP32-S2
  before attempting any write.
- The native USB port can change identity between ROM download mode and
  a running application that enables its own USB console. If the port
  disappears after a flash, re-enter download mode with BOOT + EN and
  reconnect in the panel rather than restarting the browser.
- GPIO46 must be floating or low for the serial bootloader. A board that
  will not enter download mode may be holding GPIO46 high — check the
  strapping pins before suspecting the silicon.
- S2 and S3 packages are not interchangeable. Trust the guard's
  read-back, not the board's silkscreen.
- Erasing flash wipes the running firmware. Confirm the package first;
  there is no undo after the write starts.

## Supported operations

- Board identification and chip-family read-back before any write.
- Full-package flash of S2 catalog builds as they publish. No live S2
  package is claimed by this skill; labeled stubs are refused by the
  flasher until a binary seats.
- Recovery re-flash after a failed boot, via manual download mode.
