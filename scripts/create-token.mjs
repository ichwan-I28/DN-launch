import { Connection, Keypair } from '@solana/web3.js';
import { createMint, getOrCreateAssociatedTokenAccount, mintTo } from '@solana/spl-token';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const walletPath = path.join(__dirname, 'wallet.json');
const outPath = path.join(__dirname, 'token.json');

if (fs.existsSync(outPath)) {
  const existing = JSON.parse(fs.readFileSync(outPath, 'utf-8'));
  console.log('Token already created, reusing it.');
  console.log('Token mint:', existing.mint);
  process.exit(0);
}

const secretKey = JSON.parse(fs.readFileSync(walletPath, 'utf-8'));
const payer = Keypair.fromSecretKey(Uint8Array.from(secretKey));

const connection = new Connection('https://api.devnet.solana.com', 'confirmed');

const DECIMALS = 6;
const SUPPLY = 1_000_000; // whole tokens

console.log('Creating test SPL token mint...');
const mint = await createMint(
  connection,
  payer,
  payer.publicKey, // mint authority
  null, // freeze authority
  DECIMALS
);
console.log('Mint address:', mint.toBase58());

const ata = await getOrCreateAssociatedTokenAccount(connection, payer, mint, payer.publicKey);

console.log('Minting', SUPPLY, 'tokens to', ata.address.toBase58());
await mintTo(connection, payer, mint, ata.address, payer, SUPPLY * 10 ** DECIMALS);

fs.writeFileSync(
  outPath,
  JSON.stringify({ mint: mint.toBase58(), decimals: DECIMALS, supply: SUPPLY, ata: ata.address.toBase58() }, null, 2)
);

console.log('Done. Saved to', outPath);
