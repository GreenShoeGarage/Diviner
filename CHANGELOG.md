# Changelog

All notable changes to DIVINER. This project follows a build-to-milestone-then-review
cadence; each version below was a review stop. Every protocol detail is taken byte-exact
from the Proxmark3 source and verified before release (see README, "Verification").

## v1.6.0 - Release / PWA
- Installable as a PWA when hosted over http(s): web app manifest, service worker
  (offline app-shell cache), and an app icon. Still runs offline from a single file on
  `file://` (the service worker simply does not register there).
- Shipped README, LICENSE (GPL-3.0), service worker, manifest, and repository scaffold.

## v1.5.0 - RDV4 depth (Bench station)
- Device variant awareness from the capabilities frame, with a full feature matrix.
- Contact smartcard: ATR read and ISO7816 APDU exchange.
- Standalone mode launcher and a TEST BENCH session export.

## v1.4.0 - Emulate and write (Forge station)
- First writing station, under an own-or-authorized posture.
- 14a card emulation; MIFARE Classic block writes (keyed and magic Gen1a, incl. UID
  clone to block 0); T55xx block writes; one-click EM410x-to-T55xx cloning.
- EM4x50 write deliberately deferred (unverified struct).

## v1.3.0 - Capture and recover (Capture station)
- Sniff a 14a exchange into an annotated trace ladder.
- MFKey64 MIFARE Classic key recovery running entirely in the browser (crapto1 port
  verified against the reference implementation). Auto-extraction and manual nonce entry.

## v1.2.0 - HF transceive and APDU (Exchange station)
- Raw 14a transceive; APDU bench with decoded DESFire / NDEF / EMV PPSE chains.
- MIFARE Classic keyed block read; iCLASS CSN read.

## v1.1.0 - LF field (LF station)
- Device demodulation of EM410x / HID / ioProx / AWID.
- In-browser EM410x demodulator with a live waveform; Wiegand 26-bit decode.

## v1.0.0 - MVP
- Web Serial transport plus a mandatory hardware-free demo transport.
- Helm, Tune (the signature antenna gauge), Scan HF, Console, Reference, Ledger, About.
- Frame codec with CRC-14443-A, verified against known-answer and random cross-checks.
