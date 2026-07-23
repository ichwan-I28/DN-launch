import { Keypair } from '@solana/web3.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const walletPath = path.join(__dirname, 'wallet.json');

if (fs.existsSync(walletPath)) {
  const existing = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(fs.readFileSync(walletPath, 'utf-8'))));
  console.log('Wallet already exists, reusing it.');
  console.log('Public key:', existing.publicKey.toBase58());
  process.exit(0);
}

const keypair = Keypair.generate();
fs.writeFileSync(walletPath, JSON.stringify(Array.from(keypair.secretKey)));

console.log('Generated new devnet-only throwaway wallet.');
console.log('Public key:', keypair.publicKey.toBase58());
console.log('Secret key saved to:', walletPath);
