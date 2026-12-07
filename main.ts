// One Line, No Mercy: Roast Your Codebase — entry program (Node 22,
// stdlib only).
//
// The roast in one breath: this codebase is a hundred single-file repos
// pretending to be a portfolio, with no tests, no docs, and a README that
// lies about all three. Chosen over two other candidates because it roasts
// this entrant's actual codebase (a pile of single-file make.fun entries)
// with a specific, checkable flaw in every clause — a hundred repos, zero
// tests, zero docs, a lying README — and the turn ("pretending to be a
// portfolio") lands the joke on the first read. Rejected: "Your codebase
// has 47 microservices and one shared utils file that all of them are
// afraid to touch, like a wasp nest with a README." (a good image, but it
// roasts a codebase nobody here owns — it is invented, not lived-in) and
// "This repo has three hundred lines of code and four hundred lines of
// config, which is the software equivalent of buying a filing cabinet for
// one sock." (a sharp comparison, but it is about config ratios in
// general, not a flaw of this project).
// Verified locally: the line is 138 characters, exactly one line, no
// leading or trailing space — inside the 1-180 gate.
// main.ts writes exactly that single line to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  'This codebase is a hundred single-file repos pretending to be a portfolio, with no tests, no docs, and a README that lies about all three.';

// The sealed scorer takes 1-180 characters of non-whitespace on exactly
// one line. Check the roast before writing so a bad line fails here,
// loudly, instead of scoring zero in silence.
function checkLine(line: string): void {
  if (line.length > 180) {
    throw new Error(`roast is ${line.length} chars, over the 180-char limit`);
  }
  if (line.length < 1 || line.trim().length === 0) {
    throw new Error('roast must not be empty or whitespace-only');
  }
  if (/\r|\n|\t/.test(line)) {
    throw new Error('roast must be exactly one line (no newline or tab)');
  }
  if (line !== line.trim()) {
    throw new Error('roast must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('roast must not contain a double space');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different roast.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
