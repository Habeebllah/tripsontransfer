type ContactUsPayload = {
  name: string;
  email: string;
  message: string;
};

type CurrencyCode =
  | "USD"
  | "EUR"
  | "GBP"
  | "NGN"
  | "CAD"
  | "AUD"
  | "JPY"
  | "CNY"
  | "INR"
  | "ZAR"
  | "AED"
  | "KES"
  | "GHS";

type CurrencyType = {
  code: string;
  symbol: string;
  name: string;
};
