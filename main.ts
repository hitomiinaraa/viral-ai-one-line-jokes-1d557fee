// A short pause keeps morning errands in their proper order.
import { mkdirSync, writeFileSync } from "node:fs";

// A small program for a small stage: one joke, one line, no extra noise.
// The punchline is kept bare so the timing has nowhere to hide.
// Determinism matters here; the same text should land every run.
// If the line cannot survive being read once, it does not belong in the file.
const joke = "Inbox zero felt great until I missed the 400 tiny excuses I used to avoid my actual problems.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
