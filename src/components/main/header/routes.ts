import { TFunction } from "i18next";

export const getMenuDrawerLinks = (t: TFunction) => [
  {
    href: "/about",
    text: t("link_about_us"),
  },
  {
    href: "/destinations",
    text: t("link_our_destinations"),
  },
  {
    href: "/business",
    text: t("link_for_business"),
  },
  {
    href: "/agents",
    text: t("link_for_agent"),
  },
  {
    href: "/airport-transfer",
    text: t("link_airport_transfer"),
  },
  {
    href: "/vip-transfer",
    text: t("link_vip_transfer"),
  },
  {
    href: "/bus-rental",
    text: t("link_bus_rental"),
  },
  {
    href: "/drivers",
    text: t("link_car_rental"),
  },
  {
    href: "/faqs",
    text: t("link_faqs"),
  },
  {
    href: "/contact-us",
    text: t("link_contact_support"),
  },
  {
    href: "/privacy-policy",
    text: t("link_privacy_policy"),
  },
  {
    href: "/privacy-policy",
    text: t("link_service_agreement"),
  },
  {
    href: "/privacy-policy",
    text: t("link_terms_and_condition"),
  },
];
