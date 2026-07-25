import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import fetchEscrowAssets from "@/lib/fetchEscrowAssets";
import fetchUserAssets from "@/lib/fetchUserAssets";
import { formatTokenAmount } from "@/lib/utils";
import useEscrowStore from "@/store/useEscrowStore";
import {
  DasApiAsset,
  DasApiAssetList,
} from "@metaplex-foundation/digital-asset-standard-api";
import { useEffect, useState } from "react";
import { Card } from "./ui/card";

const NftPicker = ({
  children,
  wallet,
  setSelectedAsset,
}: {
  children: React.ReactNode;
  name?: string;
  wallet: "user" | "escrow";
  setSelectedAsset: (asset: DasApiAsset) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [assets, setAssets] = useState<DasApiAssetList>();
  const escrow = useEscrowStore((s) => s.escrow);

  const handleSelection = (asset: DasApiAsset) => {
    setIsOpen(false);
    setSelectedAsset(asset);
  };

  useEffect(() => {
    if (!isOpen) return;
    console.log("fetching assets");
    setIsSearching(true);
    if (wallet === "user") {
      // fetch user assets
      fetchUserAssets().then((assets) => {
        console.log({ assets });
        setIsSearching(false);
        if (assets) {
          //sort assets by name
          setAssets(assets);
        }
      });
    } else if (wallet === "escrow") {
      // fetch escrow assets
      fetchEscrowAssets().then((assets) => {
        console.log({ assets });
        setIsSearching(false);
        if (assets) {
          //sort assets by name
          setAssets(assets);
        }
      });
    }
  }, [isOpen, wallet]);

  const priceLabel = escrow ? `${formatTokenAmount(escrow.amount, 9)} $PNUT` : undefined;

  const assetList = assets?.items
    .sort((a, b) =>
      a.content.metadata.name.localeCompare(
        b.content.metadata.name,
        undefined,
        { numeric: true }
      )
    )
    .map((asset) => {
      const image = asset.content.files?.length
        ? (asset.content.files[0]["cdn_uri"] as string)
        : asset.content.links
        ? (asset.content.links[
            "image" as keyof typeof asset.content.links
          ] as unknown as string)
        : "fallback.png";

      return (
        <Card
          key={asset.id}
          className="flex cursor-pointer flex-col gap-2 rounded-[14px] border border-transparent bg-transparent p-2 shadow-none transition-colors hover:border-primary hover:bg-primary/[0.08]"
          onClick={() => handleSelection(asset)}
        >
          <div className="aspect-square w-full overflow-hidden rounded-[12px] border">
            <img
              src={image}
              alt={asset.content.metadata.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="truncate text-[13.5px] font-semibold">
              {asset.content.metadata.name}
            </p>
            {priceLabel && (
              <p className="text-[11.5px] text-muted-foreground">{priceLabel}</p>
            )}
          </div>
        </Card>
      );
    });

  return (
    <Dialog
      onOpenChange={(o) => (o ? setIsOpen(true) : setIsOpen(false))}
      open={isOpen}
    >
      <DialogTrigger disabled={true} asChild className="cursor-pointer">
        {children}
      </DialogTrigger>
      <DialogContent className="flex h-full max-h-[82vh] w-full max-w-[600px] flex-col rounded-[22px] p-0">
        <DialogHeader className="border-b px-[22px] pb-[14px] pt-5 text-left">
          <DialogTitle className="text-[21px] font-bold tracking-[-0.02em]">
            Select an NFT from {wallet === "escrow" ? "escrow" : "your wallet"}
          </DialogTitle>
        </DialogHeader>

        {assetList && assetList.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 overflow-auto p-[18px] sm:grid-cols-3">
            {assetList}
          </div>
        ) : (
          !isSearching && (
            <div className="flex flex-1 flex-col justify-center w-full items-center">
              <div className="text-muted-foreground">No assets found!</div>
            </div>
          )
        )}
      </DialogContent>
    </Dialog>
  );
};

export default NftPicker;
