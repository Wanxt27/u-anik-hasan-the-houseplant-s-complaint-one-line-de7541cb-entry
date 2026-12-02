// The Houseplant's Complaint, One Line — make.fun entry for @iniwanz.
//
// The program carries one text message from a thirsty houseplant to its
// owner, sent on day seven without water: the plant has resorted to
// drinking its own condensation, while the succulent next door brags
// about the rain. Node 22, standard library only; the line is written
// verbatim to /output/entry.txt and checked before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The complaint: a dated log entry, a dry confession, a jealous twist.
// The rain is the last word because it is the punchline.
const LINE =
  "Day seven. I've started drinking my own condensation and the succulent next door won't stop bragging about the rain.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 140;
const MAX_WORDS = 20;

// The gate the bounty seals: one line, 1-140 characters, at most
// 20 words, real text. Characters are counted as code points, the way
// the sealed scorer counts them.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (line.includes("\n")) {
    throw new Error(`${where}: line must be a single line`);
  }
  if (line !== line.trim()) {
    throw new Error(`${where}: line must not start or end with whitespace`);
  }
  if (/[^\x00-\x7F]/.test(line)) {
    throw new Error(
      `${where}: line must be plain ASCII, so bytes and characters agree`,
    );
  }
  const words = line.split(/\s+/).filter(Boolean);
  if (words.length < 10 || words.length > MAX_WORDS) {
    throw new Error(
      `${where}: line must be 10-${MAX_WORDS} words, got ${words.length}`,
    );
  }
  if (/\s{2,}/.test(line)) {
    throw new Error(`${where}: line must not contain doubled whitespace`);
  }
  if (!line.startsWith("Day seven")) {
    throw new Error(`${where}: line must open as the plant's dated message`);
  }
  if (!line.includes("condensation")) {
    throw new Error(`${where}: line must keep its condensation confession`);
  }
  if (!line.includes("succulent")) {
    throw new Error(`${where}: line must keep the bragging succulent`);
  }
  if (!line.endsWith("rain.")) {
    throw new Error(`${where}: line must land on its strongest word, rain`);
  }
}

checkLine(LINE, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== LINE) {
  throw new Error("written entry does not match the reviewed line");
}

console.log(`wrote ${OUTPUT_PATH} (${[...LINE].length} characters)`);
