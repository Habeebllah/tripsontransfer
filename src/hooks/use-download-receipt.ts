import { showToast } from "@/lib/toast";

export function useDownloadReceipt() {
  const downloadReceipt = async (
    tripId: string,
    request_type: OriginalRequestType,
  ) => {
    try {
      const res = await fetch(
        `/api/receipts/${tripId}?request_type=${request_type}`,
        {
          method: "GET",
        },
      );

      if (!res.ok) {
        throw new Error("Failed to download receipt");
      }

      const blob = await res.blob();

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `receipt-${tripId}.pdf`;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Receipt download error:", error);
      showToast("Failed to download receipt", "error");
    }
  };

  return { downloadReceipt };
}
