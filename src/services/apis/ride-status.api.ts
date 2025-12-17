import { Api } from "./api";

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