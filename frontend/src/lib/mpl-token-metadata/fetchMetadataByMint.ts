import useUmiStore from "@/store/useUmiStore";
import {
  fetchJsonMetadata,
  safeFetchMetadataFromSeeds,
  Metadata,
} from "@metaplex-foundation/mpl-token-metadata";
import { publicKey } from "@metaplex-foundation/umi";

const fetchMetadataByMint = async (mint: string) => {
  const umi = useUmiStore.getState().umi;

  const metadata = await safeFetchMetadataFromSeeds(umi, { mint: publicKey(mint) });

  if (!metadata) {
    return undefined;
  }

  const JsonMetadata = await fetchJsonMetadata(umi, metadata.uri);

  return {
    ...metadata,
    ...JsonMetadata,
  };
};

export default fetchMetadataByMint;
