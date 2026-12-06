import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Her name is Lasagna because we found her asleep in a still-warm lasagna tray behind the warung, cheese dried on her whiskers like a tiny mustache.";

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry("output/entry.txt");
}
