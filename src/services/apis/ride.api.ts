import { Api } from "./api";

export const getAllRideDeliveryRequestsApi = async () => {
  return Api.get<RideDeliveryRequestResponse>("/ride/delivery-requests/", true);
};

export const getSingleRideDeliveryRequestsApi = async (id: string) => {
  return Api.get<DeliveryRequest>(`/ride/delivery-requests/${id}/`, true);
};

export const getAllVehicleCategoriesApi = async (
  country?: string,
  page?: number,
) => {
  let reqUrl = `/ride/vehicle-categories/currency/`;

  if (page) {
    reqUrl += `?page=${encodeURIComponent(page)}`;
  }

  if (country) {
    reqUrl += `&country=${encodeURIComponent(country)}`;
  }

  return Api.get<VehicleCateoryResponse>(reqUrl, true);
};

export const getAllAvailableRidesApi = async () => {
  return Api.get<RideDriverAvailableRideResponse>(
    "/ride/driver/available-rides/",
    true,
  );
};

export const getAllDriverRideOffersApi = async ({ page }: { page: number }) => {
  let reqUrl = `/ride/driver/ride-offers/`;

  if (page) {
    reqUrl += `?page=${encodeURIComponent(page)}`;
  }

  return Api.get<RideDriverMyOfferResponse>(reqUrl, true);
};

export const getAllDriverHourlyOffersApi = async ({
  page,
}: {
  page: number;
}) => {
  let reqUrl = `/ride/driver/hourly-offers/`;

  if (page) {
    reqUrl += `?page=${encodeURIComponent(page)}`;
  }

  return Api.get<HourlyDriverMyOfferResponse>(reqUrl, true);
};
export const getAllDriverDeliveryOffersApi = async ({
  page,
}: {
  page: number;
}) => {
  let reqUrl = `/ride/driver/delivery-offers/`;

  if (page) {
    reqUrl += `?page=${encodeURIComponent(page)}`;
  }

  return Api.get<DeliveryDriverMyOfferResponse>(reqUrl, true);
};

export const getAllRideHourlyRequestsApi = async () => {
  return Api.get<RideHourlyRequestResponse>("/ride/hourly-requests/", true);
};

export const getSingleRideHourlyRequestsApi = async (id: string) => {
  return Api.get<HourlyRequest>(`/ride/hourly-requests/${id}/`, true);
};

export const getAllTripRequestsApi = async (page?: number) => {
  let url = "/ride/passenger/requests/";

  if (page) {
    url += `?page=${encodeURIComponent(page)}`;
  }

  return Api.get<TripRequestResponse>(url, true);
};

export const getSingleTripRequestsApi = async (
  id: string,
  request_type?: OriginalRequestType,
) => {
  let reqUrl = `/ride/passenger/requests/${id}/`;

  if (request_type) {
    reqUrl += `?request_type=${encodeURIComponent(request_type)}`;
  }

  return Api.get<TripPageOffer>(reqUrl, true);
};

export const getAllAvailableRidesOfferApi = async (id: string) => {
  return Api.get<TripRequestResponse>(
    `/ride/ride-requests/${id}/offers/`,
    true,
  );
};

// export const getSingleRideOfferApi = async (id: string) => {
//   return Api.get<RidesRequest>(`/ride/driver/offers/${id}/`, true);
// };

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
  return Api.post<RidesRequestPayload, RideRequest>(
    "/ride/ride-requests/create/",
    body,
    true,
  );
};

export const createRideOfferRequestApi = async (
  body: RideOfferRequestPayload,
) => {
  return Api.post<RideOfferRequestPayload, RideOfferDetail>(
    "/ride/driver/ride-offers/create/",
    body,
    true,
  );
};

export const createHourlyOfferRequestApi = async (
  body: HourlyOfferRequestPayload,
) => {
  return Api.post<HourlyOfferRequestPayload, HourlyOfferDetail>(
    "/ride/driver/hourly-offers/create/",
    body,
    true,
  );
};

export const createDeliveryOfferRequestApi = async (
  body: DeliveryOfferRequestPayload,
) => {
  return Api.post<DeliveryOfferRequestPayload, DeliveryOfferDetail>(
    "/ride/driver/delivery-offers/create/",
    body,
    true,
  );
};

export const acceptRideOfferRequestApi = async (offer_id: string) => {
  return Api.post<{ offer_id: string }, RideOfferDetail>(
    `/ride/offers/${offer_id}/accept/`,
    { offer_id },
    true,
  );
};

export const cancelOfferRequestApi = async (
  id: string,
  body: CancelTripPayload,
) => {
  return Api.post<CancelTripPayload, RideTripStatusResponse>(
    `/ride/passenger/requests/${id}/cancel/`,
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
