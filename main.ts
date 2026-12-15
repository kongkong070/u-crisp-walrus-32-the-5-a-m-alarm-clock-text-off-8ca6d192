import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the clock is not the villain, it is a smug little calendar
// assistant confirming a meeting the owner booked late last night and
// will now pretend to be shocked by. Concrete times carry the scene.
const line =
  "Good morning! It's 5:00, just confirming our daily meeting where you act shocked by an appointment you booked yourself at 11:47 p.m.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0 || text !== text.trim()) {
    throw new Error("entry must not be blank or padded with white space");
  }
}

function main(): void {
  validate(line);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }
  // Clear only the children: /output may be a bind mount in the grader,
  // so removing the directory itself would fail with EBUSY.
  for (const child of readdirSync(outputDir)) {
    rmSync(join(outputDir, child), { recursive: true, force: true });
  }
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
}

main();
