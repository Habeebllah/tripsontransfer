import { Api } from "./api";

export const createPaymentValidationApi = async (body: PaymentInfoPayload) => {
  return Api.post<PaymentInfoPayload, PaymentInfoResponse>(
    `/ride/payment/validate/`,
    body,
    true,
  );
};

export const createPaymentPayPalValidationApi = async (
  body: PaypalPaymentInfoPayload,
) => {
  return Api.post<PaypalPaymentInfoPayload, PaymentInfoResponse>(
    `/ride/payment/validate-paypal/`,
    body,
    true,
  );
};
