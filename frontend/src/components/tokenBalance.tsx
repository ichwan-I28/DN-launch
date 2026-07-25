"use client";

import fetchUserTokenAccount from "@/lib/fetchUserTokenAccount";
import useTokenStore from "@/store/useTokenStore";
import useUmiStore from "@/store/useUmiStore";
import { useEffect } from "react";
import { Skeleton } from "./ui/skeleton";
import TokenImage from "@/assets/images/token.png";
import { formatTokenAmount } from "@/lib/utils";

const TokenBalance = () => {
  const umiSigner = useUmiStore().signer;
  const { updateTokenAccount, tokenAccount } = useTokenStore();

  useEffect(() => {
    console.log(umiSigner);
    if (!umiSigner) {
      return;
    }
    console.log("fetching token account of user " + umiSigner.publicKey);
    fetchUserTokenAccount()
      .then((account) => {
        updateTokenAccount(account);
      })
      .catch((e) => {
        if (
          e.message.includes(
            "The account of type [Token] was not found at the provided address"
          )
        ) {
          updateTokenAccount(null);
        }
      });
  }, [umiSigner, updateTokenAccount]);

  return (
    <div className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
      <img
        src={TokenImage.src}
        className="h-4 w-4 shrink-0 rounded-full object-cover"
        alt="token image"
      />
      {tokenAccount || tokenAccount === null ? (
        <span>
          Balance:{" "}
          <span className="font-semibold text-foreground tabular-nums">
            {tokenAccount === null ? "0" : formatTokenAmount(tokenAccount)}
          </span>
        </span>
      ) : (
        <Skeleton className="h-4 w-24" />
      )}
    </div>
  );
};

export default TokenBalance;
