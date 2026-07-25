import { shortenAddress } from "@/lib/utils";
import useEscrowStore from "@/store/useEscrowStore";
import { EscrowV1 } from "@metaplex-foundation/mpl-hybrid";
import { Settings } from "lucide-react";
import UpdateEscrowForm from "../forms/updateEscrowForm";
import CreateEscrowForm from "../forms/createEscrowForm";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { NO_REROLL_PATH } from "@/lib/constants";

interface EscrowSettingsProps {
  escrowData: EscrowV1 | undefined;
}

const EscrowSettings = () => {
  const escrowAddress = process.env.NEXT_PUBLIC_ESCROW;
  const escrowData = useEscrowStore((s) => s.escrow);

  const fields = escrowData
    ? [
        { label: "Escrow name", value: escrowData.name },
        { label: "URI path", value: escrowData.uri },
        { label: "Token mint", value: shortenAddress(escrowData.token) },
        { label: "Collection", value: shortenAddress(escrowData.collection) },
        {
          label: "Tokens per swap",
          value: Number(escrowData.amount).toLocaleString(),
        },
        {
          label: "Token fee amount",
          value: Number(escrowData.feeAmount).toLocaleString(),
        },
        { label: "Min index", value: String(Number(escrowData.min)) },
        { label: "Max index", value: String(Number(escrowData.max)) },
      ]
    : [];

  return (
    <Card className="flex flex-col overflow-hidden rounded-[20px]">
      <div className="flex items-center justify-between border-b px-[22px] py-5">
        <div className="flex items-center gap-[11px]">
          <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[10px] bg-primary/12 text-primary">
            <Settings className="h-[18px] w-[18px]" />
          </span>
          <div>
            <div className="text-[16px] font-semibold">Escrow settings</div>
            <div className="text-[12.5px] text-muted-foreground">
              Live · dual-escrow swap
            </div>
          </div>
        </div>
        {escrowData && (
          <span className="shrink-0 rounded-full bg-primary/12 px-[11px] py-[5px] text-[11.5px] font-semibold text-primary">
            ACTIVE
          </span>
        )}
      </div>

      {!escrowAddress && (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 p-8">
          <div className="text-destructive">Escrow address not set in env</div>
        </div>
      )}

      {escrowData && (
        <div className="grid grid-cols-1 gap-4 p-[22px] sm:grid-cols-2">
          {fields.map((field) => (
            <label
              key={field.label}
              className="flex flex-col gap-[7px] text-[12px] font-semibold tracking-[0.01em] text-muted-foreground"
            >
              {field.label}
              <Input
                readOnly
                value={field.value}
                className="rounded-[10px] bg-background text-[14px] font-medium text-foreground"
              />
            </label>
          ))}
        </div>
      )}

      {escrowData && (
        <div className="flex flex-wrap items-center gap-3 px-[22px] pb-[22px]">
          <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-[13.5px] text-muted-foreground">
            Randomized selection:{" "}
            <span className="font-semibold text-foreground">
              {escrowData.path === NO_REROLL_PATH ? "Off" : "On"}
            </span>
          </span>
          <div className="flex-1" />
          <UpdateEscrowForm escrowData={escrowData} />
        </div>
      )}

      {escrowAddress && !escrowData && (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
          <div className="text-muted-foreground">
            No escrow found at this address yet.
          </div>
          <CreateEscrowForm />
        </div>
      )}
    </Card>
  );
};

export default EscrowSettings;
