import * as fs from "node:fs";

// One-line complaint a thirsty houseplant texts its owner after a week
// without water. The joke is the plant drinking its own dignity: seven
// dry days have reduced it to sipping the last thing it has left, and
// the punchline turns the accusation back on the owner — the dignity
// tastes like their excuses. A complaint only a neglected houseplant
// could honestly send, in its own voice, as a text message.
const text =
  "Seven days dry. I've started drinking my own dignity, and frankly, it tastes like your excuses.";

// Gate: one line, 1-140 characters, at most 20 words, UTF-8, not only
// whitespace. The line is 95 characters and 16 words, all ASCII, so
// it is 95 bytes with no trailing newline. ASCII-only is deliberate:
// byte count equals char count, and a smaller text wins an exact tie
// on the leaderboard.
if (text.length !== 95) {
  throw new Error(`Expected the 95-character complaint, got ${text.length}`);
}
if (text.length < 1 || text.length > 140) {
  throw new Error(`Expected 1-140 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}
const words = text.split(/\s+/).filter((w) => w.length > 0);
if (words.length > 20) {
  throw new Error(`Expected at most 20 words, got ${words.length}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
