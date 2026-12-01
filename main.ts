import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse for skipping a meeting.
const line = "Sorry I missed it — I set a reminder to skip it, and the reminder worked perfectly.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
