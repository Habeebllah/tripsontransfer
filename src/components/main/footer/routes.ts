import { FooterSchema } from "@/types/translation";

export const getFooterLinks = (data: FooterSchema) => {
  try {
    const URLS = [
      [
        "?query=airport_transfer",
        "?query=vip_transfer",
        "?query=long_distance_ride_hire",
        "?query=city_to_city_ride_hire",
        "?query=airport_pickup_dropoff",
        "?query=passenger_transfer",
        "?query=item_delivery",
        "?query=bus_rental",
      ],
      ["/about", "/destinations", "/drivers", "/business", "/agents"],
      ["/support", "/faqs", "/driver-manual", "/passenger-manual"],
      [
        "/privacy-policy",
        "/operations-articles",
        "/service-agreement",
        "/terms-of-use",
        "/ride-cancellation-policy",
      ],
      [
        "mailto:info@GetTranzport.com",
        "mailto:support@GetTranzport.com",
        "tel:+18123651362",
        "https://wa.me/14313342841",
      ],
    ];

    return (["0", "1", "2", "3", "4"] as const).map((key, idx) => ({
      title: data[key].t,
      links: data[key].i.map((text, i) => ({
        href: URLS[idx][i] || "#",
        text,
      })),
    }));
  } catch (e) {
    console.error("Footer JSON Parse Error:", e);
    return [];
  }
};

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
