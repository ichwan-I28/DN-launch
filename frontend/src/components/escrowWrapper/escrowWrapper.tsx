"use client";

import { toast } from "@/hooks/use-toast";
import fetchEscrow from "@/lib/mpl-hybrid/fetchEscrow";
import useEscrowStore from "@/store/useEscrowStore";
import { useEffect } from "react";
import { Card } from "../ui/card";
import EscrowSettings from "./escowSettings";
import NftEscrow from "./nftEscrowSummary";
import TokenEscrowSummary from "./tokenEscrowSummary";

const EscrowWrapper = () => {
  const escrowData = useEscrowStore().escrow;

  useEffect(() => {
    fetchEscrow()
      .then((escrowData) => {
        useEscrowStore.setState({ escrow: escrowData });
      })
      .catch((error) =>
        toast({ title: "Escrow Error", description: error.message })
      );
  }, []);


  return (
    <div className="flex w-full max-w-[1024px] flex-1 flex-col items-center justify-center gap-[22px] p-8 lg:p-0">
      <div className="flex w-full flex-wrap items-end justify-between gap-5">
        <div>
          <div className="mb-2 text-[12.5px] uppercase tracking-[0.18em] text-muted-foreground">
            Creator console
          </div>
          <h1 className="text-[30px] font-bold leading-none tracking-[-0.035em] sm:text-[38px]">
            {escrowData?.name ?? "Escrow console"}
          </h1>
        </div>
      </div>

      <div className="grid w-full grid-cols-1 gap-[22px] lg:grid-cols-[1.15fr_1fr]">
        <EscrowSettings />
        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2">
          <TokenEscrowSummary />
          <NftEscrow />
        </div>
      </div>

      <Card className="flex w-full flex-col gap-6 rounded-[20px] p-[22px]">
        <div className="text-[15px] font-semibold">Costs and Fees</div>
        <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-3">
          <div className="w-full">
            <div className="text-[12px] text-muted-foreground">Token Swap Amount</div>
            <div className="mt-1 text-[16px] font-semibold tabular-nums">
              {escrowData && Number(escrowData.amount).toLocaleString()}
            </div>
          </div>
          <div className="w-full">
            <div className="text-[12px] text-muted-foreground">Token Swap Fee</div>
            <div className="mt-1 text-[16px] font-semibold tabular-nums">
              {escrowData && Number(escrowData.feeAmount).toLocaleString()}
            </div>
          </div>
          <div className="w-full">
            <div className="text-[12px] text-muted-foreground">Sol Swap Fee</div>
            <div className="mt-1 text-[16px] font-semibold tabular-nums">
              {escrowData && Number(escrowData.solFeeAmount).toLocaleString()}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EscrowWrapper;
