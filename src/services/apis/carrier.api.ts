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
  const url = `/carrier/vehicles/`;

  return Api.get<CarrierBrowseVehicleResponse>(url, true);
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

export const getVehicleDriverApi = async () => {
  const url = `/carrier/drivers/my-assignments/`;

  return Api.get<CarrierVehicleDriverResponse>(url, true);
};

export const getPreferredPickupAreasApi = async () => {
  const url = `/carrier/preferred-pickup-areas/`;
  return Api.get<CarrierPreferredPickupAreaResponse>(url, true);
};

export const getIndividualCarrierProfilesApi = async () => {
  return Api.get<IndividualCarrierResponse>(
    `/carrier/profiles/individual/`,
    true,
  );
};

export const getLegalCarrierProfilesApi = async () => {
  return Api.get<LegalCarrierResponse>(`/carrier/profiles/legal-entity/`, true);
};

export const getDigitalPassportPhotoApi = async () => {
  return Api.get<DocumentPhotoResponse>(
    `/carrier/documents/digital-passport-photo/`,
    true,
  );
};

export const getDriverLicenseBackApi = async () => {
  return Api.get<DocumentPhotoResponse>(
    `/carrier/documents/drivers-license-back/`,
    true,
  );
};

export const getDriverLicenseFrontApi = async () => {
  return Api.get<DocumentPhotoResponse>(
    `/carrier/documents/drivers-license-front/`,
    true,
  );
};

export const getSelfieWithDriversLicenseApi = async () => {
  return Api.get<DocumentPhotoResponse>(
    `/carrier/documents/selfie-with-license/`,
    true,
  );
};

export const getVehicleInsuranceApi = async () => {
  return Api.get<DocumentFileResponse>(
    `/carrier/documents/vehicle-insurance/`,
    true,
  );
};

export const getVehicleRegistrationCertificateApi = async () => {
  return Api.get<DocumentFileResponse>(
    `/carrier/documents/vehicle-registration/`,
    true,
  );
};

export const getVehicleSafetyInspectionApi = async () => {
  return Api.get<DocumentFileResponse>(
    `/carrier/documents/vehicle-registration/`,
    true,
  );
};

export const getVehicleTypeApi = async () => {
  return Api.get<VehiclTypePayload>(`/carrier/vehicle-types/create/`, true);
};

export const createVehicleApi = async (body: CarrierVehiclePayload) => {
  return Api.post<CarrierVehiclePayload, CarrierVehicleList>(
    "/carrier/vehicles/create/",
    body,
    true,
  );
};

export const createDriverVehicleApi = async (id: string, body: FormData) => {
  return Api.post<FormData, CarrierVehicleDriver>(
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

export const createCarrierPreferredPickupApi = async (
  body: CarrierPreferredPickupAreaPayload,
) => {
  return Api.post<
    CarrierPreferredPickupAreaPayload,
    CarrierPreferredPickupArea
  >("/carrier/preferred-pickup-areas/create/", body, true);
};

export const createCarrierIndividualProfileApi = async (
  body: CarrierProfilePayload,
) => {
  return Api.post<CarrierProfilePayload, ApiResponse>(
    "/carrier/profiles/individual/create/",
    body,
    true,
  );
};

export const createCarrierLegalProfileApi = async (
  body: CarrierLegalProfilePayload,
) => {
  return Api.post<CarrierLegalProfilePayload, ApiResponse>(
    "/carrier/profiles/legal-entity/create/",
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

export const createDigitalPassportPhotoApi = async (body: FormData) => {
  return Api.post<FormData, DocumentPhotoResponse>(
    `/carrier/documents/digital-passport-photo/`,
    body,
    true,
  );
};

export const createDriverLicenseBackApi = async (body: FormData) => {
  return Api.post<FormData, DocumentPhotoResponse>(
    `/carrier/documents/drivers-license-back/`,
    body,
    true,
  );
};

export const createDriverLicenseFrontApi = async (body: FormData) => {
  return Api.post<FormData, DocumentPhotoResponse>(
    `/carrier/documents/drivers-license-front/`,
    body,
    true,
  );
};

export const createSelfieWithDriversLicenseApi = async (body: FormData) => {
  return Api.post<FormData, DocumentPhotoResponse>(
    `/carrier/documents/selfie-with-license/`,
    body,
    true,
  );
};

export const createVehicleInsuranceApi = async (body: FormData) => {
  return Api.post<FormData, DocumentFileResponse>(
    `/carrier/documents/vehicle-insurance/`,
    body,
    true,
  );
};

export const createVehicleRegistrationCertificateApi = async (
  body: FormData,
) => {
  return Api.post<FormData, DocumentFileResponse>(
    `/carrier/documents/vehicle-registration/`,
    body,
    true,
  );
};

export const createVehicleSafetyInspectionApi = async (body: FormData) => {
  return Api.post<FormData, DocumentFileResponse>(
    `/carrier/documents/vehicle-registration/`,
    body,
    true,
  );
};

export const createVehicleTypeApi = async (body: VehiclTypePayload) => {
  return Api.post<VehiclTypePayload, VehicleTypeResponse>(
    `/carrier/vehicle-types/create/`,
    body,
    true,
  );
};

export const cancelTripRequestApi = async (
  id: string,
  body: CancelTripPayload,
) => {
  return Api.post<CancelTripPayload, RideTripStatusResponse>(
    `/ride/driver/requests/${id}/cancel/`,
    body,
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

export const updatePreferredPickUpAreaApi = async (
  id: string,
  body: CarrierPreferredPickupAreaPayload,
) => {
  return Api.patch<
    CarrierPreferredPickupAreaPayload,
    CarrierPreferredPickupArea
  >(`/carrier/preferred-pickup-areas/${id}/update/`, body, true);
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

export const deletePreferredPickUpAreaApi = async (id: string) => {
  return Api.delete<{ id: string }, CarrierPreferredPickupArea>(
    `/carrier/preferred-pickup-areas/${id}/delete/`,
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
