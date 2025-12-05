type VEHICLE_OFFERS =
  | "wifi"
  | "ac"
  | "charger"
  | "armored"
  | "water"
  | "disabled";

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

type CarrierBrowseVehicleResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: CarrierVehicleList[];
};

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
  status: string;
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

type CarrierVehicleDriverResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: CarrierVehicleDriver[];
};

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
