import { Api } from "./api";

export const getAllBrowseVehicleListsApi = async () => {
  return Api.get<CarrierBrowseVehicleResponse>("/carrier/browse/", true);
};

export const getSingleBrowseVehicleListApi = async (id: string) => {
  return Api.get<SingleCarrierVehicleList>(`/carrier/browse/${id}/`, true);
};

export const getSingleDriverVehicleApi = async (id: string) => {
  return Api.get<CarrierVehicleDriver>(`/carrier/drivers/${id}/`, true);
};

export const getAllVehiclesApi = async () => {
  return Api.get<CarrierBrowseVehicleResponse>("/carrier/vehicles/", true);
};

export const getAllAvailableRequestsApi = async () => {
  return Api.get<AllAvailableRequestsResponse>(
    "/carrier/requests/available/",
    true,
  );
};

export const getAllCarrierAvailableRidesApi = async () => {
  return Api.get<AllAvailableRidesResponse>("/carrier/requests/rides/", true);
};

export const getSingleRideRequestApi = async (id: string) => {
  return Api.get<RideOffer>(`/carrier/requests/rides/${id}/`, true);
};

export const getSingleVehicleApi = async (id: string) => {
  return Api.get<SingleCarrierVehicleList>(`/carrier/vehicles/${id}/`, true);
};

export const getVehiclePicturesApi = async (id: string) => {
  return Api.get<CarrierVehiclePictureResponse>(
    `/carrier/vehicles/${id}/pictures/`,
    true,
  );
};

export const getVehicleDriverApi = async (id: string) => {
  return Api.get<CarrierVehicleDriverResponse>(
    `/carrier/vehicles/${id}/drivers/`,
    true,
  );
};

export const createVehicleApi = async (body: CarrierVehiclePayload) => {
  return Api.post<CarrierVehiclePayload, CarrierVehicleList>(
    "/carrier/vehicles/create/",
    body,
    true,
  );
};

export const createDriverVehicleApi = async (
  id: string,
  body: CarrierVehicleForDriverPayload,
) => {
  return Api.post<CarrierVehicleForDriverPayload, CarrierVehicleDriver>(
    `/carrier/vehicles/${id}/drivers/create/`,
    body,
    true,
  );
};

export const createVehiclePicturesApi = async (id: string, body: FormData) => {
  return Api.post<FormData, CarrierVehiclePicture>(
    `/carrier/vehicles/${id}/pictures/create/`,
    body,
    true,
  );
};

export const pickVehicleDefaultPicturesApi = async (
  id: string,
  picture_id: string,
) => {
  return Api.post<{ picture_id: string }, ApiResponse>(
    `/carrier/vehicles/${id}/pictures/${picture_id}/set-primary/`,
    { picture_id },
    true,
  );
};

export const updateDriverVehicleApi = async (
  id: string,
  body: CarrierVehicleDriverPayload,
) => {
  return Api.patch<CarrierVehicleDriverPayload, CarrierVehicleDriver>(
    `/carrier/drivers/${id}/`,
    body,
    true,
  );
};

export const updateVehicleApi = async (
  id: string,
  body: CarrierVehiclePayload,
) => {
  return Api.patch<CarrierVehiclePayload, CarrierVehicleDriver>(
    `/carrier/vehicles/${id}/update/`,
    body,
    true,
  );
};

export const deleteDriverVehicleApi = async (id: string) => {
  return Api.delete<{ id: string }, ApiResponse>(
    `/carrier/drivers/${id}/delete/`,
    { id },
    true,
  );
};

export const deleteDriverPictureApi = async (id: string) => {
  return Api.delete<{ id: string }, ApiResponse>(
    `/carrier/pictures/${id}/delete/`,
    { id },
    true,
  );
};

export const deleteVehicleApi = async (id: string) => {
  return Api.delete<{ id: string }, ApiResponse>(
    `/carrier/vehicles/${id}/delete/`,
    { id },
    true,
  );
};
