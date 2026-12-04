#!/usr/bin/env node
import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'entry.jpg');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || 'out';

if (!existsSync(src)) {
  console.error(`missing source image: ${src}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);
console.log(`wrote ${dest}`);
