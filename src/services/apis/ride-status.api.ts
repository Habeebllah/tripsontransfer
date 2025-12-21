import { Api } from "./api";

export const passengerConfirmStartTripRequestApi = async (
  id: string,
  body: StarTripPayload,
) => {
  return Api.post<StarTripPayload, RideTripStatusResponse>(
    `/ride/passenger/requests/${id}/confirm-started/`,
    body,
    true,
  );
};

export const passengerConfirmCompletedTripRequestApi = async (
  id: string,
  body: StarTripPayload,
) => {
  return Api.post<StarTripPayload, RideTripStatusResponse>(
    `/ride/passenger/requests/${id}/confirm-completed/`,
    body,
    true,
  );
};

export const startTripRequestApi = async (
  id: string,
  body: StarTripPayload,
) => {
  return Api.post<StarTripPayload, RideTripStatusResponse>(
    `/ride/requests/${id}/start/`,
    body,
    true,
  );
};

export const completeTripRequestApi = async (
  id: string,
  body: StarTripPayload,
) => {
  return Api.post<StarTripPayload, RideTripStatusResponse>(
    `/ride/requests/${id}/complete/`,
    body,
    true,
  );
};

export const tripFeedbackRequestApi = async (
  id: string,
  body: FeedbackTripPayload,
) => {
  return Api.post<FeedbackTripPayload, RideTripFeedback>(
    `/ride/requests/${id}/feedback/`,
    body,
    true,
  );
};

export const tipRequestApi = async (id: string, body: TipPayload) => {
  return Api.post<TipPayload, TipResponse>(
    `/ride/requests/${id}/tip/`,
    body,
    true,
  );
};
