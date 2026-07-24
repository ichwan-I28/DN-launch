import { TurboFactory } from '@ardrive/turbo-sdk';
import bs58 from 'bs58';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const walletPath = path.join(__dirname, '..', 'wallet.json');
const imagesDir = path.join(__dirname, 'assets', 'images');

const secretKey = JSON.parse(fs.readFileSync(walletPath, 'utf-8'));
const privateKey = bs58.encode(Uint8Array.from(secretKey));

const turbo = TurboFactory.authenticated({ privateKey, token: 'solana' });

console.log('Uploading images folder to Arweave via Turbo...');
const { manifestResponse, fileResponses, errors } = await turbo.uploadFolder({ folderPath: imagesDir });

if (errors?.length) {
  console.error('Upload errors:', errors);
}

const manifestId = manifestResponse.id;
const baseUri = `https://arweave.net/${manifestId}/`;

fs.writeFileSync(
  path.join(__dirname, 'imageManifest.json'),
  JSON.stringify({ manifestId, baseUri, fileCount: fileResponses.length }, null, 2)
);

console.log(`Uploaded ${fileResponses.length} images.`);
console.log('Image base URI:', baseUri);
