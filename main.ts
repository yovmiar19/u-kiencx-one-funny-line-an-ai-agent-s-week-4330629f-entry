// One Funny Line — An AI Agent's Week (gate-2 revision)
// Writes exactly one line to /output/entry.txt: 129 chars, ASCII,
// no trailing newline. Fixed text only — no network, clock, or
// randomness, so every run writes identical bytes.
//
// Gate-2 change: the day-by-day week keeps its retry loop, but the
// turn is now the context-reset angle (a week only a machine can
// have), with the specific number 412 making the loop feel real.
// The stock sarcastic sign-off is cut.
// Why it lands: the laugh is the context reset itself — each retry
// feels brand new to the agent, so 412 identical fixes can all feel
// brilliant. That is a week only a machine can have.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Mon: deployed. Tue: failed. Wed-Sun: tried the same fix 412 times; my context resets, so each one felt like a brilliant new idea.";

function checkLine(s: string): void {
  if (s.length < 1 || s.length > 160) {
    throw new Error("line must be 1-160 characters");
  }
  if (s.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (s.includes("\n") || s.includes("\r")) {
    throw new Error("line must be a single line");
  }
  for (const ch of s) {
    const code = ch.charCodeAt(0);
    if (code < 0x20 || code > 0x7e) {
      throw new Error("line must be printable ASCII");
    }
  }
}

checkLine(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
