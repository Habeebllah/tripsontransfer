import {  MenuDrawerTranslation, MenuI18nStructure, ServiceKey } from "@/types/translation";
import { TFunction } from "i18next";


export function useMenuDrawerI18n(t: TFunction): MenuDrawerTranslation {
  // We get the raw object from i18next
  const data = t("menu_drawer.s", { returnObjects: true }) as MenuI18nStructure;

  const SERVICE_KEYS: ServiceKey[] = [
    "airport_transfer",
    "vip_transfer",
    "long_distance",
    "city_to_city",
    "airport_pickup",
    "passenger_transfer",
    "item_delivery",
    "bus_rental",
  ];

  const COMPANY_LINKS = [
    "/about",
    "/destinations",
    "/drivers",
    "/business",
    "/agents",
  ];
  const BLOG_LINKS = ["/articles", "/resources"];
  const SUPPORT_LINKS = ["/faqs", "/support"];

  const NEW_SERVICES: ServiceKey[] = [
    "long_distance",
    "city_to_city",
    "airport_pickup",
    "passenger_transfer",
    "item_delivery",
  ];

  return {
    sections: {
      services: {
        title: data["0"].t,
        items: data["0"].i!.map((label: string, index: number) => ({
          key: SERVICE_KEYS[index],
          label: label,
          isNew: NEW_SERVICES.includes(SERVICE_KEYS[index]),
        })),
      },
      company: {
        title: data["1"].t,
        items: data["1"].i!.map((label: string, index: number) => ({
          href: COMPANY_LINKS[index],
          label: label,
        })),
      },
      blogs: {
        title: data["2"].t,
        items: data["2"].i!.map((label: string, index: number) => ({
          href: BLOG_LINKS[index],
          label: label,
        })),
      },
      support: {
        title: data["3"].t,
        items: data["3"].i!.map((label: string, index: number) => ({
          href: SUPPORT_LINKS[index],
          label: label,
        })),
      },
      apps: {
        title: data["4"].t,
      },
    },
  };
}
