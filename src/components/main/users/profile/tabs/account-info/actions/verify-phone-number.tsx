import { useEffect } from "react";
import InputOTPs from "@/components/auth/enter-otp/input-otps";
import ResendCode from "@/components/auth/enter-otp/resend-code";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import useVerifyPhoneNumber from "../../hooks/use-verify-phone-number";
import { Loader2 } from "lucide-react";
import { sendPhoneOTPAction } from "@/lib/actions/auth.action";
import { handleError, handleSuccess } from "@/helpers/status";

type VerifyPhoneNumberProps = {
  isVerified: boolean;
  phone: string;
};

export default function VerifyPhoneNumber({
  isVerified,
  phone,
}: VerifyPhoneNumberProps) {
  const {
    register,
    onSubmit,
    errors,
    isSubmitting,
    reset,
    openModal,
    setOpenModal,
  } = useVerifyPhoneNumber(phone);

  useEffect(() => {
    if (openModal) {
      const sendOTP = async () => {
        const rsp = await sendPhoneOTPAction({ phone });
        if (rsp?.error) {
          handleError(rsp?.message);
        } else {
          handleSuccess("OTP Sent Successful");
        }
      };
      sendOTP();
    }
  }, [openModal, phone]);

  return (
    <Dialog open={openModal} onOpenChange={setOpenModal}>
      <DialogTrigger
        disabled={isVerified}
        className={cn(
          "absolute top-[13px] right-2 rounded-full px-2 py-1 text-[10px] font-medium sm:right-4 sm:text-xs",
          isVerified
            ? "bg-green-100 text-green-800"
            : "bg-gray-200 text-gray-800",
        )}
      >
        {isVerified ? "Verified" : "Unverified"}
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto"
      >
        <DialogHeader className="pb-2 text-start!">
          <DialogTitle className="text-start!">Verify Phone number</DialogTitle>
        </DialogHeader>
        <div className="relative z-10 w-full space-y-8">
          <div className="space-y-1">
            <h2 className="text-Grey-900 relative text-2xl font-medium">
              OTP Verification
            </h2>
            <p className="text-Grey-500 max-w-[420px] text-sm font-normal md:text-base">
              We’ve sent the code to your {phone}, please check it and input the
              code
            </p>
          </div>
          <form onSubmit={onSubmit} className="relative space-y-2">
            <InputOTPs
              register={register("otp")}
              errorMessage={errors.otp}
              onComplete={onSubmit}
              disabled={isSubmitting}
            />
            {isSubmitting && (
              <div className="flex-center w-full">
                <Loader2 className="text-Secondary-900 size-4 animate-spin" />
              </div>
            )}
            <ResendCode email={""} phoneNumber={phone} resetOtpForm={reset} />
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
