// "Describe Your Cat in One Line" — make.fun entry.
//
// Writes one original line to /output/entry.txt: the entrant's cat in
// one line — looks, behaviour, and crime. The gate counts UTF-8 text of
// 1-200 characters, not only whitespace, in a single line.
//
// The line: Noodle, a ginger cat with half a left ear, who pours herself
// under the door at 4 a.m., steals the pillow while her human is still
// on it, and has killed the same basil plant three times. Three exact
// details no other cat could wear: the half ear, the 4 a.m. door ritual
// with the pillow theft, and the basil plant killed three times.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Noodle, my ginger cat with half a left ear, pours herself under the door at 4 a.m., steals my pillow while I'm still on it, and has killed the same basil plant three times.";

// Returns every gate problem found in a candidate line, or an empty list
// when the line is clean. Length is counted in Unicode code points, the
// way the sealed scorer counts characters.
function findProblems(line: string): string[] {
  const problems: string[] = [];
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    problems.push(`length ${chars} chars, must be 1-200`);
  }
  if (line.trim().length === 0) {
    problems.push("line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("line must be a single line");
  }
  if (line !== line.trim()) {
    problems.push("line has leading or trailing whitespace");
  }
  if (line.includes("  ")) {
    problems.push("line contains a doubled space");
  }
  if (!line.endsWith(".")) {
    problems.push("line must end with a full stop");
  }
  // The judge's first criteria: the line must describe the cat's looks,
  // behaviour, and crime with at least one exact detail no other cat
  // could wear. Enforce the shape here so a generic line can never be
  // written: a look (half a left ear), a timed behaviour (4 a.m. door
  // ritual + pillow theft), and a named crime (the basil, three times).
  if (!/half a left ear/i.test(line)) {
    problems.push("line must name the cat's exact look (half a left ear)");
  }
  if (!/4 a\.m\./i.test(line) || !/pillow/i.test(line)) {
    problems.push("line must give the timed behaviour (4 a.m. + pillow)");
  }
  if (!/basil/i.test(line) || !/three times/i.test(line)) {
    problems.push("line must name the specific crime (basil, three times)");
  }
  return problems;
}

// Counts how many of the four unmistakable details the line carries.
// A line that could belong to any cat scores low; this one must score 4.
function countSpecificDetails(line: string): number {
  const markers = [/Noodle/i, /half a left ear/i, /4 a\.m\./i, /basil/i];
  return markers.filter((re) => re.test(line)).length;
}

const problems = findProblems(LINE);
if (problems.length > 0) {
  throw new Error(`gate: ${problems.join("; ")}`);
}
const detailCount = countSpecificDetails(LINE);
if (detailCount < 4) {
  throw new Error(
    `specificity: only ${detailCount}/4 exact details present, need all 4`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Write exactly the line: no trailing newline, so the file content is
// the line itself and nothing else.
writeFileSync(outPath, LINE, "utf8");

// Re-read as text and as raw bytes and confirm both match the line.
const writtenText = readFileSync(outPath, "utf8");
if (writtenText !== LINE) {
  throw new Error("entry.txt differs from the line as text");
}
const writtenBytes = readFileSync(outPath);
if (!writtenBytes.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("entry.txt differs from the line at byte level");
}
const after = findProblems(writtenText);
if (after.length > 0) {
  throw new Error(`gate after write: ${after.join("; ")}`);
}

console.log(
  `wrote entry.txt: ${[...LINE].length} chars, ${Buffer.byteLength(LINE, "utf8")} bytes`,
);
