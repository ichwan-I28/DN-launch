import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';
import { mplCore, create, fetchCollectionV1 } from '@metaplex-foundation/mpl-core';
import { keypairIdentity, generateSigner, publicKey } from '@metaplex-foundation/umi';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const walletPath = path.join(__dirname, 'wallet.json');

const collectionAddress = process.argv[2];
const ownerAddress = process.argv[3];
if (!collectionAddress || !ownerAddress) {
  console.error('Usage: node mint-test-nft.mjs <COLLECTION_ADDRESS> <OWNER_ADDRESS>');
  process.exit(1);
}

const umi = createUmi('https://api.devnet.solana.com').use(mplCore());

const secretKey = JSON.parse(fs.readFileSync(walletPath, 'utf-8'));
const eddsaKeypair = umi.eddsa.createKeypairFromSecretKey(Uint8Array.from(secretKey));
umi.use(keypairIdentity(eddsaKeypair));

const collection = await fetchCollectionV1(umi, publicKey(collectionAddress));
const assetSigner = generateSigner(umi);

console.log('Minting test NFT...');
console.log('Signer/payer (throwaway):', umi.identity.publicKey);
console.log('Asset address:', assetSigner.publicKey);
console.log('Owner:', ownerAddress);

await create(umi, {
  asset: assetSigner,
  collection,
  name: 'DNlaunch Test NFT #0',
  uri: 'https://arweave.net/placeholder-asset-metadata.json',
  owner: publicKey(ownerAddress),
}).sendAndConfirm(umi);

console.log('Done. Minted asset:', assetSigner.publicKey);
