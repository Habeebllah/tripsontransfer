import { showToast } from "@/lib/toast";
import { NavigateOptions } from "next/dist/shared/lib/app-router-context.shared-runtime";

export const handleSuccess = (
  message: string,
  push?: (href: string, options?: NavigateOptions) => void,
  path?: string,
) => {
  if (path && push) {
    showToast(message, "success");
    push(path);
  } else {
    showToast(message, "success");
  }
};

export const handleError = (message: string) => {
  showToast(message, "error");
};

export const StatusColorsMap = {
  cancelled: "bg-Red-0 border border-Red-0 text-Red-100",
  dispute: "bg-Red-0 border border-Red-0 text-Red-100",
  confirmed: "bg-[#DBEAFE] border border-[#DBEAFE] text-[#1447E6]",
  upcoming: "bg-[#DBEAFE] border border-[#DBEAFE] text-[#1447E6]",
  "in-progress": "bg-Yellow-0 border border-Yellow-50 text-Yellow-100",
  pending: "bg-Yellow-0 border border-Yellow-50 text-Yellow-100",
  completed: "bg-Primary-0 border border-Primary-300 text-Primary-900",
};
