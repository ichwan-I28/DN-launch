import { toast } from "@/hooks/use-toast";
import createEscrow from "@/lib/mpl-hybrid/createEscrow";
import fetchEscrow from "@/lib/mpl-hybrid/fetchEscrow";
import useEscrowStore from "@/store/useEscrowStore";
import { useState } from "react";
import Spinner from "@/icons/spinner";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const CreateEscrowForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reroll, setReroll] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = new FormData(e.currentTarget);

    const formData = {
      name: String(form.get("name")),
      metadataBaseUrl: String(form.get("metadataBaseUrl")),
      minIndex: Number(form.get("minIndex")),
      maxIndex: Number(form.get("maxIndex")),
      feeWalletAddress: String(form.get("feeWalletAddress")),
      tokenSwapCost: Number(form.get("tokenSwapCost")),
      tokenSwapFee: Number(form.get("tokenSwapFee")),
      solSwapFee: Number(form.get("solSwapFee")),
      reroll,
    };

    try {
      await createEscrow(formData);
      toast({
        title: "Success",
        description: "Escrow Created",
      });
      setIsOpen(false);
      const escrow = await fetchEscrow();
      useEscrowStore.setState({ escrow });
    } catch (err: any) {
      toast({
        title: "Error",
        description: err?.message ?? "Failed to create escrow",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(e) => setIsOpen(e)}>
      <DialogTrigger asChild>
        <Button className="rounded-[11px] font-semibold">Create Escrow</Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-4 rounded-[20px]">
        <DialogHeader>
          <DialogTitle>Create Escrow</DialogTitle>
          <DialogDescription>
            Initializes the escrow for the collection and token set in your
            environment config.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 overflow-y-auto pr-1" style={{ maxHeight: "60vh" }}>
          <div className="flex flex-col gap-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="name">Escrow Name</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="metadataBaseUrl">Metadata Base URI</Label>
              <Input id="metadataBaseUrl" name="metadataBaseUrl" required />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="feeWalletAddress">Fee Wallet</Label>
              <Input id="feeWalletAddress" name="feeWalletAddress" required />
            </div>
            <div className="flex gap-4">
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="minIndex">Min Index</Label>
                <Input
                  type="number"
                  id="minIndex"
                  name="minIndex"
                  defaultValue={0}
                  required
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="maxIndex">Max Index</Label>
                <Input
                  type="number"
                  id="maxIndex"
                  name="maxIndex"
                  defaultValue={0}
                  required
                />
              </div>
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="tokenSwapCost">Token Swap Amount</Label>
              <Input
                type="number"
                id="tokenSwapCost"
                name="tokenSwapCost"
                defaultValue={0}
                required
              />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="tokenSwapFee">Token Fee Amount</Label>
              <Input
                type="number"
                id="tokenSwapFee"
                name="tokenSwapFee"
                defaultValue={0}
                required
              />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="solSwapFee">Sol Fee Amount</Label>
              <Input
                type="number"
                id="solSwapFee"
                name="solSwapFee"
                defaultValue={0}
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="reroll"
                className="h-4 w-4"
                checked={reroll}
                onCheckedChange={(checked) => setReroll(checked === true)}
              />
              <label
                htmlFor="reroll"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Enable Reroll
              </label>
            </div>
          </div>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Spinner className="h-4 w-4" /> : "Submit"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateEscrowForm;
