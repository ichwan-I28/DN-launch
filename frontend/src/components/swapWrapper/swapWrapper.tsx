"use client";

import { toast } from "@/hooks/use-toast";
import Spinner from "@/icons/spinner";
import fetchEscrow from "@/lib/mpl-hybrid/fetchEscrow";
import swap from "@/lib/mpl-hybrid/swap";
import useEscrowStore from "@/store/useEscrowStore";
import { formatTokenAmount } from "@/lib/utils";
import { ArrowsUpDownIcon } from "@heroicons/react/24/outline";
import { DasApiAsset } from "@metaplex-foundation/digital-asset-standard-api";
import { useEffect, useState } from "react";
import TokenBalance from "../tokenBalance";
import { Button } from "../ui/button";
import NftCard from "./nftCard";
import TokenCard from "./tokenCard";
import { REROLL_PATH } from "@/lib/constants";

export enum TradeState {
  "nft",
  "tokens",
}

const SwapWrapper = () => {
  const [tradeState, setTradeState] = useState<TradeState>(TradeState.nft);
  const [selectedAsset, setSelectedAsset] = useState<DasApiAsset>();
  const [isTransacting, setIsTransacting] = useState(false);
  const { escrow } = useEscrowStore();

  const rerollEnabled = escrow?.path === REROLL_PATH;

  const handleSwap = async () => {
    setIsTransacting(true);
    console.log("Swapping", tradeState, selectedAsset);
    if (tradeState === TradeState.nft) {
      if (!selectedAsset) {
        toast({
          title: "No NFT selected",
          description: "Please select an NFT to swap",
          variant: "destructive",
        });
        setIsTransacting(false);

        return;
      }
    }
    else {
      if (!rerollEnabled && !selectedAsset) {
        toast({
          title: "No NFT selected",
          description: "Please select an NFT to receive",
          variant: "destructive",
        });
        setIsTransacting(false);
        return;
      }
    }

    swap({ swapOption: tradeState, selectedNft: selectedAsset })
      .then(() => {
        toast({
          title: "Swap Successful",
          description: "Your swap was successful",
        });
        setIsTransacting(false);
        setSelectedAsset(undefined);
      })
      .catch((error) => {
        console.log(error);
        toast({
          title: "Swap Error",
          description: error.message,
          variant: "destructive",
        });
      })
      .finally(() => setIsTransacting(false));
  };

  useEffect(() => {
    // Fetch/Refresh Escrow
    fetchEscrow()
      .then((escrowData) => {
        useEscrowStore.setState({ escrow: escrowData });
      })
      .catch((error) =>
        toast({ title: "Escrow Error", description: error.message })
      );
  }, []);

  const swapCtaLabel =
    tradeState === TradeState.nft
      ? "Crack open · reclaim $PNUT"
      : "Swap for a Nut";

  return (
    <div className="flex w-full flex-col items-center gap-9">
      {/* Hero */}
      <div className="max-w-[600px] px-2 text-center">
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-[12.5px] font-medium text-accent-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Live escrow{escrow?.name ? ` · ${escrow.name}` : ""}
        </div>
        <h1 className="mb-3 text-[34px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[42px] lg:text-[48px] lg:tracking-[-0.04em]">
          Trade <span className="text-primary">$PNUT</span> for a Nut, and back again.
        </h1>
        <p className="text-balance text-base leading-relaxed text-muted-foreground">
          A dual-escrow hybrid swap on Solana. Deposit a fixed batch of tokens
          to pull a Core NFT out of the shell — or crack one open to reclaim
          your tokens.
        </p>
      </div>

      {/* Swap card */}
      <div className="w-full max-w-[452px]">
        <div className="rounded-[24px] border bg-card p-[18px] shadow-[0_24px_60px_-30px_hsl(var(--foreground)/0.28)]">
          <div className="flex items-center justify-between px-1.5 pb-3">
            <span className="text-[13px] font-medium text-muted-foreground">
              You pay
            </span>
            <TokenBalance />
          </div>

          {tradeState === TradeState.nft ? (
            <NftCard
              tradeState={tradeState}
              setSelectedAsset={(asset) => setSelectedAsset(asset)}
              selectedAsset={selectedAsset}
            />
          ) : (
            <TokenCard tradeState={tradeState} />
          )}

          {/* Flip */}
          <div className="relative z-[3] flex h-0 justify-center">
            <button
              type="button"
              title="Flip direction"
              onClick={() => {
                if (tradeState === TradeState.nft) setTradeState(TradeState.tokens);
                else setTradeState(TradeState.nft);
                setSelectedAsset(undefined);
              }}
              className="-mt-[23px] grid h-[46px] w-[46px] place-items-center rounded-[14px] border-4 border-card bg-primary text-primary-foreground shadow-[0_4px_14px_hsl(var(--foreground)/0.14)] transition-transform hover:scale-[1.04]"
            >
              <ArrowsUpDownIcon className="h-[18px] w-[18px]" />
            </button>
          </div>

          <div className="flex items-center justify-between px-1.5 pb-3 pt-3">
            <span className="text-[13px] font-medium text-muted-foreground">
              You receive
            </span>
          </div>

          {tradeState === TradeState.nft ? (
            <TokenCard tradeState={tradeState} />
          ) : (
            <NftCard
              tradeState={tradeState}
              setSelectedAsset={setSelectedAsset}
              selectedAsset={selectedAsset}
            />
          )}

          {escrow && (
            <div className="px-1.5 pt-4 text-[13px]">
              <div className="flex items-center justify-between py-1">
                <span className="text-muted-foreground">Rate</span>
                <span className="font-semibold tabular-nums">
                  {formatTokenAmount(escrow.amount, 9)} $PNUT = 1 Nut
                </span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-muted-foreground">Escrow fee</span>
                <span className="font-semibold tabular-nums">
                  {formatTokenAmount(escrow.feeAmount, 9)} $PNUT +{" "}
                  {formatTokenAmount(escrow.solFeeAmount, 9)} SOL
                </span>
              </div>
            </div>
          )}

          <Button
            onClick={handleSwap}
            disabled={isTransacting}
            className="mt-2 w-full rounded-[15px] py-6 text-base font-semibold"
          >
            {isTransacting ? <Spinner className="h-4 w-4" /> : swapCtaLabel}
          </Button>
        </div>

        <p className="mx-auto mt-4 max-w-[360px] text-center text-xs text-muted-foreground">
          Powered by Metaplex MPL-404 hybrid escrow.{" "}
          {rerollEnabled ? "Randomized on-chain selection." : "Fixed selection."}
        </p>
      </div>
    </div>
  );
};

export default SwapWrapper;
