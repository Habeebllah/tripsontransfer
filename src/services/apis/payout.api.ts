import { Api } from "./api";

export const getRideEarningListApi = async (params?: RideEarningListParams) => {
  let reqUrl = `/ride/payouts/earnings/`;

  if (params?.is_paid_out) {
    reqUrl += `?is_paid_out=${encodeURIComponent(params.is_paid_out)}`;
  }

  if (params?.request_type) {
    reqUrl += `&request_type=${encodeURIComponent(params.request_type)}`;
  }

  if (params?.currency) {
    reqUrl += `&currency=${encodeURIComponent(params.currency)}`;
  }

  return Api.get<RideEarning[]>(reqUrl, true);
};

export const getRideEarningHistoryApi = async (status?: RideStatus) => {
  let reqUrl = `/ride/payouts/history/`;

  if (status) {
    reqUrl += `?status=${encodeURIComponent(status)}`;
  }

  return Api.get<PayoutHistory[]>(reqUrl, true);
};

export const getRideEarningSummaryApi = async () => {
  return Api.get<PayoutSummary>(`/ride/payouts/summary/`, true);
};

export const getPayoneerPaymentMethodApi = async () => {
  return Api.get<PayoutPaymentResponse>(
    `/ride/payouts/methods/payoneer/`,
    true,
  );
};

export const getPaypalPaymentMethodApi = async () => {
  return Api.get<PayoutPaymentResponse>(`/ride/payouts/methods/paypal/`, true);
};

export const getSinglePayoutApi = async (id: string) => {
  return Api.get<PayoutResponse>(`/ride/payouts/${id}/`, true);
};

export const createPaypayPaymentMethodApi = async (
  body: AddPaypalAccountPayload,
) => {
  return Api.post<AddPaypalAccountPayload, PayoutPaymentResponse>(
    "/ride/payouts/methods/paypal/",
    body,
    true,
  );
};

export const createPayoneerPaymentMethodApi = async (
  body: AddPayoneerAccountPayload,
) => {
  return Api.post<AddPayoneerAccountPayload, PayoutPaymentResponse>(
    "/ride/payouts/methods/payoneer/",
    body,
    true,
  );
};

export const createPayoutApi = async (body: CreatePayoutPayload) => {
  return Api.post<CreatePayoutPayload, PayoutResponse>(
    "/ride/payouts/trigger/",
    body,
    true,
  );
};
