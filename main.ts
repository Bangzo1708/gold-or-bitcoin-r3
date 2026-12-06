// Gold or Bitcoin: One Line, One Year Out — ronde 3.
// Writes a single deterministic line to /output/entry.txt.
//
// The line picks Bitcoin on one sharp contrast: new Bitcoin supply is fixed
// at 450 coins a day and cannot respond to price, while gold miners simply
// dig faster whenever the price rises — so sustained ETF demand chases a
// supply that cannot grow. No trailing newline: the gate counts characters,
// and the file must hold exactly the one line.
// Gate check: the line is 139 characters (limit 1–140), single line, UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin wins: miners mint just 450 coins a day while ETFs bought more most weeks \u2014 gold miners dig faster when prices rise, Bitcoin cannot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
