type RideTab = "ride" | "hour" | "delivery";
type OriginalRequestType = "ride" | "delivery" | "hourly";

type RideStatus =
  | "requesting_offers"
  | "cancelled"
  | "failed"
  | "confirmed"
  | "completed"
  | "in_progress"
  | "processing"
  | "accepted"
  | "pending"
  | "withdrawn";

type DeliveryRequest = {
  id: number;
  book_id: string;
  request_type: OriginalRequestType;
  package_type: string;
  comment: string;
  pickup_address: string;
  pickup_location: string;
  dropoff_address: string;
  dropoff_location: string;

  distance: string;
  distance_unit: string;
  estimated_time: string;
  recommended_price: string;
  vehicle_category: number;
  vehicle_category_details: VehicleCategory;
  vehicle_category_name: string;

  time: string;
  scheduled_time: string;

  date: string;
  scheduled_date: string;

  offers_count: number;
  offers: TripOffer[];

  created_at: string;
  updated_at: string;

  is_instant: boolean;
  offers_count: number;
  status: RideStatus;
  currency: string;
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
  currency: CurrencyCode;
};

type RideHourlyRequestResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: HourlyRequest[];
};

type HourlyRequest = {
  id: number;
  book_id: string;
  passenger: number;
  request_type: OriginalRequestType;
  status: RideStatus;
  is_instant: boolean;
  offers_count: number;
  currency: string;

  comment: string;

  adults: number;
  kids: number;
  luggage: number;

  pickup_address: string;
  pickup_location: string;
  pickup_date: string;
  pickup_time: string;

  offers_count: number;
  offers: TripOffer[];

  vehicle_category: number;
  vehicle_category_details: VehicleCategory;
  vehicle_category_name: string;

  dropoff_address: string;
  dropoff_location: string;
  dropoff_date: string;
  dropoff_time: string;

  duration_hours: string;

  flight_number: string;
  name_to_hold: string;

  scheduled_date: string;
  scheduled_time: string;

  vehicle_category: number;
  vehicle_category_name: string;

  vehicle_category_details: VehicleCategory;

  distance: string;
  distance_unit: string;
  estimated_time: string;
  recommended_price: string;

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
  distance: number;
  estimated_time: string;
  distance_unit: string;
  currency: CurrencyCode;
};

type RideRequest = {
  id: number;
  book_id: string;

  request_type: "ride";
  status: RideStatus;
  is_instant: boolean;
  offers_count: number;

  comment: string;

  adults: number;
  kids: number;
  luggage: number;

  pickup: string;
  pickup_location: string;
  pickup_date: string | null;
  pickup_time: string;

  dropoff: string;
  dropoff_location: string;
  dropoff_date: string | null;
  dropoff_time: string | null;

  distance: string;
  distance_unit: string;
  estimated_time: string;

  flight_number: string | null;
  name_to_hold: string | null;

  recommended_price: string;
  offers_count: number;
  offers: TripOffer[];

  scheduled_date: string;
  scheduled_time: string;

  vehicle_category: number;
  vehicle_category_name: string;

  vehicle_category_details: VehicleCategory;
  currency: string;
  created_at: string;
  updated_at: string;
};

type TripRequest = RideRequest & HourlyRequest & DeliveryRequest;

type TripRequestResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: TripRequest[];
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
  currency: CurrencyCode;
};

type VehicleCategory = {
  id: number;
  name: string;
  country: string;
  country_display: string;
  currency: string;
  currency_display: string;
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
  currency: string;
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
  comment: string;
  status: RideStatus;
  currency: string;
  created_at: string;
  updated_at: string;
};

type DeliveryOfferDetail = {
  id: number;
  driver: number;
  delivery_request: DeliveryRequest;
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
  estimated_pickup_time: string;
  estimated_delivery_time: string;
  comment: string;
  status: RideStatus;
  currency: string;
  created_at: string;
  updated_at: string;
};

type HourlyOfferDetail = {
  id: number;
  driver: number;
  hourly_request: HourlyRequest;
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
  comment: string;
  status: RideStatus;
  currency: string;
  created_at: string;
  updated_at: string;
};

type RideDriverMyOfferResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: RideOfferDetail[];
};

type HourlyDriverMyOfferResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: HourlyOfferDetail[];
};

type DeliveryDriverMyOfferResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: DeliveryOfferDetail[];
};

type RideOfferRequestPayload = {
  ride_offer_request: number;
  carrier_vehicle: number;
  carrier_vehicle_driver?: number;
  offer_price: string;
  offer_validity: string;
  comment?: string;
  has_wifi?: boolean;
  has_ac?: boolean;
  has_charger?: boolean;
  has_armored?: boolean;
  has_water?: boolean;
  has_disabled?: boolean;
};

type HourlyOfferRequestPayload = {
  hourly_request: number;
  carrier_vehicle: number;
  carrier_vehicle_driver?: number;
  offer_price: string;
  offer_validity: string;
  comment?: string;
  has_wifi?: boolean;
  has_ac?: boolean;
  has_charger?: boolean;
  has_armored?: boolean;
  has_water?: boolean;
  has_disabled?: boolean;
};

type DeliveryOfferRequestPayload = {
  delivery_request: number;
  carrier_vehicle: number;
  carrier_vehicle_driver?: number;
  offer_price: string;
  offer_validity: string;
  comment?: string;
};

type VehiclePictureResponse = {
  id: number;
  is_primary: boolean;
  url: string;
};

type DeliveryVehicleInfo = {
  id: number;
  brand: string;
  model: string;
  year: string;
  color: string;
  display_name: string;
  plate_number: string;
  no_of_passengers: number;
  no_of_luggage: number;
  primary_picture: string;
  pictures: VehiclePictureResponse[];
  amenities?: {
    list: string[];
    details: Record<string, boolean>;
  };
  status: string;
};

type DeliveryTripOffer = {
  id: number;
  offer_type: "delivery";

  offer_price: string;
  offer_validity: string;
  total_price: string;
  status: RideStatus;

  comment: string | null;

  estimated_pickup_time: string | null;
  estimated_delivery_time: string | null;

  driver_info: {
    id: number;
    carrier_id: string;
    fullname: string;
    email: string;
    phone: string;
    languages: string[];
    profile_picture: string | null;
  };

  delivery_request: DeliveryRequest;

  vehicle_info: DeliveryVehicleInfo;

  created_at: string;
  updated_at: string;
};

type HourlyTripOffer = {
  id: number;
  offer_type: "hourly";

  offer_price: string;
  offer_price_per_hour: string;
  offer_validity: string;
  total_price: string;
  status: RideStatus;

  comment: string | null;

  driver_info: {
    id: number;
    carrier_id: string;
    fullname: string;
    email: string;
    phone: string;
    languages: string[];
    profile_picture: string | null;
  };

  hourly_request: HourlyRequest;

  vehicle_info: DeliveryVehicleInfo;

  created_at: string;
  updated_at: string;
};

type TripOffer = {
  id: number;
  offer_type: "ride";
  carrier_id: string;
  driver: number;
  driver_email: string;
  driver_fullname: string;
  driver_phone: string;
  driver_languages: string[];
  driver_profile_picture: string;

  carrier_vehicle: number;
  carrier_vehicle_name: string;
  carrier_vehicle_email: string;
  carrier_vehicle_phone: string;
  carrier_vehicle_driver: number | null;

  offer_price: string;
  offer_validity: string;
  comment: string | null;

  has_wifi: boolean;
  has_ac: boolean;
  has_charger: boolean;
  has_armored: boolean;
  has_water: boolean;
  has_disabled: boolean;

  total_price: string;

  offer_amenities: string[];

  vehicle_details: CarrierVehiclePayload;
  vehicle_pictures: VehiclePictureResponse[];

  status: string;
  created_at: string;
  updated_at: string;
};

type TripOfferUnion = TripOffer | DeliveryTripOffer | HourlyTripOffer;

type TripPageOffer = {
  id: number;
  book_id: string;
  request_type: OriginalRequestType;

  pickup: string;
  dropoff: string;
  pickup_address: string;
  dropoff_address: string;
  pickup_date: string;
  pickup_time: string;
  date: string;
  time: string;
  dropoff_date: string;
  dropoff_time: string;

  status: RideStatus;
  is_instant: boolean;

  kids: number;
  adults: number;
  luggage: number;

  vehicle_category: number;
  vehicle_category_name: string;
  vehicle_category_details: VehicleCategory;

  recommended_price: string;
  flight_number: string;
  name_to_hold: string;
  comment: string;

  distance: string;
  distance_unit: string;
  estimated_time: string;

  offers_count: number;
  offers: TripOfferUnion[];
  package_type: string;
  pickup_address: string;

  currency: string;

  created_at: string;
  updated_at: string;
};

type CancelTripPayload = {
  request_type: OriginalRequestType;
  reason: string;
};

type StarTripPayload = {
  request_type: OriginalRequestType;
};

type RideTripStatusResponse = {
  success: boolean;
  message: string;
  request_id: number;
  book_id: string;
  request_type: OriginalRequestType;
  previous_status: RideStatus;
  new_status: RideStatus;
  started_at: string;
};

type FeedbackTripPayload = {
  request_type: OriginalRequestType;
  overall_rating: number;
  comment: string;
};

type RideTripFeedback = {
  id: number;
  request_type: OriginalRequestType;
  request_type_display: string;
  book_id: string;
  passenger: number;
  passenger_name: string;
  driver: number;
  driver_name: string;
  overall_rating: number;
  overall_rating_display: string;
  comment: string;
  status: "published" | "draft" | "hidden";
  status_display: string;
  is_editable: string;
  created_at: string;
  updated_at: string;
};

type TipPayload = {
  request_type: OriginalRequestType;
  amount: string;
  currency: CurrencyCode;
  payment_method: "stripe" | "paypal";
  payment_reference: string;
  message: string;
};

type TipResponse = {
  id: number;
  tip_id: string;
  request_type: OriginalRequestType;
  request_type_display: string;
  book_id: string;
  passenger: number;
  passenger_name: string;
  driver: number;
  driver_name: string;
  amount: string;
  currency: CurrencyCode;
  currency_display: string;
  payment_method: "stripe" | "paypal";
  payment_method_display: string;
  payment_reference: string;
  gateway_transaction_id: string;
  gateway_name: string;
  status: "pending" | "succeeded" | "processing" | "requires_action" | "failed";
  status_display: string;
  message: string;
  request_details: string;
  ip_address: string;
  user_agent: string;
  paid_at: string;
  created_at: string;
  updated_at: string;
};
