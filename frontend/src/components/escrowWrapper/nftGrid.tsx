import {
    DasApiAsset
} from "@metaplex-foundation/digital-asset-standard-api";

const NftGrid = ({ assets }: { assets: DasApiAsset[] }) => {

  const assetList = assets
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
        : "fallback.png";

      return (
        <div
          key={asset.id}
          className="relative aspect-square overflow-hidden rounded-[14px] border"
        >
          <img
            src={image}
            alt={asset.content.metadata.name}
            className="h-full w-full object-cover"
          />
          <span className="absolute bottom-1.5 left-1.5 rounded-md bg-background/82 px-[7px] py-0.5 text-[10.5px] font-semibold backdrop-blur">
            {asset.content.metadata.name}
          </span>
        </div>
      );
    });

  return (
    <div className="grid w-full grid-cols-2 gap-3 overflow-auto sm:grid-cols-4">
      {assetList}
    </div>
  );
};

export default NftGrid;
