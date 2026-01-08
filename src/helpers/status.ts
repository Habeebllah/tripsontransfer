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
  withdrawn: "bg-Red-0 border border-Red-0 text-Red-100",
  dispute: "bg-Red-0 border border-Red-0 text-Red-100",
  failed: "bg-Red-0 border border-Red-0 text-Red-100",
  confirmed: "bg-[#DBEAFE] border border-[#DBEAFE] text-[#1447E6]",
  upcoming: "bg-[#DBEAFE] border border-[#DBEAFE] text-[#1447E6]",
  in_progress: "bg-Yellow-0 border border-Yellow-50 text-Yellow-100",
  processing: "bg-Yellow-0 border border-Yellow-50 text-Yellow-100",
  pending: "bg-Yellow-0 border border-Yellow-50 text-Yellow-100",
  completed: "bg-Primary-0 border border-Primary-300 text-Primary-900",
  paid: "bg-Primary-0 border border-Primary-300 text-Primary-900",
  accepted: "bg-Primary-0 border border-Primary-300 text-Primary-900",
};

export const ERROR_MESSAGES = {
  400: {
    message: "Bad Request",
    description:
      "The request could not be understood by the server. Please try again.",
  },
  401: {
    message: "Unauthorized",
    description:
      "You are not authorized to access this resource. Please login and try again.",
  },
  403: {
    message: "Forbidden",
    description: "You do not have permission to access this resource.",
  },
  404: {
    message: "Resource Not Found",
    description:
      "The requested resource could not be found. Please check the URL and try again.",
  },
  408: {
    message: "Request Timeout",
    description:
      "The server timed out waiting for the request. Please try again later.",
  },
  429: {
    message: "Too Many Requests",
    description:
      "You have made too many requests in a short period. Please slow down and try again later.",
  },
  500: {
    message: "Server is unresponsive",
    description:
      "Oops, it looks like there's an issue with the server. Please try again later.",
  },
  502: {
    message: "Bad Gateway",
    description:
      "The server received an invalid response from the upstream server. Please try again later.",
  },
  503: {
    message: "Service Unavailable",
    description:
      "The server is temporarily unable to handle the request. Please try again later.",
  },
  504: {
    message: "Gateway Timeout",
    description:
      "The server didn’t receive a timely response. Please try again later.",
  },
  default: {
    message: "Unexpected Error",
    description: "An unexpected error occurred. Please try again.",
  },
};
