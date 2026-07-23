import { Connection, Keypair, LAMPORTS_PER_SOL } from '@solana/web3.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const walletPath = path.join(__dirname, 'wallet.json');

const secretKey = JSON.parse(fs.readFileSync(walletPath, 'utf-8'));
const keypair = Keypair.fromSecretKey(Uint8Array.from(secretKey));

const connection = new Connection('https://api.devnet.solana.com', 'confirmed');

const before = await connection.getBalance(keypair.publicKey);
console.log('Current balance:', before / LAMPORTS_PER_SOL, 'SOL');

if (before >= 1 * LAMPORTS_PER_SOL) {
  console.log('Already funded, skipping airdrop.');
  process.exit(0);
}

console.log('Requesting airdrop of 2 SOL to', keypair.publicKey.toBase58());
const sig = await connection.requestAirdrop(keypair.publicKey, 2 * LAMPORTS_PER_SOL);

const latestBlockhash = await connection.getLatestBlockhash();
await connection.confirmTransaction({ signature: sig, ...latestBlockhash }, 'confirmed');

const after = await connection.getBalance(keypair.publicKey);
console.log('New balance:', after / LAMPORTS_PER_SOL, 'SOL');
