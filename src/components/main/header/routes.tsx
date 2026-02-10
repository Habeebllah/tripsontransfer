import AirportIcon from "./icons/airport-icon";
import VipIcon from "./icons/vip-icon";
import BusRentalIcon from "./icons/bus-rental-icon";
import LongDistanceIcon from "./icons/long-distance-icon";
import ItemDeliveryIcon from "./icons/item-delivery-icon";
import PassengerIcon from "./icons/passenger-icon";
import PlaneLandingIcon from "./icons/plane-landing-icon";
import CityIcon from "./icons/city-icon";
import { ServiceKey } from "@/types/translation";

export const SERVICE_ICON_MAP = {
  airport_transfer: () => <AirportIcon />,
  vip_transfer: () => <VipIcon />,
  long_distance: () => <LongDistanceIcon />,
  city_to_city: () => <CityIcon />,
  airport_pickup: () => <PlaneLandingIcon />,
  passenger_transfer: () => <PassengerIcon />,
  item_delivery: () => <ItemDeliveryIcon />,
  bus_rental: () => <BusRentalIcon />,
};

export const SERVICE_QUERY_MAP: Record<ServiceKey, string> = {
  airport_transfer: "?query=airport_transfer",
  vip_transfer: "?query=vip_transfer",
  long_distance: "?query=long_distance_ride_hire",
  city_to_city: "?query=city_to_city_ride_hire",
  airport_pickup: "?query=airport_pickup_dropoff",
  passenger_transfer: "?query=passenger_transfer",
  item_delivery: "?query=item_delivery",
  bus_rental: "?query=bus_rental",
};
