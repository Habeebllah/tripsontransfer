import AirportIcon from "./icons/airport-icon";
import VipIcon from "./icons/vip-icon";
import BusRentalIcon from "./icons/bus-rental-icon";
import LongDistanceIcon from "./icons/long-distance-icon";
import ItemDeliveryIcon from "./icons/item-delivery-icon";
import PassengerIcon from "./icons/passenger-icon";
import PlaneLandingIcon from "./icons/plane-landing-icon";
import CityIcon from "./icons/city-icon";

export const companyLinks = [
  {
    href: "/about",
    text: "About Us",
  },
  {
    href: "/destinations",
    text: "Countries of operations",
  },
  {
    href: "/drivers",
    text: "For drivers",
  },
  {
    href: "/business",
    text: "For business",
  },
  {
    href: "/agents",
    text: "For Agents",
  },
];

export const blogLinks = [
  {
    href: "/articles",
    text: "Articles",
  },
  {
    href: "/resources",
    text: "Resources",
  },
];

export const supportLinks = [
  {
    href: "/faqs",
    text: "FAQs",
  },
  {
    href: "/support",
    text: "Support",
  },
];

export const serviceLinks = [
  {
    href: "?query=airport_transfer",
    text: "Airport Transfer",
    isNew: false,
    icon: AirportIcon,
  },
  {
    href: "?query=vip_transfer",
    text: "VIP Transfer",
    isNew: false,
    icon: VipIcon,
  },
  {
    href: "?query=long_distance_ride_hire",
    text: "Long Distance Ride Hire",
    isNew: true,
    icon: LongDistanceIcon,
  },
  {
    href: "?query=city_to_city_ride_hire",
    text: "City to City Ride Hire",
    isNew: true,
    icon: CityIcon,
  },
  {
    href: "?query=airport_pickup_dropoff",
    text: "Airport Pickup & Dropoff",
    isNew: true,
    icon: PlaneLandingIcon,
  },
  {
    href: "?query=passenger_transfer",
    text: "Passenger Transfer",
    isNew: true,
    icon: PassengerIcon,
  },
  {
    href: "?query=item_delivery",
    text: "Item Delivery",
    isNew: true,
    icon: ItemDeliveryIcon,
  },
  {
    href: "?query=bus_rental",
    text: "Bus Rental",
    isNew: false,
    icon: BusRentalIcon,
  },
];
