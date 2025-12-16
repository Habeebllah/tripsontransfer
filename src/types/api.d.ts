type GetOptions = {
  method: "GET";
  url: string;
};

type PostOptions<T> = {
  method: "POST";
  url: string;
  body: T | undefined;
};

type PutOptions<T> = {
  method: "PUT";
  url: string;
  body: T;
};

type PatchOptions<T> = {
  method: "PATCH";
  url: string;
  body: T;
};

type DeleteOptions<T> = {
  method: "DELETE";
  url: string;
  body: T | undefined;
};

type OptionsType<T> =
  | GetOptions
  | PostOptions<T>
  | PutOptions<T>
  | PatchOptions<T>
  | DeleteOptions<T>;

type ValidationErrorResponse = {
  errors: Record<string, string>[];
  message: string;
};

type PaymentErrorResponse = {
  error: string;
  details?: {
    error: string;
    [key: string]: string;
  };
};

type StandardErrorResponse = {
  message: string;
  description?: string;
};

type OAuthErrorResponse = {
  error: string;
  error_description: string;
};

type BackendErrorResponse =
  | ValidationErrorResponse
  | PaymentErrorResponse
  | StandardErrorResponse
  | OAuthErrorResponse
  | string;

type ApiError = {
  code: number;
  message: string; // user-facing
  description?: string; // extra context
  fieldErrors?: Record<string, string>;
  raw?: BackendErrorResponse; // actual backend response
};

type ApiSuccess<R> = {
  ok: true;
  status: number;
  body: R;
};

type ApiFailure = {
  ok: false;
  status: number;
  body: ApiError;
};

type ApiResponseType<R> = ApiSuccess<R> | ApiFailure;
