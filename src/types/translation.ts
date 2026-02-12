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
  "6": string;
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

export interface ContentItem {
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

  wo: ContentItem[];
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
  f: ContentItem[];
}

export interface BusinessSchema {
  t: string;
  d_01: string;
  d_02: string;
  w_t0: string;
  w_t1: string;
  f: ContentItem[];
  q_01: string;
  a_01: string;
  q_02: string;
  a_02: string;
  q_03: string;
  a_03: string;
}

export interface SupportCard {
  t: string;
  d: string;
  badge?: string;
  label?: string;
}

export interface SupportForm {
  t: string;
  d: string;
  l_01: string;
  lp_01: string;
  l_02: string;
  lp_02: string;
  l_03: string;
  lp_03: string;
  b_01: string;
}

export interface SupportSection {
  tag: string;
  t: string;
  cards: SupportCard[];
  form: SupportForm;
}

export interface FaqTabData {
  label: string;
  key: string;
  items: ContentItem[];
}

export interface FaqFooter {
  t: string;
  link: string;
}

export interface FaqSectionDataSchema {
  tag: string;
  t: string;
  tabs: FaqTabData[];
  footer: FaqFooter;
}

// Shared sub-types to keep things clean
export interface TitleDescription {
  title: string;
  description: string;
}

export interface TitleItems {
  title: string;
  items: string[];
}

// Module Specific Types
export interface ModuleLogin {
  title: string;
  description: string;
  methods_title: string;
  methods: string[];
  steps_title: string;
  steps: string[];
  system_behavior: TitleItems;
}

export interface ModuleHome {
  title: string;
  description: string;
  tabs_title: string;
  tabs: {
    new_requests: string;
    my_offers: string;
  };
  actions_title: string;
  actions: string[];
  footer_note: string;
}

export interface ModuleLifecycle {
  title: string;
  scheduled: TitleItems;
  confirmed: TitleDescription;
  in_progress: TitleDescription;
  completed: TitleDescription;
}

export interface ModuleCommunication {
  title: string;
  description: string;
  methods: {
    call: string;
    chat: string;
  };
  rules: TitleItems;
}

export interface ModuleEarnings {
  title: string;
  earnings: TitleDescription;
  pending: TitleDescription;
  payout_methods: TitleItems;
  history: TitleDescription;
}

export interface ModuleConfig {
  title: string;
  vehicles: {
    title: string;
    description: string;
    images: string[];
    footer: string;
  };
  capacity: TitleDescription;
  type_toggles: {
    title: string;
    description: string;
    list: string;
    on: string;
    off: string;
  };
}

export interface ModuleSimpleList {
  title: string;
  items: string[];
}

export interface ModuleSimpleDescription {
  title: string;
  description: string;
  example: string;
}

export interface ModuleKeyValueList {
  title: string;
  items: Record<string, string>;
}

// THE MAIN SCHEMA
export interface DriverManualDataSchema {
  header: {
    title: string;
    subtitle: string;
  };
  nav: {
    title: string;
    module_label: string;
  };
  modules: {
    m1: ModuleLogin;
    m2: ModuleHome;
    m3: ModuleLifecycle;
    m4: ModuleCommunication;
    m5: ModuleEarnings;
    m6: ModuleConfig;
    m7: ModuleSimpleList;
    m8: ModuleSimpleDescription;
    m9: { title: string; description: string; items: string[] };
    m10: ModuleKeyValueList;
    m11: ModuleKeyValueList;
    m12: ModuleKeyValueList;
  };
  footer: {
    text: string;
    link_text: string;
  };
}

export interface PassengerManualPart1 {
  header: { title: string; subtitle: string };
  nav: { title: string; module_label: string };
  m1: {
    title: string;
    description: string;
    methods_title: string;
    methods: string[];
    steps_title: string;
    steps: string[];
    system_behavior: { title: string; items: string[] };
  };
  m2: {
    title: string;
    types_title: string;
    types: string[];
    actions_title: string;
    actions: string[];
    next_steps: { title: string; text: string };
  };
}

export interface PassengerManualPart2 {
  m3: {
    title: string;
    description: string;
    actions_title: string;
    actions: string[];
    next_steps: { title: string; text: string };
  };
  m4: {
    title: string;
    methods_title: string;
    methods: string[];
    actions_title: string;
    actions: string[];
    after_payment: { title: string; items: string[] };
  };
  m5: {
    title: string;
    channels_title: string;
    channels: string[];
    rules_title: string;
    rules: string[];
    best_practice: { title: string; text: string };
  };
  m6: {
    title: string;
    items: {
      scheduled: { title: string; text: string };
      in_progress: { title: string; text: string };
      completed: { title: string; text: string };
      cancelled: { title: string; text: string };
    };
  };
}

export interface PassengerManualPart3 {
  m7: { title: string; p1: string; p2: string };
  m8: {
    title: string;
    description: string;
    receipts_title: string;
    items: string[];
  };
  m9: { title: string; description: string; note: string };
  m10: { title: string; items: string[] };
  notes: { title: string; items: string[] };
  footer: { text: string; link_text: string };
}

export interface PassengerManualData {
  header: { title: string; subtitle: string };
  nav: { title: string; module_label: string };
  modules: {
    m1: {
      title: string;
      description: string;
      methods_title: string;
      methods: string[];
      steps_title: string;
      steps: string[];
      system_behavior: { title: string; items: string[] };
    };
    m2: {
      title: string;
      types_title: string;
      types: string[];
      actions_title: string;
      actions: string[];
      next_steps: { title: string; text: string };
    };
    m3: {
      title: string;
      description: string;
      actions_title: string;
      actions: string[];
      next_steps: { title: string; text: string };
    };
    m4: {
      title: string;
      methods_title: string;
      methods: string[];
      actions_title: string;
      actions: string[];
      after_payment: { title: string; items: string[] };
    };
    m5: {
      title: string;
      channels_title: string;
      channels: string[];
      rules_title: string;
      rules: string[];
      best_practice: { title: string; text: string };
    };
    m6: {
      title: string;
      items: Record<string, { title: string; text: string }>;
    };
    m7: { title: string; p1: string; p2: string };
    m8: {
      title: string;
      description: string;
      receipts_title: string;
      items: string[];
    };
    m9: { title: string; description: string; note: string };
    m10: { title: string; items: string[] };
  };
  notes: { title: string; items: string[] };
  footer: { text: string; link_text: string };
}

export interface GenericItem {
  v1: string;
  v2: string[];
}

export interface PrivacyPolicySection {
  header: { v1: string; v2: string };
  sections: {
    s1: { v1: string; v2: string };
    s2: { v1: string; v2: string[] };
    s3: { v1: string; v2: GenericItem[] }; // Fixes the .map() error
    s4: { v1: string; v2: string[] };
    s5: { v1: string; v2: string[] };
    s6: { v1: string; v2: string; v3: string[]; v4: string };
    s7: { v1: string; v2: string; v3: string[] };
    s8: { v1: string; v2: string[] };
    s9: { v1: string; v2: string; v3: string[]; v4: string };
    s10: { v1: string; v2: string[]; v3: string };
    s11: { v1: string; v2: string };
    s12: { v1: string; v2: string[] };
    s13: { v1: string; v2: string };
    s14: { v1: string; v2: string };
    s15: { v1: string; v2: string };
    s16: { v1: string; v2: string[] };
  };
}

export interface OperationItem {
  v1: string; // Title
  v2: string; // Content/Text
}

export interface OperationsArticles {
  header: {
    v1: string;
    v2: string;
  };
  article_1: {
    s1_1: OperationItem;
    s1_2: OperationItem & { v3: string[] }; // v3 is the list
  };
  articles: OperationItem[]; // Standard Articles 2-16
}

export interface ServiceAgreementSection {
  v1: string; // Title
  v2?: string; // Subtext/Intro
  v3?: string[] | string; // List or single string
  v4?: string; // Footer or second intro
  v5?: string[]; // Second list
  v6?: string; // Final footer
}

export interface ServiceAgreementData {
  header?: { v1: string; v2: string };
  [key: `s${number}`]: ServiceAgreementSection;
}

export interface PolicySection {
  v1: string;
  v2?: string;
  v3?: string[] | string;
  v4?: string[] | string;
  v5?: string[] | string;
  v6?: string;
  v7?: string;
}

export interface PolicyData {
  header?: {
    v1: string;
    v2: string;
    v3: string;
    v4: string;
    v5: string;
    v6: string;
  };
  [key: `s${number}`]: PolicySection;
}

export interface RelatedUI {
  s1: { v1: string; v2: string }; // Articles Header
  s2: { v1: string; v2: string }; // Resources Header
  s3: { v1: string }; // Actions
  s4: {
    v1: string;
    v2: string;
    v3: string;
    v4: string;
    v5: string;
    v6: string;
    v7: string;
    v8: string;
    v9: string;
    v10: string;
  };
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
  support: {
    s: SupportSection;
  };
  faq: {
    s: FaqSectionDataSchema;
  };
  driver_manual: {
    s: DriverManualDataSchema;
  };
  passenger_manual: {
    s: PassengerManualData;
  };
  privacy_policy: {
    s: PrivacyPolicySection;
  };
  operations_articles: {
    s: OperationsArticles;
  };
  service_agreement: {
    s: ServiceAgreementData;
  };
  policy: {
    s: PolicyData;
  };
}
