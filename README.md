# DIVINER (FI-194)

A browser bench for the **Proxmark3** that speaks the device's USB wire protocol
directly over Web Serial. One self-contained HTML file. No install, no build step,
no server. It runs offline from disk, and it ships with a demo device so the whole
thing works with nothing plugged in.

DIVINER is a Green Shoe Garage **Field Instrument**. Like its siblings (a Bus Pirate
console, a Flipper Zero bench, a PCAP reader) it hand-rolls a hardware protocol in the
browser and keeps a mandatory hardware-free demo fixture so you can learn it, test it,
and demo it before you ever connect real hardware.

> Make. Hack. Learn. Share. Repeat.

---

## What it is, and what it is not

The Proxmark3 firmware has **no text CLI**. The native `pm3` client parses commands
like `hf mf ...` and translates them into a binary command protocol. All the heavy
logic (signal demodulation, key-cracking search, dictionaries, DESFire APDU state
machines, Lua scripting) lives in that client, not on the device.

So a browser cannot re-implement the whole client, and DIVINER does not pretend to.
Instead it **drives the firmware primitives over the wire** and is honest about where
the native client would take over. "All the features" is honored three ways:

1. **Curated stations** for the common jobs, polished and decoded.
2. A **raw Console** that can send any opcode with any arguments, so anything the
   firmware answers is reachable.
3. A **Reference** station that marks every command as firmware-drivable or
   client-side, so the boundary is never hidden.

Where real cryptography is involved, DIVINER does the real thing in the browser: the
**MFKey64** key recovery is a byte-faithful port of the Proxmark's own crapto1, verified
against the reference implementation (see *Verification*).

---

## Requirements

- A Chromium-based browser (Chrome, Edge, Brave) for **Web Serial**. Firefox and Safari
  do not implement Web Serial, so live hardware will not connect there. The demo mode
  and every decoder still work in any modern browser.
- A Proxmark3 (RRG / Iceman firmware) for live use. RDV4 unlocks the flash and smartcard
  panels.

It runs straight from `file://` (double-click the HTML), or host it anywhere static.

---

## Stations

- **Helm** - connect, device identity, reset, and a mirror of the antenna tuning gauge.
- **Tune** - the signature: a twin-needle antenna resonance gauge fed by the Proxmark's
  own `MEASURE_ANTENNA_TUNING`. The HF needle dips as a card pulls energy from the field.
- **Scan HF** - read-only identify (14a UID/ATQA/SAK/ATS with a type heuristic, plus
  ISO15693 inventory).
- **Exchange** - HF conversation: raw 14a transceive, an APDU bench with decoded preset
  chains (DESFire GetVersion, NDEF Type-4 read, EMV PPSE), MIFARE Classic keyed block
  read, and iCLASS CSN.
- **Capture** - sniff a 14a exchange into an annotated trace ladder, auto-extract a full
  authentication, and recover the MIFARE Classic key with **MFKey64**, entirely in the
  browser. Manual nonce entry too.
- **Forge** - the writing station: emulate a 14a card, write MIFARE Classic blocks
  (keyed or magic Gen1a, including UID cloning), write T55xx blocks, and clone an EM410x
  ID onto a T5577 with one click.
- **Bench** - RDV4 depth: identify the device from its capabilities frame, read the
  contact smartcard (ATR + APDU), launch standalone modes, and export a session package.
- **LF** - low-frequency field work: device demodulation, an in-browser EM410x demod with
  a live waveform, and Wiegand decoding.
- **Console** - a raw packet workbench: build any NG/MIX frame by opcode and arguments,
  see the decoded response and the live wire feed.
- **Reference** - a searchable command catalog tagged firmware vs client-side.
- **Ledger** - a timestamped record of the session, with JSON / NDJSON export and
  schema-validated import.

---

## Authorized use

DIVINER can read, clone, emulate, and write access credentials. That is powerful and it
is easy to misuse. Use it **only on cards, tags, and readers you own or are explicitly
authorized to test.** The writing station can permanently alter or brick a tag (writing
block 0 or a chip config). The tool states this in-station; please take it seriously.

---

## Verification

Every protocol detail is pulled byte-exact from the Proxmark3 source before it ships,
and every decoder is tested before it is called done:

- A standalone codec test (frame packing, NG/MIX encode, CRC-14443-A known-answer plus
  random cross-checks, the frame parser).
- Per-domain tests for LF demodulation, HF/APDU decoding, the crapto1 / MFKey64 port,
  trace parsing, the write payload builders, and the RDV4 capability parse.
- The **MFKey64** port is verified against the Proxmark's own crapto1: the reference C
  was compiled to generate ground-truth vectors for arbitrary keys, and the JavaScript
  must both reproduce the card's responses (forward) and recover the key (backward). The
  two public documented vectors also recover the expected key.
- An in-app self-test button, and a headless boot harness that drives each station end to
  end through the demo transport.

The one thing that cannot be proven without a device is real hardware behavior; the demo
proves the parsers, the UI, and the math, not a specific firmware build. This is stated
honestly throughout.

---

## Install (PWA)

Hosted over http(s), DIVINER is installable and works offline: it registers `sw.js` and
declares `manifest.json`. From `file://` there is no service worker, but the single file
already runs offline.

The whole repository is the deploy: it is a static site with `index.html` at the root.
Point GitHub Pages (or any static host) at the repo and it serves the instrument
directly. Nothing is built or bundled.

### Repository layout

```
.
├── index.html      the DIVINER instrument (one self-contained file)
├── manifest.json   web app manifest (installability)
├── sw.js           service worker (offline app-shell cache; hosted only)
├── icon.svg        app icon
├── README.md
├── LICENSE         GPL-3.0
├── CHANGELOG.md
├── .nojekyll       serve files as-is on GitHub Pages
├── docs/
│   └── gears-of-resistance-diviner.md   blog draft
└── catalog/
    └── diviner.json                     Field Instruments catalog entry
```

---

## Credits and license

Protocol constants, structs, and the crapto1 cipher are taken from
[RfidResearchGroup/proxmark3](https://github.com/RfidResearchGroup/proxmark3), which is
GPL-3.0. DIVINER is likewise **GPL-3.0**.

Built by M.B. Parks / Green Shoe Garage. Feedback: https://buymeacoffee.com/mbparks
