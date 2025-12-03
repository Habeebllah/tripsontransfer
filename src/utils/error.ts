import { ERROR_MESSAGES } from "@/helpers/status";

export const getErrorMessage = (statusCode: number) => {
  return (
    ERROR_MESSAGES[statusCode as keyof typeof ERROR_MESSAGES] ||
    ERROR_MESSAGES["default"]
  );
};
