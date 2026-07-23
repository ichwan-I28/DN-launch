"use client";

import { useEffect, useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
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
    <Card className="flex flex-col flex-1 w-full p-8 gap-4">
      <div className="text-xl">
        NFT Escrow <span className="font-light">({escrowAssets?.total})</span>
      </div>
      <div className="flex flex-1 flex-col justify-center w-full items-center">
        {escrowAssets?.items.length == 0 && (
          <div className="flex flex-1 flex-col justify-center w-full items-center">
            <div className="text-red-500">No NFTs found in escrow.</div>
          </div>
        )}
        {escrowAssets && <NftGrid assets={escrowAssets.items} />}
      </div>
      <Button
        className="self-end"
        onClick={handleMintTestNft}
        disabled={isMinting}
      >
        {isMinting ? "Minting..." : "Mint Test NFT into Escrow"}
      </Button>
    </Card>
  );
};

export default NftEscrow;
