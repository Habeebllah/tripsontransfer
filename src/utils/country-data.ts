import COUNTRIES from "@/utils/country.json";

export const countryData = [
  { code: "AF", name: "Afghanistan", dial_code: "+93", flag: "🇦🇫" },
  { code: "AL", name: "Albania", dial_code: "+355", flag: "🇦🇱" },
  { code: "AD", name: "Andorra", dial_code: "+376", flag: "🇦🇩" },
  { code: "AI", name: "Anguilla", dial_code: "+1-264", flag: "🇦🇮" },
  { code: "AQ", name: "Antarctica", dial_code: "+672", flag: "🇦🇶" },
  { code: "AG", name: "Antigua & Barbuda", dial_code: "+1-268", flag: "🇦🇬" },
  { code: "AR", name: "Argentina", dial_code: "+54", flag: "🇦🇷" },
  { code: "AM", name: "Armenia", dial_code: "+374", flag: "🇦🇲" },
  { code: "AU", name: "Australia", dial_code: "+61", flag: "🇦🇺" },
  { code: "AT", name: "Austria", dial_code: "+43", flag: "🇦🇹" },
  { code: "AX", name: "Åland Islands", dial_code: "+358", flag: "🇦🇽" },
  { code: "AZ", name: "Azerbaijan", dial_code: "+994", flag: "🇦🇿" },
  { code: "BS", name: "Bahamas", dial_code: "+1-242", flag: "🇧🇸" },
  { code: "BH", name: "Bahrain", dial_code: "+973", flag: "🇧🇭" },
  { code: "BD", name: "Bangladesh", dial_code: "+880", flag: "🇧🇩" },
  { code: "BB", name: "Barbados", dial_code: "+1-246", flag: "🇧🇧" },
  { code: "BY", name: "Belarus", dial_code: "+375", flag: "🇧🇾" },
  { code: "BE", name: "Belgium", dial_code: "+32", flag: "🇧🇪" },
  { code: "BM", name: "Bermuda", dial_code: "+1-441", flag: "🇧🇲" },
  { code: "BA", name: "Bosnia & Herzegovina", dial_code: "+387", flag: "🇧🇦" },
  { code: "BV", name: "Bouvet Island", dial_code: "+47", flag: "🇧🇻" },
  { code: "BR", name: "Brazil", dial_code: "+55", flag: "🇧🇷" },
  {
    code: "IO",
    name: "British Indian Ocean Territory",
    dial_code: "+246",
    flag: "🇮🇴",
  },
  {
    code: "VG",
    name: "British Virgin Islands",
    dial_code: "+1-284",
    flag: "🇻🇬",
  },
  { code: "BG", name: "Bulgaria", dial_code: "+359", flag: "🇧🇬" },
  { code: "KH", name: "Cambodia", dial_code: "+855", flag: "🇰🇭" },
  { code: "CA", name: "Canada", dial_code: "+1", flag: "🇨🇦" },
  { code: "KY", name: "Cayman Islands", dial_code: "+1-345", flag: "🇰🇾" },
  { code: "CL", name: "Chile", dial_code: "+56", flag: "🇨🇱" },
  { code: "CN", name: "China", dial_code: "+86", flag: "🇨🇳" },
  { code: "CX", name: "Christmas Island", dial_code: "+61", flag: "🇨🇽" },
  { code: "CC", name: "Cocos (Keeling) Islands", dial_code: "+61", flag: "🇨🇨" },
  { code: "CO", name: "Colombia", dial_code: "+57", flag: "🇨🇴" },
  { code: "CK", name: "Cook Islands", dial: "+682", flag: "🇨🇰" },
  { code: "HR", name: "Croatia", dial_code: "+385", flag: "🇭🇷" },
  { code: "CY", name: "Cyprus", dial_code: "+357", flag: "🇨🇾" },
  { code: "CZ", name: "Czech Republic", dial_code: "+420", flag: "🇨🇿" },
  { code: "DK", name: "Denmark", dial_code: "+45", flag: "🇩🇰" },
  { code: "DM", name: "Dominica", dial_code: "+1-767", flag: "🇩🇲" },
  { code: "DO", name: "Dominican Republic", dial_code: "+1-809", flag: "🇩🇴" },
  { code: "EG", name: "Egypt", dial_code: "+20", flag: "🇪🇬" },
  { code: "EE", name: "Estonia", dial_code: "+372", flag: "🇪🇪" },
  { code: "FK", name: "Falkland Islands", dial_code: "+500", flag: "🇫🇰" },
  { code: "FO", name: "Faroe Islands", dial_code: "+298", flag: "🇫🇴" },
  { code: "FJ", name: "Fiji", dial_code: "+679", flag: "🇫🇯" },
  { code: "FI", name: "Finland", dial_code: "+358", flag: "🇫🇮" },
  { code: "FR", name: "France", dial_code: "+33", flag: "🇫🇷" },
  { code: "GF", name: "French Guiana", dial_code: "+594", flag: "🇬🇫" },
  { code: "PF", name: "French Polynesia", dial_code: "+689", flag: "🇵🇫" },
  {
    code: "TF",
    name: "French Southern Territories",
    dial_code: "+262",
    flag: "🇹🇫",
  },
  { code: "GE", name: "Georgia", dial_code: "+995", flag: "🇬🇪" },
  { code: "DE", name: "Germany", dial_code: "+49", flag: "🇩🇪" },
  { code: "GH", name: "Ghana", dial_code: "+233", flag: "🇬🇭" },
  { code: "GI", name: "Gibraltar", dial_code: "+350", flag: "🇬🇮" },
  { code: "GR", name: "Greece", dial_code: "+30", flag: "🇬🇷" },
  { code: "GL", name: "Greenland", dial_code: "+299", flag: "🇬🇱" },
  { code: "GD", name: "Grenada", dial_code: "+1-473", flag: "🇬🇩" },
  { code: "GP", name: "Guadeloupe", dial_code: "+590", flag: "🇬🇵" },
  { code: "GU", name: "Guam", dial_code: "+1-671", flag: "🇬🇺" },
  { code: "GG", name: "Guernsey", dial_code: "+44", flag: "🇬🇬" },
  {
    code: "HM",
    name: "Heard & McDonald Islands",
    dial_code: "+672",
    flag: "🇭🇲",
  },
  { code: "HK", name: "Hong Kong", dial_code: "+852", flag: "🇭🇰" },
  { code: "HU", name: "Hungary", dial_code: "+36", flag: "🇭🇺" },
  { code: "IS", name: "Iceland", dial_code: "+354", flag: "🇮🇸" },
  { code: "IN", name: "India", dial_code: "+91", flag: "🇮🇳" },
  { code: "ID", name: "Indonesia", dial_code: "+62", flag: "🇮🇩" },
  { code: "IR", name: "Iran", dial_code: "+98", flag: "🇮🇷" },
  { code: "IQ", name: "Iraq", dial_code: "+964", flag: "🇮🇶" },
  { code: "IE", name: "Ireland", dial_code: "+353", flag: "🇮🇪" },
  { code: "IM", name: "Isle of Man", dial_code: "+44", flag: "🇮🇲" },
  { code: "IT", name: "Italy", dial_code: "+39", flag: "🇮🇹" },
  { code: "JM", name: "Jamaica", dial_code: "+1-876", flag: "🇯🇲" },
  { code: "JP", name: "Japan", dial_code: "+81", flag: "🇯🇵" },
  { code: "JE", name: "Jersey", dial_code: "+44", flag: "🇯🇪" },
  { code: "JO", name: "Jordan", dial_code: "+962", flag: "🇯🇴" },
  { code: "KZ", name: "Kazakhstan", dial_code: "+7", flag: "🇰🇿" },
  { code: "KE", name: "Kenya", dial_code: "+254", flag: "🇰🇪" },
  { code: "KI", name: "Kiribati", dial_code: "+686", flag: "🇰🇮" },
  { code: "XK", name: "Kosovo", dial_code: "+383", flag: "🇽🇰" },
  { code: "KW", name: "Kuwait", dial_code: "+965", flag: "🇰🇼" },
  { code: "LA", name: "Laos", dial_code: "+856", flag: "🇱🇦" },
  { code: "LV", name: "Latvia", dial_code: "+371", flag: "🇱🇻" },
  { code: "LB", name: "Lebanon", dial_code: "+961", flag: "🇱🇧" },
  { code: "LI", name: "Liechtenstein", dial_code: "+423", flag: "🇱🇮" },
  { code: "LT", name: "Lithuania", dial_code: "+370", flag: "🇱🇹" },
  { code: "LU", name: "Luxembourg", dial_code: "+352", flag: "🇱🇺" },
  { code: "MY", name: "Malaysia", dial_code: "+60", flag: "🇲🇾" },
  { code: "MT", name: "Malta", dial_code: "+356", flag: "🇲🇹" },
  { code: "MQ", name: "Martinique", dial_code: "+596", flag: "🇲🇶" },
  { code: "MH", name: "Marshall Islands", dial_code: "+692", flag: "🇲🇭" },
  { code: "MX", name: "Mexico", dial_code: "+52", flag: "🇲🇽" },
  { code: "FM", name: "Micronesia", dial_code: "+691", flag: "🇫🇲" },
  { code: "MD", name: "Moldova", dial_code: "+373", flag: "🇲🇩" },
  { code: "MC", name: "Monaco", dial_code: "+377", flag: "🇲🇨" },
  { code: "MN", name: "Mongolia", dial_code: "+976", flag: "🇲🇳" },
  { code: "ME", name: "Montenegro", dial_code: "+382", flag: "🇲🇪" },
  { code: "MS", name: "Montserrat", dial_code: "+1-664", flag: "🇲🇸" },
  { code: "MM", name: "Myanmar", dial_code: "+95", flag: "🇲🇲" },
  { code: "NR", name: "Nauru", dial_code: "+674", flag: "🇳🇷" },
  { code: "NP", name: "Nepal", dial_code: "+977", flag: "🇳🇵" },
  { code: "NL", name: "Netherlands", dial_code: "+31", flag: "🇳🇱" },
  { code: "AN", name: "Netherlands Antilles", dial_code: "+599", flag: "🇦🇳" },
  { code: "NC", name: "New Caledonia", dial_code: "+687", flag: "🇳🇨" },
  { code: "NZ", name: "New Zealand", dial_code: "+64", flag: "🇳🇿" },
  { code: "NG", name: "Nigeria", dial_code: "+234", flag: "🇳🇬" },
  { code: "NU", name: "Niue", dial_code: "+683", flag: "🇳🇺" },
  { code: "NF", name: "Norfolk Island", dial_code: "+672", flag: "🇳🇫" },
  { code: "KP", name: "North Korea", dial_code: "+850", flag: "🇰🇵" },
  { code: "MK", name: "North Macedonia", dial_code: "+389", flag: "🇲🇰" },
  {
    code: "MP",
    name: "Northern Mariana Islands",
    dial_code: "+1-670",
    flag: "🇲🇵",
  },
  { code: "NO", name: "Norway", dial_code: "+47", flag: "🇳🇴" },
  { code: "OM", name: "Oman", dial_code: "+968", flag: "🇴🇲" },
  { code: "PK", name: "Pakistan", dial_code: "+92", flag: "🇵🇰" },
  { code: "PW", name: "Palau", dial_code: "+680", flag: "🇵🇼" },
  { code: "PS", name: "Palestine", dial_code: "+970", flag: "🇵🇸" },
  { code: "PA", name: "Panama", dial_code: "+507", flag: "🇵🇦" },
  { code: "PG", name: "Papua New Guinea", dial_code: "+675", flag: "🇵🇬" },
  { code: "PY", name: "Paraguay", dial_code: "+595", flag: "🇵🇾" },
  { code: "PE", name: "Peru", dial_code: "+51", flag: "🇵🇪" },
  { code: "PH", name: "Philippines", dial_code: "+63", flag: "🇵🇭" },
  { code: "PN", name: "Pitcairn Islands", dial_code: "+64", flag: "🇵🇳" },
  { code: "PL", name: "Poland", dial_code: "+48", flag: "🇵🇱" },
  { code: "PT", name: "Portugal", dial_code: "+351", flag: "🇵🇹" },
  { code: "PR", name: "Puerto Rico", dial_code: "+1-787", flag: "🇵🇷" },
  { code: "QA", name: "Qatar", dial_code: "+974", flag: "🇶🇦" },
  { code: "RO", name: "Romania", dial_code: "+40", flag: "🇷🇴" },
  { code: "RU", name: "Russia", dial_code: "+7", flag: "🇷🇺" },
  { code: "WS", name: "Samoa", dial_code: "+685", flag: "🇼🇸" },
  { code: "SM", name: "San Marino", dial_code: "+378", flag: "🇸🇲" },
  { code: "SA", name: "Saudi Arabia", dial_code: "+966", flag: "🇸🇦" },
  { code: "SN", name: "Senegal", dial_code: "+221", flag: "🇸🇳" },
  { code: "RS", name: "Serbia", dial_code: "+381", flag: "🇷🇸" },
  { code: "SG", name: "Singapore", dial_code: "+65", flag: "🇸🇬" },
  { code: "SK", name: "Slovakia", dial_code: "+421", flag: "🇸🇰" },
  { code: "SI", name: "Slovenia", dial_code: "+386", flag: "🇸🇮" },
  { code: "SB", name: "Solomon Islands", dial_code: "+677", flag: "🇸🇧" },
  { code: "SO", name: "Somalia", dial_code: "+252", flag: "🇸🇴" },
  { code: "ZA", name: "South Africa", dial_code: "+27", flag: "🇿🇦" },
  {
    code: "GS",
    name: "South Georgia & South Sandwich Islands",
    dial_code: "+500",
    flag: "🇬🇸",
  },
  { code: "KR", name: "South Korea", dial_code: "+82", flag: "🇰🇷" },
  { code: "ES", name: "Spain", dial_code: "+34", flag: "🇪🇸" },
  { code: "LK", name: "Sri Lanka", dial_code: "+94", flag: "🇱🇰" },
  { code: "BL", name: "St. Barthélemy", dial_code: "+590", flag: "🇧🇱" },
  { code: "SH", name: "St. Helena", dial_code: "+290", flag: "🇸🇭" },
  { code: "KN", name: "St. Kitts & Nevis", dial_code: "+1-869", flag: "🇰🇳" },
  { code: "LC", name: "St. Lucia", dial_code: "+1-758", flag: "🇱🇨" },
  { code: "MF", name: "St. Martin", dial_code: "+590", flag: "🇲🇫" },
  { code: "PM", name: "St. Pierre & Miquelon", dial_code: "+508", flag: "🇵🇲" },
  {
    code: "VC",
    name: "St. Vincent & Grenadines",
    dial_code: "+1-784",
    flag: "🇻🇨",
  },
  { code: "SD", name: "Sudan", dial_code: "+249", flag: "🇸🇩" },
  { code: "SR", name: "Suriname", dial_code: "+597", flag: "🇸🇷" },
  { code: "SJ", name: "Svalbard & Jan Mayen", dial_code: "+47", flag: "🇸🇯" },
  { code: "SE", name: "Sweden", dial_code: "+46", flag: "🇸🇪" },
  { code: "CH", name: "Switzerland", dial_code: "+41", flag: "🇨🇭" },
  { code: "SY", name: "Syria", dial_code: "+963", flag: "🇸🇾" },
  { code: "TW", name: "Taiwan", dial_code: "+886", flag: "🇹🇼" },
  { code: "TZ", name: "Tanzania", dial_code: "+255", flag: "🇹🇿" },
  { code: "TH", name: "Thailand", dial_code: "+66", flag: "🇹🇭" },
  { code: "TL", name: "Timor-Leste", dial_code: "+670", flag: "🇹🇱" },
  { code: "TG", name: "Togo", dial_code: "+228", flag: "🇹🇬" },
  { code: "TK", name: "Tokelau", dial_code: "+690", flag: "🇹🇰" },
  { code: "TO", name: "Tonga", dial_code: "+676", flag: "🇹🇴" },
  { code: "TT", name: "Trinidad & Tobago", dial_code: "+1-868", flag: "🇹🇹" },
  { code: "TN", name: "Tunisia", dial_code: "+216", flag: "🇹🇳" },
  { code: "TR", name: "Turkey", dial_code: "+90", flag: "🇹🇷" },
  {
    code: "TC",
    name: "Turks & Caicos Islands",
    dial_code: "+1-649",
    flag: "🇹🇨",
  },
  { code: "TV", name: "Tuvalu", dial_code: "+688", flag: "🇹🇻" },
  { code: "UG", name: "Uganda", dial_code: "+256", flag: "🇺🇬" },
  { code: "UA", name: "Ukraine", dial_code: "+380", flag: "🇺🇦" },
  { code: "AE", name: "United Arab Emirates", dial_code: "+971", flag: "🇦🇪" },
  { code: "GB", name: "United Kingdom", dial_code: "+44", flag: "🇬🇧" },
  { code: "US", name: "United States", dial_code: "+1", flag: "🇺🇸" },
  { code: "UM", name: "U.S. Outlying Islands", dial_code: "+1", flag: "🇺🇲" },
  { code: "VI", name: "U.S. Virgin Islands", dial_code: "+1-340", flag: "🇻🇮" },
  { code: "UY", name: "Uruguay", dial_code: "+598", flag: "🇺🇾" },
  { code: "UZ", name: "Uzbekistan", dial_code: "+998", flag: "🇺🇿" },
  { code: "VU", name: "Vanuatu", dial_code: "+678", flag: "🇻🇺" },
  { code: "VA", name: "Vatican City", dial_code: "+379", flag: "🇻🇦" },
  { code: "VE", name: "Venezuela", dial_code: "+58", flag: "🇻🇪" },
  { code: "VN", name: "Vietnam", dial_code: "+84", flag: "🇻🇳" },
  { code: "WF", name: "Wallis & Futuna", dial_code: "+681", flag: "🇼🇫" },
  { code: "YE", name: "Yemen", dial_code: "+967", flag: "🇾🇪" },
  { code: "ZM", name: "Zambia", dial_code: "+260", flag: "🇿🇲" },
  { code: "ZW", name: "Zimbabwe", dial_code: "+263", flag: "🇿🇼" },
];

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z]/g, "");
}

const COUNTRY_ALIASES: Record<string, string> = {
  uk: "GB",
  "u.k": "GB",
  gb: "GB",
  gbr: "GB",
  england: "GB",
  scotland: "GB",
  wales: "GB",
  "united kingdom": "GB",

  usa: "US",
  "u.s.a": "US",
  america: "US",
};

export const COUNTRY_LOOKUP: Record<string, string> = {
  ...Object.entries(COUNTRIES).reduce(
    (acc, [code, name]) => {
      const lowerName = name.toLowerCase();

      acc[normalize(lowerName)] = code; // unitedstates
      acc[code.toLowerCase()] = code; // us

      return acc;
    },
    {} as Record<string, string>,
  ),

  ...COUNTRY_ALIASES,
};

export function getCountryNameFromAddress(fromAddress: string): string | null {
  if (!fromAddress) return null;

  const lastToken = fromAddress.split(",").pop()?.trim();
  if (!lastToken) return null;

  const normalized = normalize(lastToken);

  const countryCode = COUNTRY_LOOKUP[normalized];
  if (!countryCode) return null;

  return COUNTRIES[countryCode as keyof typeof COUNTRIES] || null;
}

export function getCountryCodeFromAddress(address: string): string | null {
  if (!address) return null;
  const lastToken = address.split(",").pop()?.trim().toLowerCase();
  if (!lastToken) return null;

  // Normalize token and lookup
  const normalized = lastToken.replace(/\./g, "").replace(/\s+/g, "");
  const code = COUNTRY_LOOKUP[normalized] || null;

  return code || null;
}
