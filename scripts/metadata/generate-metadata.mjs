import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const metadataDir = path.join(__dirname, 'assets', 'metadata');

const imageBaseUri = process.argv[2];
if (!imageBaseUri) {
  console.error('Usage: node generate-metadata.mjs <IMAGE_BASE_URI> (run generate-images.mjs + upload-images.mjs first)');
  process.exit(1);
}

const traitsCache = JSON.parse(fs.readFileSync(path.join(__dirname, 'traitsCache.json'), 'utf-8'));
const count = Object.keys(traitsCache).length;

fs.mkdirSync(metadataDir, { recursive: true });

for (let i = 0; i < count; i++) {
  const traits = traitsCache[i];
  const imageUri = `${imageBaseUri}${i}.svg`;

  const metadata = {
    name: `DNlaunch #${i}`,
    symbol: 'DNL',
    description: 'DNlaunch MPL-404 test collection asset — placeholder metadata for devnet testing.',
    image: imageUri,
    attributes: traits,
    properties: {
      files: [{ uri: imageUri, type: 'image/svg+xml' }],
      category: 'image',
    },
  };

  fs.writeFileSync(path.join(metadataDir, `${i}.json`), JSON.stringify(metadata, null, 2));
}

console.log(`Generated ${count} metadata files in ${metadataDir}`);
