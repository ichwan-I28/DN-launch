import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';
import { mplCore, createCollection } from '@metaplex-foundation/mpl-core';
import { keypairIdentity, generateSigner, publicKey } from '@metaplex-foundation/umi';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const walletPath = path.join(__dirname, 'wallet.json');
const outPath = path.join(__dirname, 'collection.json');

const userUpdateAuthority = process.argv[2];
if (!userUpdateAuthority) {
  console.error('Usage: node create-collection-for-user.mjs <USER_PUBLIC_KEY>');
  process.exit(1);
}

const umi = createUmi('https://api.devnet.solana.com').use(mplCore());

const secretKey = JSON.parse(fs.readFileSync(walletPath, 'utf-8'));
const eddsaKeypair = umi.eddsa.createKeypairFromSecretKey(Uint8Array.from(secretKey));
umi.use(keypairIdentity(eddsaKeypair)); // payer only — does not become update authority

const collectionSigner = generateSigner(umi);

console.log('Creating test Core Collection...');
console.log('Payer (throwaway, devnet-only):', umi.identity.publicKey);
console.log('Update authority (your wallet):', userUpdateAuthority);
console.log('Collection address:', collectionSigner.publicKey);

await createCollection(umi, {
  collection: collectionSigner,
  name: 'DNlaunch Test Collection',
  uri: 'https://arweave.net/placeholder-collection-metadata.json',
  updateAuthority: publicKey(userUpdateAuthority),
}).sendAndConfirm(umi);

fs.writeFileSync(
  outPath,
  JSON.stringify(
    { collectionAddress: collectionSigner.publicKey, updateAuthority: userUpdateAuthority },
    null,
    2
  )
);

console.log('Done. Saved to', outPath);
