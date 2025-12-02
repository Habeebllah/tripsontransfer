type RideTab = "ride" | "hour" | "delivery";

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
  status: string;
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
  status: string;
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
  status: string;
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
  status: string;
};

type RidesRequest = {
  id: string;
  passenger: number;
  pickup: string;
  dropoff: string;
  pickup_date: string;
  pickup_time: string;
  dropoff_date: string;
  dropoff_time: string;
  status: string;
  is_instant: boolean;
  adults: number;
  kids: number;
  luggage: number;
  flight_number: string;
  name_to_hold: string;
  comment: string;
  vehicle_category: number;
  vehicle_category_name: string;
  distance: string;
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
  status: string;
  is_instant: boolean;
  kids: number;
  adults: number;
  luggage: number;
  vehicle_category: number;
  flight_number: string;
  name_to_hold: string;
  comment: string;
  distance: string;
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
