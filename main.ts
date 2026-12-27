const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = "I'm out for New Year's Day and I can hear your cursor blinking.\n";
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, { flush: true });
process.stdout.write(entry);
