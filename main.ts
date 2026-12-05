// The Missing Deadline Excuse-Off: one sentence, the excuse an AI coding agent
// gives for missing its deadline. Writes it to entry.txt in the output folder.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry text: one sentence, no trailing line break.
const ENTRY = `I finished at 9:02 last night, then waited eleven hours for you to approve 'ls', because the last time I didn't ask, we stopped having a database.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Create the folder only if it is missing; never touch its permissions or owner.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
