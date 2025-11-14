// Mapping language codes to country codes for flags
// This map provides a default country flag for a given language.
// For languages spoken in multiple countries, a primary or widely recognized country is chosen.
const languageToCountryCodeMap: { [key: string]: string } = {
  "af": "ZA", // Afrikaans - South Africa
  "ar": "SA", // Arabic - Saudi Arabia (common choice for generic Arabic)
  "az": "AZ", // Azerbaijani - Azerbaijan
  "cs": "CZ", // Czech - Czech Republic
  "de": "DE", // German - Germany
  "el": "GR", // Greek - Greece
  "en": "US", // English - United States (common choice for generic English)
  "eo": "EU", // Esperanto - No specific country, using EU as a placeholder or could be left out
  "es": "ES", // Spanish - Spain
  "fr": "FR", // French - France
  "ga": "IE", // Irish - Ireland
  "ha": "NG", // Hausa - Nigeria
  "haw": "US", // Hawaiian - United States (Hawaii)
  "he": "IL", // Hebrew - Israel
  "hi": "IN", // Hindi - India
  "hr": "HR", // Croatian - Croatia
  "ig": "NG", // Igbo - Nigeria
  "it": "IT", // Italian - Italy
  "ja": "JP", // Japanese - Japan
  "ka": "GE", // Georgian - Georgia
  "kn": "IN", // Kannada - India
  "ko": "KR", // Korean - South Korea
  "la": "VA", // Latin - Vatican City (historical, no specific country flag widely used)
  "ms": "MY", // Malay - Malaysia
  "ne": "NP", // Nepali - Nepal
  "nl": "NL", // Dutch - Netherlands
  "pa": "IN", // Punjabi - India
  "pl": "PL", // Polish - Poland
  "pt": "PT", // Portuguese - Portugal
  "ru": "RU", // Russian - Russia
  "sd": "PK", // Sindhi - Pakistan
  "so": "SO", // Somali - Somalia
  "sq": "AL", // Albanian - Albania
  "sr": "RS", // Serbian - Serbia
  "su": "ID", // Sundanese - Indonesia
  "sv": "SE", // Swedish - Sweden
  "sw": "TZ", // Swahili - Tanzania
  "th": "TH", // Thai - Thailand
  "uk": "UA", // Ukrainian - Ukraine
  "vi": "VN", // Vietnamese - Vietnam
  "yo": "NG", // Yoruba - Nigeria
  "zh": "CN", // Chinese - China
};

export default languageToCountryCodeMap;
