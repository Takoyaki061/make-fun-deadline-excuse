import { mkdirSync, writeFileSync } from "node:fs";

// The funniest deadline excuse: one line, at most 120 characters.
const line =
  "I did email it to you yesterday — from my dream. In my dream you even replied 'great work'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
