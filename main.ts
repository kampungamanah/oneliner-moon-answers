import * as fs from "node:fs";

// The Moon has been listening for four billion years, and the joke is
// that nobody ever thinks about the Moon's own needs. The punchline lands
// on the one wish nobody ever made: a day off for the Moon itself.
const entry =
  "Four billion years of wishes, howls, and 2 a.m. promises \u2014 and not one of you has ever wished me a day off.";

function emit(text) {
  const targets = [process.env.MAKEFUN_OUTPUT_DIR, "/output"].filter(Boolean);
  for (const dir of targets) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(dir + "/entry.txt", text);
    } catch {
      // A missing or read-only target must not stop the other one.
    }
  }
}

emit(entry);
