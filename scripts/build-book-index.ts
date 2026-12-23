import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { computeBookIndex } from './book-index.ts';

const out = fileURLToPath(new URL('../src/data/bookIndex.json', import.meta.url));
writeFileSync(out, computeBookIndex(), 'utf-8');
console.log(`✅ 已更新 ${out}`);
