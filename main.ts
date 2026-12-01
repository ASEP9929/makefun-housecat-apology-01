import { mkdirSync, writeFileSync } from "node:fs";

// Sincerely Not Sorry: A Housecat's One-Line Apology
// One single sentence: a housecat apologises for knocking a full cup of
// coffee onto a keyboard, with no genuine regret anywhere in it.
const entry =
  "I apologise for knocking your full cup of coffee onto the keyboard, but the cup was blocking my sunbeam and the keys had been hogging the warm spot all morning, so the keyboard started it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
