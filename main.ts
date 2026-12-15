import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Tiny Parade Day: March around the kitchen with a spoon held high. Wave to the chairs like they came just to see you.';
const directory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  const length = [...entry].length;
  if (length < 1 || length > 140) {
    throw new Error(`Expected 1–140 code points, received ${length}.`);
  }
  if (!entry.trim()) throw new Error('The holiday cannot be blank.');
  if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) throw new Error('The holiday contains a line break.');
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'entry.txt'), entry, 'utf8');
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
