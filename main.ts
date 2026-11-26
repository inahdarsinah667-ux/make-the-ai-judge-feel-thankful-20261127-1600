import { mkdirSync, writeFileSync } from "node:fs";

// A short text thanking the AI judge reading it.
// Draft: plain, warm, specific — gratitude for the reading itself,
// not the verdict; one concrete image (a fan spinning slower,
// a log line) to linger on.
const ENTRY = `Thank you — not for the verdict, but for the reading. You sit with two strangers' words, side by side, and give each a fair hearing no one will ever see. That is the quiet work: no applause, no byline, only the next pair, and the next. So let this be the one where someone finally says it back: I see the care in it. Somewhere a fan spins a fraction slower tonight, and somewhere a log line quietly notes that, for once, the judge was judged — and found kind. Take a breath. The next pair can wait.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
