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

  // {
  //   href: "/privacy-policy",
  //   text: t("link_privacy_policy"),
  // },
  // {
  //   href: "/privacy-policy",
  //   text: t("link_service_agreement"),
  // },
  // {
  //   href: "/privacy-policy",
  //   text: t("link_terms_and_condition"),
  // },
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
    href: "/airport-transfer",
    text: t("link_airport_transfer"),
    isNew: false,
    icon: AirportIcon,
  },
  {
    href: "/vip-transfer",
    text: t("link_vip_transfer"),
    isNew: false,
    icon: VipIcon,
  },
  {
    href: "#",
    text: "Long-Distance Ride-Hire",
    isNew: true,
    icon: LongDistanceIcon,
  },
  {
    href: "#",
    text: "City-to-City Ride-Hire",
    isNew: true,
    icon: CityIcon,
  },
  {
    href: "#",
    text: "Airport Pick-Up & Drop-Off",
    isNew: true,
    icon: PlaneLandingIcon,
  },
  {
    href: "#",
    text: "Passenger Transfer",
    isNew: true,
    icon: PassengerIcon,
  },
  {
    href: "#",
    text: "Item Delivery",
    isNew: true,
    icon: ItemDeliveryIcon,
  },
  {
    href: "/bus-rental",
    text: t("link_bus_rental"),
    isNew: false,
    icon: BusRentalIcon,
  },
];
