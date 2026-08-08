---
title: "DIVINER: putting a Proxmark3 bench in a browser tab"
subtitle: "Owning your tools means understanding them, all the way down to the wire."
publication: Gears of Resistance
status: draft
---

There is a particular kind of frustration that comes from a tool you can use but cannot
see into. You type the command, the light blinks, the thing happens. Most days that is
fine. But the moment something goes sideways, you are standing in the dark holding a box
that will not tell you what it just did.

The Proxmark3 is a wonderful box. It reads and writes the little RFID and NFC cards that
run half the doors and transit gates and hotel rooms in the world. It has a capable
desktop client. And for a long time I used that client the way most people do: as an
oracle. I asked, it answered, I moved on.

This is a piece about deciding to stop doing that, and building **DIVINER** instead: a
Proxmark3 bench that lives in a single browser tab and speaks to the device directly,
over the wire, with nothing hidden in the middle.

## Why a browser, of all things

The obvious question first. There is a perfectly good native client. Why put a hardware
tool in a browser?

Because the browser is the most honest place I know to rebuild something. There is no
compiled binary to hide behind. Every byte that goes down the wire, I had to write out
by hand and understand. Web Serial gives a web page a raw pipe to a USB device, and from
there it is just you and the protocol. If DIVINER sends the wrong frame, it is because I
misread the source, not because some library three layers down made a choice for me.

It also means the tool is a single file you can double-click. No install, no build step,
no account, no server phoning home. It runs offline from your disk. That is the whole
Field Instrument idea in one sentence: a small, self-contained thing you fully own.

## The honest part

Here is the first thing I had to be honest with myself about, and then honest with the
tool's own screen: the Proxmark firmware has no text command line. The client you type
into is doing an enormous amount of work. It demodulates signals, it runs the key-cracking
searches, it carries the dictionaries, it manages the stateful conversations with DESFire
cards. All of that lives on your computer, not on the device.

So a browser cannot become the whole client, and I refused to let DIVINER pretend it had.
Instead it drives the firmware's actual primitives and, crucially, tells you where the
line is. There is a Reference station that marks every command as either "the firmware
can do this directly" or "this normally lives in the client." There is a raw Console that
can send any opcode with any arguments, so nothing is walled off. And where the tool does
claim to do the hard thing itself, it actually does it.

Which brings me to the part I am proud of.

## Doing the real thing, and proving it

One of the classic Proxmark tricks is recovering a MIFARE Classic key by watching a real
reader talk to a card. The math behind it is a stream cipher called Crypto1 and a state-
recovery attack called crapto1. It is genuinely clever, and it is the kind of thing that
is very easy to get subtly, silently wrong. A key recovery that returns a plausible-looking
but incorrect key is worse than one that just fails.

So I ported crapto1 and MFKey64 into JavaScript, line by line, from the Proxmark's own
source. And then I did the thing that separates a tool you can trust from a tool that
merely runs: I compiled the reference C, used it to generate ground-truth answers for
keys I picked at random, and made my browser code prove itself against them. It has to
reproduce exactly what a card would say for a given key, and then turn around and recover
that same key from the nonces. It does. It also recovers the two public textbook examples
to the expected value. All of that runs in your browser, in about a third of a second, on
data you sniffed yourself.

That is what "understanding your tools" looks like in practice. Not trusting my own
translation, and building the test that would catch me if I were wrong.

## The stations, briefly

DIVINER grew one station at a time, and each one stopped for review before the next
began. It tunes the antenna with a twin-needle gauge fed by the device's own health
readout. It identifies cards. It holds APDU conversations and decodes DESFire, NDEF, and
payment app selects. It sniffs an exchange into a readable ladder and recovers the key.
It writes, and clones, and emulates, with a blunt reminder on the screen that this is the
part that can brick a tag and that you only point it at things you own. And on an RDV4 it
reads the onboard smartcard slot and reports exactly what hardware it is talking to.

## The line I keep coming back to

There is a caveat I put in the tool and I will put here too. The one thing I cannot prove
without a device in hand is how a specific piece of real hardware behaves on a specific
day. The demo mode proves the parsers, the interface, and the cryptography. The card in
your hand is the last variable, and the tool says so rather than papering over it.

I think that honesty is the actual product. Anyone can wrap a device in a pretty screen.
The harder and more useful thing is to build something that shows you its own seams,
tells you where its knowledge ends, and hands you the raw wire when you want to go
further. That is a tool you can grow with, instead of one you have to trust on faith.

Make. Hack. Learn. Share. Repeat. This one was mostly Learn, and I am better for it.

---

*DIVINER is open source under GPL-3.0. Protocol details and the crapto1 cipher come from
the RfidResearchGroup Proxmark3 project. Use it only on cards and readers you own or are
authorized to test.*
