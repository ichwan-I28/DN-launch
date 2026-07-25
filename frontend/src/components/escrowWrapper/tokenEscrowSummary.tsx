import fetchTokenBalance from "@/lib/fetchTokenBalance";
import fetchMetadataByMint from "@/lib/mpl-token-metadata/fetchMetadataByMint";
import { JsonMetadata } from "@metaplex-foundation/mpl-token-metadata";
import { Token } from "@metaplex-foundation/mpl-toolbox";
import { Metadata } from "next";
import { useEffect, useState } from "react";
import { Card } from "../ui/card";
import { Skeleton } from "../ui/skeleton";
import useEscrowStore from "@/store/useEscrowStore";
import { formatTokenAmount } from "@/lib/utils";

const TokenEscrowSummary = () => {
  const escrow = useEscrowStore((s) => s.escrow);

  const [escrowTokenAccount, setEscrowTokenAccount] = useState<Token>();
  const [metadata, setMetadata] = useState<Metadata & JsonMetadata>();
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [error, setError] = useState();

  useEffect(() => {
    if (escrow && escrow.token) {
      // fetch escrow token balance
      fetchTokenBalance(escrow.token, escrow.publicKey)
        .then((escrowTokenAccount) => {
          console.log({ escrowTokenAccount });
          setEscrowTokenAccount(escrowTokenAccount);

          // fetch metadata and json metadata (token may not have a Metaplex
          // Token Metadata account at all, e.g. a plain SPL mint)
          fetchMetadataByMint(escrow.token)
            .then((metadata) => {
              console.log({ metadata });
              setMetadata(metadata);
            })
            .catch((err) => console.error("Failed to fetch token metadata", err));
        })
        .catch((err) => console.error("Failed to fetch escrow token balance", err));
    }
  }, [escrow]);

  return (
    <Card className="flex flex-col rounded-[20px] p-[22px]">
      <div className="mb-[18px] flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-[12px] bg-primary/12">
          {metadata?.image ? (
            <img alt="" src={metadata.image} className="h-full w-full object-cover" />
          ) : (
            <Skeleton className="h-full w-full rounded-none" />
          )}
        </span>
        <div>
          <div className="text-[15px] font-semibold">$PNUT in escrow</div>
          <div className="text-[12px] text-muted-foreground">Fungible reserve</div>
        </div>
      </div>
      {escrowTokenAccount ? (
        <div className="text-[34px] font-bold tracking-[-0.02em] tabular-nums">
          {formatTokenAmount(escrowTokenAccount)}
        </div>
      ) : (
        <Skeleton className="h-9 w-32" />
      )}
      <div className="mt-1 truncate text-[12.5px] text-muted-foreground">
        {metadata ? metadata.name : "Token metadata unavailable"}
      </div>
    </Card>
  );
};

export default TokenEscrowSummary;
