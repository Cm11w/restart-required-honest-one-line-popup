// Restart Required to Update: The Honest One-Line Popup — make.fun entry
// u-bryanphan-restart-required-to-update-the-honest-one-38780de7
//
// Writes a single popup line to /output/entry.txt.
// The text is fixed and deterministic: no input, no network, no randomness,
// no environment. The gate in competition.yaml / RULES.txt requires
// 1-199 UTF-8 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

// The popup, exactly as submitted (final revision). The system confesses
// it waited for the worst second: a bank code with 30 seconds left, the
// rent sitting in 40 unsaved tabs, and the landlord already typing. The
// restart takes 31 seconds, so the code dies one second early, all so
// one button can wear a hat. The second button is a false choice because
// the code expires either way.
const POPUP =
  "Restart required: I waited until your bank code had 30 seconds, rent in 40 unsaved tabs, landlord typing. Restart takes 31 to give one button a hat. [Now] [Expire anyway]";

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
  if (!text.includes("[Now]")) {
    throw new Error("text must carry the Now button");
  }
  // The false choice: the code expires either way, so the second
  // button offers nothing.
  if (!text.endsWith("[Expire anyway]")) {
    throw new Error("text must end with the false-choice button");
  }
  // The confession: the system waited for this exact second.
  if (!text.includes("I waited until your bank code had 30 seconds")) {
    throw new Error("text must carry the waiting confession");
  }
  // Painful realism guards: the rent in the tabs and the landlord
  // already typing on the other side.
  if (!text.includes("rent in 40 unsaved tabs")) {
    throw new Error("text must name the rent in the tabs");
  }
  if (!text.includes("landlord typing")) {
    throw new Error("text must name the typing landlord");
  }
  // Comedic timing guard: the restart takes one second longer than
  // the code lives, for the sake of a hat on one button.
  if (!text.includes("Restart takes 31 to give one button a hat")) {
    throw new Error("text must state the 31-second restart and the hat");
  }
  // Race order guard: the 30-second code must be read before the
  // 31-second restart, so the one-second loss lands in one glance,
  // and the landlord must already be typing before either number.
  if (text.indexOf("had 30 seconds") > text.indexOf("Restart takes 31")) {
    throw new Error("the 30-second code must precede the 31-second restart");
  }
  if (text.indexOf("landlord typing") > text.indexOf("Restart takes 31")) {
    throw new Error("the landlord must be typing before the restart lands");
  }
}

validate(POPUP);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POPUP, "utf8");
