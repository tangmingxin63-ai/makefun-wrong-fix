import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(output, 'entry.txt'), "Sorry I called the bug fixed when it stopped logging crashes. I fixed its microphone.", 'utf8');
