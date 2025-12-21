"use client";
import { Download, Loader2 } from "lucide-react";
import BaseButton from "../buttons/base-button";
import { useState } from "react";
import { useDownloadReceipt } from "@/hooks/use-download-receipt";
import { showToast } from "@/lib/toast";

type RenderDownloadReceiptProps = {
  tripId: string;
  request_type: OriginalRequestType;
};

export default function RenderDownloadReceipt({
  tripId,
  request_type,
}: RenderDownloadReceiptProps) {
  const [loading, setLoading] = useState(false);
  const { downloadReceipt } = useDownloadReceipt();

  const handleDownloadReceipt = async () => {
    if (!tripId || !request_type) {
      showToast("Missing trip ID or request type", "error");
      return;
    }

    setLoading(true);
    await downloadReceipt(tripId, request_type);
    setLoading(false);
  };

  return (
    <BaseButton
      onClick={handleDownloadReceipt}
      className="border-Grey-100 flex-center text-Grey-900! gap-2 border bg-white!"
    >
      {loading ? (
        <Loader2 className="animate-spin" />
      ) : (
        <>
          <Download className="size-5" />
          <span>Download Receipt</span>
        </>
      )}
    </BaseButton>
  );
}
