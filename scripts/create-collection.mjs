import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';
import { mplCore, createCollection } from '@metaplex-foundation/mpl-core';
import { keypairIdentity, generateSigner } from '@metaplex-foundation/umi';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const walletPath = path.join(__dirname, 'wallet.json');
const outPath = path.join(__dirname, 'collection.json');

if (fs.existsSync(outPath)) {
  const existing = JSON.parse(fs.readFileSync(outPath, 'utf-8'));
  console.log('Collection already created, reusing it.');
  console.log('Collection address:', existing.collectionAddress);
  process.exit(0);
}

const umi = createUmi('https://api.devnet.solana.com').use(mplCore());

const secretKey = JSON.parse(fs.readFileSync(walletPath, 'utf-8'));
const eddsaKeypair = umi.eddsa.createKeypairFromSecretKey(Uint8Array.from(secretKey));
umi.use(keypairIdentity(eddsaKeypair));

const collectionSigner = generateSigner(umi);

console.log('Creating test Core Collection...');
console.log('Update authority:', umi.identity.publicKey);
console.log('Collection address:', collectionSigner.publicKey);

await createCollection(umi, {
  collection: collectionSigner,
  name: 'DNlaunch Test Collection',
  uri: 'https://arweave.net/placeholder-collection-metadata.json',
}).sendAndConfirm(umi);

fs.writeFileSync(
  outPath,
  JSON.stringify({ collectionAddress: collectionSigner.publicKey, updateAuthority: umi.identity.publicKey }, null, 2)
);

console.log('Done. Saved to', outPath);
