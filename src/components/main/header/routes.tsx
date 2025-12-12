import { TFunction } from "i18next";
import AirportIcon from "./icons/airport-icon";
import VipIcon from "./icons/vip-icon";
import BusRentalIcon from "./icons/bus-rental-icon";
import LongDistanceIcon from "./icons/long-distance-icon";
import ItemDeliveryIcon from "./icons/item-delivery-icon";
import PassengerIcon from "./icons/passenger-icon";
import PlaneLandingIcon from "./icons/plane-landing-icon";
import CityIcon from "./icons/city-icon";

export const getCompanyMenuDrawerLinks = (t: TFunction) => [
  {
    href: "/about",
    text: t("link_about_us"),
  },
  {
    href: "/destinations",
    text: t("link_our_destinations"),
  },
  {
    href: "/drivers",
    text: t("link_car_rental"),
  },
  {
    href: "/business",
    text: t("link_for_business"),
  },
  {
    href: "/agents",
    text: t("link_for_agent"),
  },
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const getBlogMenuDrawerLinks = (t: TFunction) => [
  {
    href: "/articles",
    text: "Articles",
  },
  {
    href: "/resources",
    text: "Resources",
  },
];

export const getSupportMenuDrawerLinks = (t: TFunction) => [
  {
    href: "/faqs",
    text: t("link_faqs"),
  },
  {
    href: "/contact-us",
    text: t("link_contact_support"),
  },
];

export const getServiceMenuDrawerLinks = (t: TFunction) => [
  {
    href: "?query=airport_transfer",
    text: t("link_airport_transfer"),
    isNew: false,
    icon: AirportIcon,
  },
  {
    href: "?query=vip_transfer",
    text: t("link_vip_transfer"),
    isNew: false,
    icon: VipIcon,
  },
  {
    href: "?query=long_distance_ride_hire",
    text: t("footer_long_distance_ride_hire_text"),
    isNew: true,
    icon: LongDistanceIcon,
  },
  {
    href: "?query=city_to_city_ride_hire",
    text: t("footer_city_to_city_ride_hire_text"),
    isNew: true,
    icon: CityIcon,
  },
  {
    href: "?query=airport_pickup_dropoff",
    text: t("footer_airport_pickup_dropoff_text"),
    isNew: true,
    icon: PlaneLandingIcon,
  },
  {
    href: "?query=passenger_transfer",
    text: t("footer_passenger_transfer_text"),
    isNew: true,
    icon: PassengerIcon,
  },
  {
    href: "?query=item_delivery",
    text: t("footer_item_delivery_text"),
    isNew: true,
    icon: ItemDeliveryIcon,
  },
  {
    href: "?query=bus_rental",
    text: t("link_bus_rental"),
    isNew: false,
    icon: BusRentalIcon,
  },
];
