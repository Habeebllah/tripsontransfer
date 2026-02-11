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

export interface HeroSchema {
  h01: string;
  h02: string;
  h03: string;
  h04: string;
  rft_01: string;
  rt_02: string;
  rfplt_03: string;
  rpu_01: string;
  irt_12: string;
  ret_02: string;
  t1_0: string;
  ta_01: string;
  tk_02: string;
  tl_01: string;
  tk_001: string;
  tkd_001: string;
  tk_002: string;
  tkd_002: string;
  tk_003: string;
  tkd_003: string;
  gt__10: string;
  gd__10: string;
  hr_01: string;
  hrw_01: string;
  hrd_01: string;
  hrd_02: string;
  hrd_03: string;
  hrd_04: string;
  hrd_05: string;
  dl_01: string;
  dl_pt_01: string;
  dl_com_01: string;
  dl_com_01_pl: string;
  dl_com_01_dp: string;
  dt_01: string;
  dt_02: string;
  dt_03: string;
  dt_04: string;
  dt_05: string;
  dt_06: string;
  dt_07: string;
  dt_08: string;
  dt_09: string;
  dt_10: string;
  dt_11: string;
  dt_12: string;
  dt_13: string;
  dt_14: string;
  dt_15: string;
}

export interface WhySchema {
  h01: string;
  h06: string;
  p01: string;
  ct_1: string;
  ct_2: string;
  ct_3: string;
  ct_4: string;
  cd_1: string;
  cd_2: string;
  cd_3: string;
  cd_4: string;
}

export interface VehiclesSchema {
  t_01: string;
  v_01: string;
  v_02: string;
  v_03: string;
  v_04: string;
  v_05: string;
  v_06: string;
  v_07: string;
  v_08: string;
  v_09: string;
  v_10: string;
}

export interface UserSectionSchema {
  h01: string;
  u_01: string;
  ud_01: string;
  u_02: string;
  ud_02: string;
  u_03: string;
  ud_03: string;
  u_04: string;
  ud_04: string;
}

export interface RouteSectionSchema {
  t_01: string;
  t_02: string;
  t_03: string;
  td_01: string;
  td_02: string;
  td_03: string;
}

export interface TestimonySectionSchema {
  t_h_t_01: string;
  t_h_t_06: string;
}

export interface FaqSectionSchema {
  h06: string;
  h01: string;
  hp1: string;
  lv1: string;
  lv_d1: string;
  q_01: string;
  a_01: string;
  q_02: string;
  a_02: string;
  q_03: string;
  a_03: string;
  q_04: string;
  a_04: string;
}

export interface CostructionInfoSchema {
  t: string;
  ucl_01: string;
}

export interface CookiesInfoSchema {
  t: string;
  cp_0: string;
  ct_1: string;
}

export interface ServicesContentSchema {
  t_0: string;
  td_0: string;
  td_f0: string[];

  t_1: string;
  td_1: string;
  td_f1: string[];

  t_2: string;
  td_2: string;
  td_f2: string[];

  t_3: string;
  td_3: string;
  td_f3: string[];

  t_4: string;
  td_4: string;
  td_f4: string[];

  t_5: string;
  td_5: string;
  td_f5: string[];

  t_6: string;
  td_6: string;
  td_f6: string[];

  t_7: string;
  td_7: string;
  td_f7: string[];
}

export interface AboutUsWhatWeOfferItem {
  t: string;
  d: string;
}

export interface AboutUsOtherOfferItem {
  t: string;
  l?: string[];
  d?: string;
}

export interface AboutUsSchema {
  h1: string;
  p_0: string;
  p_1: string;

  mi_t: string;
  mi_d: string;

  vi_t: string;
  vi_d: string;

  t_0w: string;
  t_0d: string;

  w_h1: string;

  wo: AboutUsWhatWeOfferItem[];
  oo: AboutUsOtherOfferItem[];
}

export interface CountryOfOperationSchema {
  ht_1: string;
  ht_2: string;
  ht_3: string;
  p_0: string;
  p_1: string;
  ga_1: string;
  oa_1: string;
  su_2: string;
  wt_01: string;
  wp_01: string;
  dis_01: string;
  dis_c_02: string;
  q_01: string;
  a_01: string;
  q_02: string;
  a_02: string;
  q_03: string;
  a_03: string;
  q_04: string;
  a_04: string;
}

export interface DriverSchema {
  t: string;
  d_01: string;
  d_02: string;
  w_t0: string;
  w_t1: string;
  f: AboutUsWhatWeOfferItem[];
}

export interface BusinessSchema {
  t: string;
  d_01: string;
  d_02: string;
  w_t0: string;
  w_t1: string;
  f: AboutUsWhatWeOfferItem[];
  q_01: string;
  a_01: string;
  q_02: string;
  a_02: string;
  q_03: string;
  a_03: string;
}

// Add this to your main translation interface if you have one
export interface RootTranslation {
  hero: {
    s: HeroSchema;
  };
  why: {
    s: WhySchema;
  };
  vehicles: {
    s: VehiclesSchema;
  };
  users_section: {
    s: UserSectionSchema;
  };
  route_section: {
    s: RouteSectionSchema;
  };
  testimony_section: {
    s: TestimonySectionSchema;
  };
  faq_section: {
    s: FaqSectionSchema;
  };
  others: {
    c_01n: {
      s: CostructionInfoSchema;
    };
    ci_01: {
      s: CookiesInfoSchema;
    };
    i_no: {
      s: ServicesContentSchema;
    };
  };
  about_us: {
    s: AboutUsSchema;
  };
  country_of_operation: {
    s: CountryOfOperationSchema;
  };
  driver: {
    s: DriverSchema;
  };
  business: {
    s: BusinessSchema;
  };
  agent: {
    s: BusinessSchema;
  };
}
