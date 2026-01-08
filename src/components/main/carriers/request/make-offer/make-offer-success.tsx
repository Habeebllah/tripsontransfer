import BaseButton from "@/components/ui/buttons/base-button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";

type MakeOfferSuccessProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MakeOfferSuccess({
  isOpen,
  onClose,
}: MakeOfferSuccessProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto sm:max-w-[460px]"
      >
        <DialogHeader>
          <DialogTitle className="text-start"></DialogTitle>
        </DialogHeader>
        <div className="col-center gap-8 md:gap-10">
          <Image
            src={"/images/success.gif"}
            alt="success image"
            width={200}
            height={200}
          />
          <div className="col-center gap-4">
            <h2 className="text-center text-2xl font-bold">Offer Sent</h2>
            <p className="text-Grey-500 max-w-[380px] text-center text-base font-normal">
              Your fare price offer has been submitted to the Passenger. Keep
              your eyes on your email & mobile app for any selection update from
              the Passenger.
            </p>
          </div>
          <DialogClose asChild>
            <BaseButton
              href={`/carrier/request?tab=my-request-offer`}
              className="bg-Grey-900! hover:bg-Grey-90!"
            >
              Done
            </BaseButton>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
