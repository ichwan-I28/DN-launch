"use client";

import { useEffect, useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";
import { DasApiAssetList } from "@metaplex-foundation/digital-asset-standard-api";
import fetchEscrowAssets from "@/lib/fetchEscrowAssets";
import mintTestNft from "@/lib/mpl-hybrid/mintTestNft";
import { toast } from "@/hooks/use-toast";
import NftGrid from "./nftGrid";

const NftEscrow = () => {
  const [escrowAssets, setEscrowAssets] = useState<DasApiAssetList>();
  const [isFetching, setIsFetching] = useState(true);
  const [isMinting, setIsMinting] = useState(false);

  const escrowAddress = process.env.NEXT_PUBLIC_ESCROW;

  const loadEscrowAssets = () => {
    console.log("Fetching Escrow Assets");
    fetchEscrowAssets()
      .then((escrowAssets) => {
        console.log({ escrowAssets });
        setEscrowAssets(escrowAssets);
        setIsFetching(false);
      })
      .catch((error) => {
        console.error(error);
        setIsFetching(false);
      });
  };

  useEffect(() => {
    loadEscrowAssets();
  }, []);

  const handleMintTestNft = async () => {
    if (!escrowAddress) return;
    setIsMinting(true);
    try {
      await mintTestNft({
        owner: escrowAddress,
        name: `DNlaunch Test NFT #${escrowAssets?.total ?? 0}`,
      });
      toast({ title: "Success", description: "Test NFT minted into escrow" });
      loadEscrowAssets();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err?.message ?? "Failed to mint test NFT",
        variant: "destructive",
      });
    } finally {
      setIsMinting(false);
    }
  };

  return (
    <>
      {/* Stat card — sits beside TokenEscrowSummary in the parent's grid */}
      <Card className="flex flex-col rounded-[20px] p-[22px]">
        <div className="mb-[18px] flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-shell/18">
            <span className="text-[15px] font-semibold text-foreground/70">Art</span>
          </span>
          <div>
            <div className="text-[15px] font-semibold">Nuts in escrow</div>
            <div className="text-[12px] text-muted-foreground">Core NFTs available</div>
          </div>
        </div>
        {escrowAssets ? (
          <div className="text-[34px] font-bold tracking-[-0.02em] tabular-nums">
            {escrowAssets.total}
          </div>
        ) : (
          <Skeleton className="h-9 w-24" />
        )}
        <div className="mt-1 text-[12.5px] text-muted-foreground">
          Available to swap out of the shell
        </div>
      </Card>

      {/* Full-width thumbnail grid — spans both columns in the parent grid */}
      <Card className="flex flex-col gap-4 rounded-[20px] p-[22px] sm:col-span-2">
        <div className="flex items-center justify-between">
          <div className="text-[15px] font-semibold">
            Nuts held by escrow
          </div>
          <span className="text-[12.5px] text-muted-foreground">
            {escrowAssets ? `${escrowAssets.items.length} of ${escrowAssets.total}` : ""}
          </span>
        </div>
        <div className="flex w-full flex-1 flex-col items-center justify-center">
          {escrowAssets?.items.length == 0 && (
            <div className="flex flex-1 w-full flex-col items-center justify-center py-6">
              <div className="text-muted-foreground">No NFTs found in escrow.</div>
            </div>
          )}
          {escrowAssets && <NftGrid assets={escrowAssets.items} />}
        </div>
        <Button
          className="self-end rounded-[11px] font-semibold"
          onClick={handleMintTestNft}
          disabled={isMinting}
        >
          {isMinting ? "Minting..." : "Mint Test NFT into Escrow"}
        </Button>
      </Card>
    </>
  );
};

export default NftEscrow;
