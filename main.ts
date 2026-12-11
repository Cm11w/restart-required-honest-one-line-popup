// Restart Required to Update: The Honest One-Line Popup — make.fun entry
// u-bryanphan-restart-required-to-update-the-honest-one-38780de7
//
// Writes a single popup line to /output/entry.txt.
// The text is fixed and deterministic: no input, no network, no randomness,
// no environment. The gate in competition.yaml / RULES.txt requires
// 1-199 UTF-8 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

// The popup, exactly as submitted (round 2 revision). One scene, read
// once: a bank code that expires in 30 seconds against a restart that
// takes 31, with the payment sitting in 40 unsaved tabs. The system
// confesses it timed the race, and the second button is a false choice
// because the code expires either way.
const POPUP =
  "Restart required: your bank code expires in 30 seconds, this restart takes 31, and your 40 unsaved tabs hold the payment. I timed it so you start over. [Restart now] [Expire anyway]";

function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`length ${text.length} outside 1-199 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("text is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("text must be a single line");
  }
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("text has stray leading/trailing/double whitespace");
  }
  // ASCII-only: characters equal bytes, so the Size tie-break column
  // (fewer bytes wins) reads exactly the submitted characters.
  if (!/^[\x20-\x7e]*$/.test(text)) {
    throw new Error("text must be plain ASCII");
  }
  // Criterion 1 first: the line must read as the popup itself, opening
  // with the restart header and closing with its buttons.
  if (!text.startsWith("Restart required:")) {
    throw new Error("text must open with the popup header");
  }
  if (!text.includes("[Restart now]")) {
    throw new Error("text must carry the Restart now button");
  }
  // The false choice: the code expires either way, so the second
  // button offers nothing.
  if (!text.endsWith("[Expire anyway]")) {
    throw new Error("text must end with the false-choice button");
  }
  // Painful realism guards: the expiring bank code, the payment it
  // guards, and the 40 unsaved tabs holding it.
  if (!text.includes("bank code expires in 30 seconds")) {
    throw new Error("text must name the expiring bank code");
  }
  if (!text.includes("40 unsaved tabs hold the payment")) {
    throw new Error("text must name the tabs holding the payment");
  }
  // Comedic timing guard: the restart takes one second longer than
  // the code lives, and the system confesses it timed the race.
  if (!text.includes("this restart takes 31")) {
    throw new Error("text must state the 31-second restart");
  }
  if (!text.includes("I timed it so you start over")) {
    throw new Error("text must carry the timing confession");
  }
  // Race order guard: the 30-second expiry must be read before the
  // 31-second restart, so the one-second loss lands in one glance.
  if (
    text.indexOf("expires in 30 seconds") >
    text.indexOf("this restart takes 31")
  ) {
    throw new Error("the 30-second expiry must precede the 31-second restart");
  }
}

validate(POPUP);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POPUP, "utf8");
