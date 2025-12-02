import { Api } from "./api";

export const getAllRideDeliveryRequestsApi = async () => {
  return Api.get<RideDeliveryRequestResponse>("/ride/delivery-requests/", true);
};

export const getSingleRideDeliveryRequestsApi = async (id: string) => {
  return Api.get<DeliveryRequest>(`/ride/delivery-requests/${id}/`, true);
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

export const getAllRideHourlyRequestsApi = async () => {
  return Api.get<RideHourlyRequestResponse>("/ride/hourly-requests/", true);
};

export const getSingleRideHourlyRequestsApi = async (id: string) => {
  return Api.get<HourlyRequest>(`/ride/hourly-requests/${id}/`, true);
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

export const getAllRidesRequestsApi = async () => {
  return Api.get<RidesRequestResponse>("/ride/ride-requests/", true);
};

export const getSingleRidesRequestsApi = async (id: string) => {
  return Api.get<RidesRequest>(`/ride/ride-requests/${id}/`, true);
};

export const createRidesRequestApi = async (body: RidesRequestPayload) => {
  return Api.post<RidesRequestPayload, RidesRequest>(
    "/ride/ride-requests/create/",
    body,
    true,
  );
};

export const getAllVehicleCategoriesApi = async () => {
  return Api.get<VehicleCateoryResponse>("/ride/vehicle-categories/", true);
};
