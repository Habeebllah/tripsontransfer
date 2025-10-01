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