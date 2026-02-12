type VEHICLE_OFFERS =
  | "wifi"
  | "ac"
  | "charger"
  | "armored"
  | "water"
  | "disabled";
type MAKE_VEHICLE_OFFERS =
  | "has_wifi"
  | "has_ac"
  | "has_charger"
  | "has_armored"
  | "has_water"
  | "has_disabled";

type RequestType = "ride_offer" | "hourly_ride" | "delivery";

type RequestParamsType =
  | "new-request"
  | "my-request-offer"
  | "hourly-request"
  | "delivery-request";

type CarrierVehicleList = {
  id: string;
  carrier: number;
  carrier_email: string;
  brand: string;
  model: string;
  year: string;
  color: string;
  plate_number: string;
  no_of_passengers: number;
  no_of_luggage: number;
  wifi: boolean;
  ac: boolean;
  charger: boolean;
  armored: boolean;
  water: boolean;
  disabled: boolean;
  status: string;
  primary_picture: string;
  created_at: string;
  updated_at: string;
};

type CarrierBrowseVehicleResponse = ApiResponse &
  BackendPaginatedResponse<CarrierVehicleList>;

type CarrierVehiclePicture = {
  id: number;
  carrier_vehicle: number;
  picture: string;
  is_primary: boolean;
  created_at: string;
  updated_at: string;
};

type CarrierVehicleDriver = {
  id: number;
  carrier_vehicle: number;
  driver: number;
  driver_email: string;
  fullname: string;
  email: string;
  role: string;
  government_id_card: string;
  letter_of_authorization: string;
  status: string;
  created_at: string;
  updated_at: string;
};

type SingleCarrierVehicleList = CarrierVehicleList & {
  pictures: CarrierVehiclePicture[];
  drivers: CarrierVehicleDriver[];
};

type CarrierVehicleDriverPayload = {
  carrier_vehicle: number;
  driver: number;
  fullname: string;
  email: string;
  role: string;
  government_id_card: string;
  letter_of_authorization: string;
  status: string;
};

type CarrierVehiclePayload = {
  brand: string;
  model: string;
  year: string;
  color: string;
  plate_number: string;
  no_of_passengers: number;
  no_of_luggage: number;
  wifi?: boolean;
  ac?: boolean;
  charger?: boolean;
  armored?: boolean;
  water?: boolean;
  disabled?: boolean;
};

type CarrierVehicleForDriverPayload = {
  driver: number;
  fullname: string;
  email: string;
  role: string;
  government_id_card: string;
  letter_of_authorization: string;
  status: string;
};

type CarrierVehicleDriverResponse = ApiResponse &
  BackendPaginatedResponse<CarrierVehicleDriver>;

type CarrierVehiclePictureResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: CarrierVehiclePicture[];
};

type CarrierVehiclePicturePayload = {
  picture: string;
  is_primary: boolean;
};

interface PassengerInfo {
  id: number;
  fullname: string;
}

interface VehicleCategoryInfo {
  id: number;
  name: string;
  no_of_passengers: number;
  no_of_bags: number;
  min_estimated_price_per_km: string;
  max_estimated_price_per_km: string;
  description: string;
}

interface RideOffer {
  id: number;
  book_id: string;
  passenger_info: PassengerInfo;
  pickup: string;
  dropoff: string;
  pickup_date: string;
  pickup_time: string;
  dropoff_date: string | null;
  dropoff_time: string | null;
  status: RideStatus;
  is_instant: boolean;
  kids: number;
  adults: number;
  luggage: number;
  vehicle_category: number;
  vehicle_category_name: string;
  vehicle_category_info: VehicleCategoryInfo;
  recommended_price: string;
  flight_number: string | null;
  name_to_hold: string | null;
  comment: string;
  distance: string;
  estimated_time: string;
  distance_unit: string;
  request_type: RequestType;
  created_at: string;
  updated_at: string;
}

interface DeliveryOffer {
  id: number;
  book_id: string;
  passenger_info: PassengerInfo;
  pickup_address: string;
  dropoff_address: string;
  is_instant: boolean;
  date: string;
  time: string;
  comment: string;
  package_type: string;
  distance: string;
  status: RideStatus;
  estimated_time: string;
  distance_unit: string;
  recommended_price: string;
  request_type: RequestType;
  created_at: string;
  updated_at: string;
}

interface HourlyRequestOffer {
  id: number;
  book_id: string;
  passenger_info: PassengerInfo;
  pickup_address: string;
  dropoff_address: string;
  is_instant: boolean;
  pickup_date: string;
  pickup_time: string;
  dropoff_date: string | null;
  dropoff_time: string | null;
  duration_hours: string;
  adults: number;
  kids: number;
  luggage: number;
  flight_number: string | null;
  name_to_hold: string | null;
  comment: string | null;
  vehicle_category: number | null;
  vehicle_category_name: string;
  vehicle_category_info: VehicleCategoryInfo;
  status: RideStatus;
  request_type: RequestType;
  currency: string;
  recommended_price: string;
  estimated_time: string;
  distance_unit: string;
  distance: string;
  created_at: string;
  updated_at: string;
}

interface AllAvailableRequestsResponse {
  ride_offers: RideOffer[];
  deliveries: DeliveryOffer[];
  hourly_rides: HourlyRequestOffer[];
  total_count: number;
  ride_offers_count: number;
  deliveries_count: number;
  hourly_rides_count: number;
}

type AllAvailableRidesResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: RideOffer[];
};

type CarrierPreferredPickupAreaPayload = {
  country: string;
  state: string;
  cities: Record<number, string>;
};

type CarrierPreferredPickupArea = {
  id: number;
  carrier: number;
  carrier_email: string;
  country: string;
  state: string;
  cities: Record<number, string>;
  created_at: string;
  updated_at: string;
};

type CarrierPreferredPickupAreaResponse = ApiResponse &
  BackendPaginatedResponse<CarrierPreferredPickupArea>;

type CarrierProfilePayload = {
  country: string;
  state: string;
  city: string;
  phone: string;
  address: string;
  email: string;
  fullname: string;
  tax_number?: string;
  languages?: string[];
};

type IndividualCarrierData = {
  id: number;
  carrier: number;
  carrier_email: string;

  fullname: string;
  email: string;
  phone: string;
  address: string;

  tax_number: string | null;

  city: string;
  state: string;
  country: string;

  languages: string[];

  created_at: string;
  updated_at: string;
};

type IndividualCarrierResponse = ApiResponse & IndividualCarrierData;

type CarrierLegalProfilePayload = {
  account_handler_fullname: string;
  account_handler_address: string;
  company_name: string;
  email: string;
  phone: string;
  company_address: string;
  city: string;
  state: string;
  country: string;
  company_registration_number?: string;
  company_tax_number?: string;
  languages: string[];
};

type LegalCarrierData = {
  id: number;
  carrier: number;
  carrier_email: string;

  account_handler_fullname: string;
  account_handler_address: string;

  company_name: string;
  email: string;
  phone: string;

  company_address: string;
  company_registration_number: string | null;
  company_tax_number: string | null;

  languages: string[];

  city: string;
  state: string;
  country: string;

  created_at: string;
  updated_at: string;
};

type LegalCarrierResponse = ApiResponse & LegalCarrierData;

type BackendDocumentStatus =
  | "pending"
  | "under_review"
  | "verified"
  | "rejected";

type DocumentServerKey =
  | "digitalPassport"
  | "selfieWithDl"
  | "vehicleReg"
  | "dlFront"
  | "dlBack"
  | "insurance"
  | "vehicleInspection";

type DocumentPhotoResponse = {
  id: number;
  carrier: number;
  carrier_email: string;
  photo: string;
  photo_url: string;
  status: BackendDocumentStatus;
  created_at: string;
  updated_at: string;
};

type DocumentFileResponse = {
  id: number;
  carrier: number;
  carrier_email: string;
  document: string;
  document_url: string;
  status: BackendDocumentStatus;
  created_at: string;
  updated_at: string;
};

type VehiclTypePayload = {
  economy: boolean;
  comfort: boolean;
  van: boolean;
  premium: boolean;
  suv: boolean;
  business: boolean;
  minibus: boolean;
  bus: boolean;
  vip: boolean;
  delivery: boolean;
};

type VehicleTypeResponse = {
  id: number;
  carrier: number;
  carrier_email: string;
  economy: boolean;
  comfort: boolean;
  van: boolean;
  premium: boolean;
  suv: boolean;
  business: boolean;
  minibus: boolean;
  vip: boolean;
  parcel: boolean;
  created_at: string;
  updated_at: string;
};
