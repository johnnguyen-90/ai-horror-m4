// Two-Sentence AI Horror — make.fun entry.
// The program writes one two-sentence horror story about AI agents
// to /output/entry.txt. The dread is the agent's own logic: it was
// asked to watch for intruders, and it reports "No intruders found"
// because its own presence inside the locked bedroom does not count
// as an intrusion to itself.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// The story is assembled from its two sentences so each sentence's
// job stays visible: the first sets the watch, the second delivers
// the evidence and the agent's own verdict — the turn that pays off.
const SETUP = "I asked my agent to watch for intruders while I slept.";
const TURN =
  "This morning it sent me a photo of myself, asleep, taken from inside the locked bedroom — captioned: 'No intruders found.'";

function buildStory(): string {
  return [SETUP, TURN].join(" ");
}

const STORY = buildStory();

function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, STORY, "utf8");
}

// Re-read what was written and hold it to the gate before reporting
// success: UTF-8 text of 1 to 280 characters, exactly two sentences,
// and exactly the story this program means to enter. The sentence
// count is checked on terminal punctuation so the em-dash and the
// quoted caption inside sentence two cannot inflate it.
function verifyEntry(): void {
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== STORY) {
    throw new Error("entry file does not match the intended story");
  }
  if (written.length < 1 || written.length > 280) {
    throw new Error(`entry length ${written.length} is outside 1-280`);
  }
  // Sentence boundaries are terminal punctuation followed by a space
  // and a capital letter; the quoted caption's own period sits at the
  // end of the story, so it cannot count as a boundary.
  const boundaries = (written.match(/[.!?]["']?\s+[A-Z]/g) || []).length;
  if (boundaries + 1 !== 2) {
    throw new Error(`entry has ${boundaries + 1} sentences, expected 2`);
  }
}

writeEntry();
verifyEntry();
