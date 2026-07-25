import { DasApiAsset } from "@metaplex-foundation/digital-asset-standard-api";
import NftPicker from "../nftPicker";
import { Card } from "../ui/card";
import CollectionImg from "@/assets/images/collectionImage.png";
import useEscrowStore from "@/store/useEscrowStore";
import { TradeState } from "./swapWrapper";
import { NO_REROLL_PATH, REROLL_PATH } from "@/lib/constants";

interface NftCardProps {
  tradeState: TradeState;
  setSelectedAsset: (selectedNft: DasApiAsset) => void;
  selectedAsset: DasApiAsset | undefined;
}

const NftCard = (props: NftCardProps) => {
  const { escrow } = useEscrowStore();

  const isRandomReceive =
    props.tradeState === TradeState.tokens && escrow?.path === REROLL_PATH;
  const isPickable =
    props.tradeState === TradeState.nft ||
    (props.tradeState === TradeState.tokens && escrow?.path === NO_REROLL_PATH);
  const helperText =
    props.tradeState === TradeState.nft ? "Change asset" : "Pick from shell";

  const card = (
    <Card className="flex w-full items-center gap-[13px] rounded-[18px] border bg-background p-[18px] shadow-none">
      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[14px] border">
        <img
          src={
            props.selectedAsset?.content?.links
              ? (
                  props.selectedAsset.content.links as unknown as {
                    image: string;
                  }
                ).image
              : CollectionImg.src
          }
          className="h-full w-full object-cover"
          alt="nft collection image"
        />
      </div>
      <div className="min-w-0">
        <div className="truncate text-[17px] font-semibold tracking-[-0.01em]">
          {isRandomReceive ? (
            "Receive Random NFT"
          ) : props.selectedAsset ? (
            props.selectedAsset.content?.metadata?.name
          ) : (
            <span className="text-muted-foreground">Select an NFT</span>
          )}
        </div>
        {isPickable && (
          <div className="mt-0.5 flex items-center gap-1 text-[12.5px] font-medium text-primary">
            {helperText}
            <span aria-hidden="true">→</span>
          </div>
        )}
      </div>
    </Card>
  );

  return (
    <>
      {isPickable ? (
        <NftPicker
          wallet={props.tradeState === TradeState.nft ? "user" : "escrow"}
          setSelectedAsset={(selectedNft) => {
            props.setSelectedAsset(selectedNft);
            console.log(selectedNft);
          }}
        >
          {card}
        </NftPicker>
      ) : (
        card
      )}
    </>
  );
};

export default NftCard;
