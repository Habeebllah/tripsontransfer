import { Api } from "./api";

export const getAllRideDeliveryRequestsApi = async () => {
  return Api.get<RideDeliveryRequestResponse>("/ride/delivery-requests/", true);
};

export const getSingleRideDeliveryRequestsApi = async (id: string) => {
  return Api.get<DeliveryRequest>(`/ride/delivery-requests/${id}/`, true);
};

export const getAllVehicleCategoriesApi = async () => {
  return Api.get<VehicleCateoryResponse>("/ride/vehicle-categories/", true);
};

export const getAllAvailableRidesApi = async () => {
  return Api.get<RideDriverAvailableRideResponse>(
    "/ride/driver/available-rides/",
    true,
  );
};

export const getAllDriverRideOffersApi = async () => {
  return Api.get<RideDriverMyOfferResponse>("/ride/driver/my-offers/", true);
};

export const getAllRideHourlyRequestsApi = async () => {
  return Api.get<RideHourlyRequestResponse>("/ride/hourly-requests/", true);
};

export const getSingleRideHourlyRequestsApi = async (id: string) => {
  return Api.get<HourlyRequest>(`/ride/hourly-requests/${id}/`, true);
};

export const getAllRidesRequestsApi = async () => {
  return Api.get<RidesRequestResponse>("/ride/passenger/offers/", true);
};

export const getSingleRidesRequestsApi = async (id: string) => {
  return Api.get<RidesRequest>(`/ride/passenger/offers/${id}/`, true);
};

export const getSingleRideOfferApi = async (id: string) => {
  return Api.get<RidesRequest>(`/ride/driver/offers/${id}/`, true);
};

export const createRideDeliveryRequestApi = async (
  body: DeliveryRequestPayload,
) => {
  return Api.post<DeliveryRequestPayload, DeliveryRequest>(
    "/ride/delivery-requests/create/",
    body,
    true,
  );
};

export const createRideHourlyRequestApi = async (
  body: HourlyRequestPayload,
) => {
  return Api.post<HourlyRequestPayload, HourlyRequest>(
    "/ride/hourly-requests/create/",
    body,
    true,
  );
};

export const createRidesRequestApi = async (body: RidesRequestPayload) => {
  return Api.post<RidesRequestPayload, RidesRequest>(
    "/ride/ride-requests/create/",
    body,
    true,
  );
};

export const createRideOfferRequestApi = async (
  body: RideOfferRequestPayload,
) => {
  return Api.post<RideOfferRequestPayload, RideOfferDetail>(
    "/ride/driver/offers/create/",
    body,
    true,
  );
};

export const updateRideOfferRequestApi = async (
  rideId: string,
  body: RideOfferRequestPayload,
) => {
  return Api.patch<RideOfferRequestPayload, RideOfferDetail>(
    `/ride/driver/offers/${rideId}/`,
    body,
    true,
  );
};

export const deleteRideOfferRequestApi = async (rideId: string) => {
  return Api.delete<{ rideId: string }, ApiResponse>(
    `/ride/driver/offers/${rideId}/`,
    { rideId },
    true,
  );
};
