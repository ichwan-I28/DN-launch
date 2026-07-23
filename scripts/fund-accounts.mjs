import { Connection, Keypair, PublicKey } from '@solana/web3.js';
import { getOrCreateAssociatedTokenAccount, transfer } from '@solana/spl-token';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const walletPath = path.join(__dirname, 'wallet.json');
const tokenInfo = JSON.parse(fs.readFileSync(path.join(__dirname, 'token.json'), 'utf-8'));

const secretKey = JSON.parse(fs.readFileSync(walletPath, 'utf-8'));
const payer = Keypair.fromSecretKey(Uint8Array.from(secretKey));
const connection = new Connection('https://api.devnet.solana.com', 'confirmed');

const mint = new PublicKey(tokenInfo.mint);
const decimals = tokenInfo.decimals;

const sourceAta = await getOrCreateAssociatedTokenAccount(connection, payer, mint, payer.publicKey);

async function fund(label, destOwner, amountWhole) {
  const destAta = await getOrCreateAssociatedTokenAccount(connection, payer, mint, new PublicKey(destOwner), true);
  const sig = await transfer(
    connection,
    payer,
    sourceAta.address,
    destAta.address,
    payer,
    amountWhole * 10 ** decimals
  );
  console.log(`Funded ${label} (${destOwner}) with ${amountWhole} tokens -> ATA ${destAta.address.toBase58()} (tx ${sig})`);
}

await fund('escrow PDA', process.argv[2], Number(process.argv[3]));
await fund('user wallet', process.argv[4], Number(process.argv[5]));
