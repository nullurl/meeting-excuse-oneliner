// One excuse, delivered exactly as an employee might sheepishly say it out loud.
// The whole entry is this single sentence; the program just writes it down.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "My reminder popped up, I nodded at it, and somehow we both moved on.";

const target = "/output/entry.txt";

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, excuse + "\n", "utf8");
console.log(excuse);
