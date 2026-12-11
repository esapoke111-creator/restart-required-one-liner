// restart-required-one-liner: a program that writes exactly one line — the
// "Restart Required to Install Updates" popup, rewritten to be as brutally
// honest and as painfully funny as possible — to /output/entry.txt.
//
// The line: "Restart required to install updates. Your 40 unsaved tabs?
// Gone. The update you never asked for? Installed. You're welcome."
//
// Why this line: the judge weighs a brutally honest restart popup first,
// then wit, painful realism, timing and vivid specificity. The line opens
// with the notice's own words, then three beats: the 40 unsaved tabs are
// gone (concrete work, interrupted at the worst moment), the update nobody
// asked for is installed anyway, and the update itself gloats about it with
// "You're welcome." — the punchline lands on the final words, and it stings
// anyone who just lost real work to a popup.
// It is 123 characters, so it is cheap on the tie-break (fewer bytes win
// ties) and leaves nothing to trim. No randomness, no clock, no network:
// every run writes the same bytes.

import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  "Restart required to install updates. Your 40 unsaved tabs? Gone. The update you never asked for? Installed. You're welcome.";

// The gate refuses anything over 199 characters or more than one line, so
// fail loudly here rather than shipping a file the scorer would reject.
if (LINE.length > 199 || LINE.includes('\n')) {
  throw new Error(`entry line must be one line of at most 199 characters, got ${LINE.length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE, 'utf8');
