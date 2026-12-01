import { mkdirSync, writeFileSync } from "node:fs";

// Output contract: /output/entry.txt holds exactly one line, 118 chars
// (<= 160 per the gate), UTF-8, ending with a single newline. The line
// itself is fixed text; nothing here reads the network, the clock, or
// any randomness, so every run writes the same bytes.
const LINE =
  "Monday: deployed. Tuesday: failed. Wed-Fri: retried the same fix. Weekend: questioned existence. Very productive week.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
