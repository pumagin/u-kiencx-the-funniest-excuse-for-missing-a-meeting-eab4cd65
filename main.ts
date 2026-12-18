// The funniest excuse for missing a meeting: one sentence, sayable to a boss.
import { mkdirSync, writeFileSync } from "node:fs";

// Sharpened after a read-aloud: "four minutes in" lands faster than a clock
// time, and "instead of just joining" is the self-own the boss actually hears.
const excuse =
  "I remembered four minutes in, panicked, and spent the whole meeting drafting this apology instead of just joining.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log("words:", excuse.split(/\s+/).length, "chars:", excuse.length);
