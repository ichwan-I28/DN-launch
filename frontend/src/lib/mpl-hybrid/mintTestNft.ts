import { create, fetchCollectionV1 } from "@metaplex-foundation/mpl-core";
import { generateSigner, publicKey } from "@metaplex-foundation/umi";
import umiWithCurrentWalletAdapter from "../umi/umiWithCurrentWalletAdapter";
import sendAndConfirmWalletAdapter from "../umi/sendAndConfirmWithWalletAdapter";

const mintTestNft = async ({ owner, name }: { owner: string; name: string }) => {
  const umi = umiWithCurrentWalletAdapter();

  const collectionAddress = process.env.NEXT_PUBLIC_COLLECTION;
  if (!collectionAddress) {
    throw new Error("Collection address not found");
  }

  const collection = await fetchCollectionV1(umi, publicKey(collectionAddress));
  const asset = generateSigner(umi);

  const createTx = create(umi, {
    asset,
    collection,
    name,
    uri: "https://arweave.net/placeholder-asset-metadata.json",
    owner: publicKey(owner),
  });

  await sendAndConfirmWalletAdapter(createTx);

  return asset.publicKey;
};

export default mintTestNft;
