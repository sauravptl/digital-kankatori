import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const REQUIRED_ASSETS = [
  'public/assets/pdf/crest-monogram.png',
  'public/assets/pdf/couple-swing.png',
  'public/assets/pdf/ganesha-emblem.png',
  'public/assets/generated/curtain-silk-floral.png',
  'public/assets/generated/hero-mandap-couple.png',
  'public/assets/generated/card-floral-cover.png',
  'public/assets/audio/wedding-theme.mp3',
];

const MIN_BYTES = 1024;
const errors = [];

for (const relPath of REQUIRED_ASSETS) {
  const fullPath = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`MISSING: ${relPath}`);
    continue;
  }

  const stat = fs.statSync(fullPath);
  if (!stat.isFile() || stat.size <= MIN_BYTES) {
    errors.push(`TOO SMALL (${stat.size} bytes <= ${MIN_BYTES}): ${relPath}`);
  } else {
    console.log(`OK: ${relPath} (${stat.size} bytes)`);
  }
}

if (errors.length > 0) {
  console.error('\nAsset verification failed:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`\nPASS: All ${REQUIRED_ASSETS.length} assets verified (> ${MIN_BYTES} bytes).`);
