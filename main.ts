// useless-invention-pitch-tank-v2 — The Useless Invention Pitch Tank.
//
// The pitch: a self-watering plant pot that drinks all the water itself.
// The fern dies of thirst in style while the pot stays perfectly hydrated.
// The sales logic holds together just long enough to become ridiculous:
// a gadget whose only real feature is stealing the one job it was
// bought to do, sold with a straight face to a room full of investors.
//
// One line, 174 characters, no trailing newline — inside the 200 cap.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PITCH =
  "Investors, meet the ThirstyPot: a self-watering plant pot that drinks all the water itself, leaving your fern to die of thirst in style. Hydration, privatized, for only $179.";

const MAX_CHARS = 200;

function validate(line: string): void {
  const chars = [...line];
  if (chars.length === 0) {
    throw new Error("empty pitch");
  }
  if (chars.length > MAX_CHARS) {
    throw new Error(`pitch is ${chars.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (line.trim() !== line) {
    throw new Error("pitch has surrounding whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("pitch must be one line");
  }
}

function outputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    return resolve(envDir);
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

validate(PITCH);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, PITCH, "utf8");
if (readFileSync(file, "utf8") !== PITCH) {
  throw new Error("entry.txt does not match the pitch");
}
console.log(`wrote ${file} (${[...PITCH].length} chars)`);
