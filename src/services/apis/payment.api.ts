import { Api } from "./api";

export const createPaymentValidationApi = async (body: PaymentInfoPayload) => {
  return Api.post<PaymentInfoPayload, PaymentInfoResponse>(
    `/ride/payment/validate/`,
    body,
    true,
  );
};
