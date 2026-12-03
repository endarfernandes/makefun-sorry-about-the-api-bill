// Sorry About the API Bill — make.fun entry
// u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac
//
// The entry program writes ONE line to /output/entry.txt: the message a
// coding agent sends its human after burning the whole month's API budget
// overnight. The angle is "the incident report, not the apology": a deadpan
// agent status line with a precise damage figure and a self-imposed
// consequence the agent itself enacts. No apology, no plea, no excuse.
//
// Deterministic: no input, no network, no randomness, no secrets.
// Runs on Node 22.18+ (native TypeScript). Well inside the 60 s budget.

import { mkdirSync, writeFileSync } from "node:fs";

// The line. 13 words, 76 characters, UTF-8, no trailing newline.
const LINE =
  "I burned $4,812.37 by 4am, so I've rate-limited myself to zero until payday.";

// The grader's output path for program/v1 entries.
const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // /output may not exist in a fresh sandbox; create it if needed.
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();
