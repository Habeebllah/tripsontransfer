import { TFunction } from "i18next";

export const getFooterLinks = (t: TFunction) => [
  {
    title: t("footer_core_services_text"),
    links: [
      {
        href: "?query=airport_transfer",
        text: t("link_airport_transfer"),
      },
      {
        href: "?query=vip_transfer",
        text: t("link_vip_transfer"),
      },
      {
        href: "?query=long_distance_ride_hire",
        text: t("footer_long_distance_ride_hire_text"),
      },
      {
        href: "?query=city_to_city_ride_hire",
        text: t("footer_city_to_city_ride_hire_text"),
      },
      {
        href: "?query=airport_pickup_dropoff",
        text: t("footer_airport_pickup_dropoff_text"),
      },
      {
        href: "?query=passenger_transfer",
        text: t("footer_passenger_transfer_text"),
      },
      {
        href: "?query=item_delivery",
        text: t("footer_item_delivery_text"),
      },
      {
        href: "?query=bus_rental",
        text: t("link_bus_rental"),
      },
    ],
  },
  {
    title: t("footer_company_text"),
    links: [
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
    ],
  },
  {
    title: t("link_contact_support"),
    links: [
      {
        href: "/support",
        text: t("link_get_help"),
      },
      {
        href: "/faqs",
        text: t("link_faqs"),
      },
      {
        href: "/driver-manual",
        text: "Driver Manual",
      },
      {
        href: "/passenger-manual",
        text: "Passenger Manual",
      },
    ],
  },
  {
    title: t("footer_legal_text"),
    links: [
      {
        text: t("link_privacy_policy"),
        href: "/privacy-policy",
      },
      // {
      //   text: "Cookies Policy",
      //   href: "/cookies-policy",
      // },
      // {
      //   text: t("link_cancellation_policy"),
      //   href: "/cancellation-policy",
      // },
      {
        text: t("link_operations_articles"),
        href: "/operations-articles",
      },
      {
        text: t("link_service_agreement"),
        href: "/service-agreement",
      },
      {
        text: t("link_terms_and_condition"),
        href: "/terms-of-use",
      },
      {
        // text: t("link_ride_cancellation_policy"),
        text: "Ride Cancellation & No-Show Policy with Guidelines",
        href: "/ride-cancellation-policy",
      },
    ],
  },
  {
    title: t("link_contact_us"),
    links: [
      {
        href: "mailto:info@GetTranzport.com",
        text: "info@GetTranzport.com",
      },
      {
        href: "mailto:support@GetTranzport.com",
        text: "support@GetTranzport.com",
      },
      {
        href: "tel:+14313342841",
        text: "+1 812-365-1362 (Call & SMS only)",
      },
      {
        href: "https://wa.me/14378710939",
        text: "+1 431-334-2841 (WhatsApp chat only)",
      },
    ],
  },
];

export const socialLinks = [
  {
    href: "http://x.com/gettranzport",
    icon: "/svgs/twitter.svg",
  },
  {
    href: "https://web.facebook.com/people/GetTranzportcom-Ubiquitous-Ride/61585955800003/?rdid=6b18mfwGHXsBL7kG",
    icon: "/svgs/facebook.svg",
  },
  {
    href: "https://www.instagram.com/gettranzport?igsh=b3Zsbm90OTNnM2F4",
    icon: "/svgs/instagram.svg",
  },
  {
    href: "https://www.linkedin.com/company/2-nice-rideshare-carpooling-transport-services-inc/",
    icon: "/svgs/linkedin.svg",
  },
  {
    href: "https://youtube.com/@gettranzportdotcom?si=pmwMVAhnXvBl7tT7",
    icon: "/svgs/youtube.svg",
  },
  {
    href: "https://www.tiktok.com/@getranzport.com?_r=1&_t=ZS-921QL9CkZs2",
    icon: "/svgs/tiktok.svg",
  },
];
