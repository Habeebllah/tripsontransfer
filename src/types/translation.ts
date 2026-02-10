import { SERVICE_ICON_MAP } from "@/components/main/header/routes";

export type ServiceKey = keyof typeof SERVICE_ICON_MAP;

export type MenuDrawerTranslation = {
  sections: {
    services: {
      title: string;
      items: {
        key: ServiceKey;
        label: string;
        isNew?: boolean;
      }[];
    };
    company: {
      title: string;
      items: {
        href: string;
        label: string;
      }[];
    };
    blogs: {
      title: string;
      items: {
        href: string;
        label: string;
      }[];
    };
    support: {
      title: string;
      items: {
        href: string;
        label: string;
      }[];
    };
    apps: {
      title: string;
    };
  };
};

export interface FooterAppsSection {
  t: string; // Title
  p: string; // Passenger text
  d: string; // Driver text
}

export interface MinifiedSection {
  t: string;
  i: string[];
}

export type MenuI18nStructure = Record<string, MinifiedSection>;

export interface FooterSchema {
  "0": MinifiedSection;
  "1": MinifiedSection;
  "2": MinifiedSection;
  "3": MinifiedSection;
  "4": MinifiedSection;
  "5": FooterAppsSection;
  "6": string; // social_title
}
