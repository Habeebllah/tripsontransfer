type RideTab = "ride" | "hour" | "delivery";

type RideStatus =
  | "requesting_offers"
  | "cancelled"
  | "confirmed"
  | "completed"
  | "pending";

type DeliveryRequest = {
  id: string;
  passenger: number;
  pickup_address: string;
  dropoff_address: string;
  is_instant: boolean;
  date: string;
  time: string;
  comment: string;
  package_type: string;
  status: RideStatus;
  created_at: string;
  updated_at: string;
};

type RideDeliveryRequestResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: DeliveryRequest[];
};

type DeliveryRequestPayload = {
  pickup_address: string;
  dropoff_address: string;
  is_instant: boolean;
  date: string;
  time: string;
  comment: string;
  package_type: string;
  distance: string;
  estimated_time: string;
  distance_unit: string;
};

type RideHourlyRequestResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: HourlyRequest[];
};

type HourlyRequest = {
  id: string;
  passenger: number;
  pickup_address: string;
  dropoff_address: string;
  is_instant: boolean;
  pickup_date: string;
  pickup_time: string;
  dropoff_date: string;
  dropoff_time: string;
  duration_hours: string;
  adults: number;
  kids: number;
  luggage: number;
  flight_number: string;
  name_to_hold: string;
  comment: string;
  vehicle_category: number;
  vehicle_category_name: string;
  status: RideStatus;
  created_at: string;
  updated_at: string;
};

type HourlyRequestPayload = {
  pickup_address: string;
  dropoff_address: string;
  is_instant: boolean;
  pickup_date: string;
  pickup_time: string;
  dropoff_date: string;
  dropoff_time: string;
  duration_hours: string;
  adults: number;
  kids: number;
  luggage: number;
  flight_number: string;
  name_to_hold: string;
  comment: string;
  vehicle_category: number;
};

type RidesRequest = {
  id: number;
  book_id: number;
  passenger: number;
  pickup: string;
  dropoff: string;
  pickup_date: string;
  pickup_time: string;
  dropoff_date: string;
  dropoff_time: string;
  status: RideStatus;
  is_instant: boolean;
  adults: number;
  kids: number;
  luggage: number;
  flight_number: string;
  name_to_hold: string;
  comment: string;
  vehicle_category: number;
  vehicle_category_name: string;
  recommended_price: string;
  distance: string;
  estimated_time: string;
  created_at: string;
  updated_at: string;
};

type RidesRequestResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: RidesRequest[];
};

type RidesRequestPayload = {
  pickup: string;
  dropoff: string;
  pickup_date: string;
  pickup_time: string;
  dropoff_date: string;
  dropoff_time: string;
  is_instant: boolean;
  kids: number;
  adults: number;
  luggage: number;
  vehicle_category: number;
  flight_number: string;
  name_to_hold: string;
  comment: string;
  distance: number;
  estimated_time: string;
  distance_unit: string;
};

type VehicleCategory = {
  id: number;
  name: string;
  no_of_passengers: number;
  no_of_bags: number;
  min_estimated_price_per_km: string;
  max_estimated_price_per_km: string;
  description: string;
  created_at: string;
  updated_at: string;
};

type VehicleCateoryResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: VehicleCategory[];
};

type RideDriverAvailableRide = {
  id: number;
  book_id: string;
  passenger: number;
  pickup: string;
  dropoff: string;
  pickup_date: string;
  pickup_time: string;
  dropoff_date: string;
  dropoff_time: string;
  status: RideStatus;
  is_instant: boolean;
  kids: number;
  adults: number;
  luggage: number;
  vehicle_category: number;
  vehicle_category_name: string;
  recommended_price: number | null;
  flight_number: string;
  name_to_hold: string;
  comment: string;
  distance: string;
  estimated_time: string | null;
  distance_unit: string | null;
  created_at: string;
  updated_at: string;
};

type RideDriverAvailableRideResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: RideDriverAvailableRide[];
};

type RideOfferDetail = {
  id: number;
  driver: number;
  ride_offer_request: RideDriverAvailableRide;
  carrier_vehicle: number;
  carrier_vehicle_name: string;
  carrier_vehicle_email: string;
  carrier_vehicle_phone: string;
  carrier_vehicle_driver: number;
  offer_price: string;
  offer_validity: string;
  has_wifi: boolean;
  has_ac: boolean;
  has_charger: boolean;
  has_armored: boolean;
  has_water: boolean;
  has_disabled: boolean;
  status: RideStatus;
  created_at: string;
  updated_at: string;
};

type RideDriverMyOfferResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: RideOfferDetail[];
};

type RideOfferRequestPayload = {
  ride_offer_request: number;
  carrier_vehicle: number;
  carrier_vehicle_driver: number;
  offer_price: string;
  offer_validity: string;
  has_wifi: boolean;
  has_ac: boolean;
  has_charger: boolean;
  has_armored: boolean;
  has_water: boolean;
  has_disabled: boolean;
};
