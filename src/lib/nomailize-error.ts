export function normalizeApiError(
  response: Response,
  errorBody: BackendErrorResponse,
): ApiError {
  const base: ApiError = {
    code: response.status,
    message: "An error occurred",
    raw: errorBody,
  };

  if (typeof errorBody === "string") {
    base.message = errorBody;
    base.description = errorBody;
    return base;
  }

  // Validation errors
  if ("errors" in errorBody && Array.isArray(errorBody.errors)) {
    const fieldErrors: Record<string, string> = {};
    errorBody.errors.forEach((err) => {
      const key = Object.keys(err)[0];
      fieldErrors[key] = err[key];
    });

    return {
      ...base,
      message: errorBody.message || "Validation failed",
      description: Object.values(fieldErrors)[0],
      fieldErrors,
    };
  }

   if ("error" in errorBody && typeof errorBody.error === "string") {
    return {
      ...base,
      message: errorBody.error,
      description: errorBody.error,
    };
  }

  // Payment / nested errors
  if ("error" in errorBody && "details" in errorBody) {
    return {
      ...base,
      message: errorBody.error,
      description: errorBody.details?.error,
    };
  }

  // OAuth errors
  if ("error" in errorBody && "error_description" in errorBody) {
    return {
      ...base,
      message: errorBody.error_description,
      description: errorBody.error_description,
    };
  }

  // Standard message-based errors
  if ("message" in errorBody) {
    return {
      ...base,
      message: errorBody.message,
      description: errorBody.message,
    };
  }

  return base;
}
