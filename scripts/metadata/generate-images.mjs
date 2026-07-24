import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { randomTraits, backgroundHex } from './traits.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.join(__dirname, 'assets', 'images');

const COUNT = Number(process.argv[2] ?? 20);

fs.mkdirSync(imagesDir, { recursive: true });

// Simple placeholder SVGs (no external deps / no real art yet). Traits are
// generated here and reused by generate-metadata.mjs via traitsCache.json so
// the image and its metadata stay in sync.
const traitsCache = {};

for (let i = 0; i < COUNT; i++) {
  const traits = randomTraits();
  traitsCache[i] = traits;
  const color = backgroundHex(traits);
  const shapeTrait = traits.find((t) => t.trait_type === 'Shape').value;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">
  <rect width="256" height="256" fill="${color}"/>
  <text x="128" y="118" font-family="monospace" font-size="20" fill="white" text-anchor="middle">DNlaunch #${i}</text>
  <text x="128" y="150" font-family="monospace" font-size="16" fill="white" text-anchor="middle">${shapeTrait}</text>
</svg>`;

  fs.writeFileSync(path.join(imagesDir, `${i}.svg`), svg);
}

fs.writeFileSync(path.join(__dirname, 'traitsCache.json'), JSON.stringify(traitsCache, null, 2));

console.log(`Generated ${COUNT} placeholder images in ${imagesDir}`);
