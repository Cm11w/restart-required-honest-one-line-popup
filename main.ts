// Restart Required to Update: The Honest One-Line Popup — make.fun entry
// u-bryanphan-restart-required-to-update-the-honest-one-38780de7
//
// Writes a single popup line to /output/entry.txt.
// The text is fixed and deterministic: no input, no network, no randomness,
// no environment. The gate in competition.yaml / RULES.txt requires
// 1-199 UTF-8 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

// The popup, exactly as submitted. The joke is enacted, not described:
// the second button is cut off mid-word, so the restart interrupts the
// line the way it interrupts the message that finally says no. The one
// trivial change the update makes (Sleep renamed to Rest) is the sting.
const POPUP =
  "Restart required to install updates. You were mid-sentence in the message that finally says no, 40 tabs open, nothing saved, to rename Sleep to Rest. [Restart now] [Let me finish this sen-]";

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
  if (!text.startsWith("Restart required to install updates.")) {
    throw new Error("text must open with the popup header");
  }
  if (!text.includes("[Restart now]")) {
    throw new Error("text must carry the Restart now button");
  }
  // The enacted interruption: the plea button is cut off mid-word.
  if (!text.endsWith("[Let me finish this sen-]")) {
    throw new Error("text must end with the cut-off plea button");
  }
  // Comedic timing guard: the restart lands mid-sentence, inside the
  // message that finally says no, not at some idle moment.
  if (!text.includes("mid-sentence in the message that finally says no")) {
    throw new Error("text must land mid-sentence in the message");
  }
  // Painful realism and specificity guards: the 40 tabs of the brief and
  // the one trivial change the update actually makes.
  if (!text.includes("40 tabs")) {
    throw new Error("text must name the 40 tabs");
  }
  if (!text.includes("rename Sleep to Rest")) {
    throw new Error("text must name the trivial update change");
  }
}

validate(POPUP);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POPUP, "utf8");
