"use client";
import TokenImg from "@/assets/images/token.png";

import fetchAsset from "@/lib/das/fetchAsset";
import useEscrowStore from "@/store/useEscrowStore";
import useTokenStore from "@/store/useTokenStore";
import { useEffect, useState } from "react";
import { Card } from "../ui/card";
import { Skeleton } from "../ui/skeleton";
import { TradeState } from "./swapWrapper";
import { formatTokenAmount } from "@/lib/utils";

interface TokenCardProps {
  tradeState: TradeState;
}

const TokenCard = (props: TokenCardProps) => {
  const { escrow } = useEscrowStore();
  const { tokenAsset, updateTokenAsset } = useTokenStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tokenAsset && escrow?.token) {
      setLoading(true);
      fetchAsset(escrow.token).then((asset) => {
        updateTokenAsset(asset);
      });
    } else {
      setLoading(false);
    }
  }, [escrow, tokenAsset, updateTokenAsset]);

  return (
    <Card className="flex w-full items-center justify-between gap-4 rounded-[18px] border bg-background p-[18px] shadow-none">
      {escrow && !loading ? (
        <div className="min-w-0 truncate text-[34px] font-semibold tracking-[-0.02em] tabular-nums">
          {formatTokenAmount(escrow.amount, 9)}
        </div>
      ) : (
        <Skeleton className="h-9 w-32" />
      )}

      <div className="flex shrink-0 items-center gap-[9px] rounded-full border bg-background py-1.5 pl-1.5 pr-3.5">
        {tokenAsset ? (
          <img
            src={TokenImg.src}
            className="h-[30px] w-[30px] rounded-full object-cover"
            alt="token"
          />
        ) : (
          <Skeleton className="h-[30px] w-[30px] rounded-full" />
        )}
        <span className="text-[15px] font-semibold">
          {tokenAsset?.content?.metadata?.name ?? "$PNUT"}
        </span>
      </div>
    </Card>
  );
};

export default TokenCard;
