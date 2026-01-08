type CreatePayoutPayload = {
  payout_method: "paypal" | "payoneer";
  currency: CurrencyCode;
  earnings_ids?: number[];
};

type PayoutResponse = {
  id: number;
  payout_id: string;
  driver: number;
  driver_name: string;
  driver_email: string;
  payout_method: string;
  payout_method_display: string;
  payout_account: string;
  amount: string;
  currency: CurrencyCode;
  currency_display: string;
  status: string;
  status_display: string;
  gateway_transaction_id: string;
  gateway_response: Record<string, unknown>;
  failure_reason: string;
  earnings_items_count: string;
  earnings_summary: string;
  processed_at: string;
  completed_at: string;
  failed_at: string;
  created_at: string;
  updated_at: string;
};

type PayoutHistory = {
  id: number;
  payout_id: string;
  driver: number;
  driver_name: string;
  driver_email: string;
  payout_method: string;
  payout_method_display: string;
  payout_account: string;
  amount: string;
  currency: CurrencyCode;
  currency_display: string;
  status: string;
  status_display: string;
  gateway_transaction_id: string;
  gateway_response: Record<string, unknown>;
  failure_reason: string;
  earnings_items_count: string;
  earnings_summary: string;
  processed_at: string;
  completed_at: string;
  failed_at: string;
  created_at: string;
  updated_at: string;
};

type RideEarningListParams = {
  is_paid_out?: boolean;
  request_type?: OriginalRequestType;
  currency?: CurrencyCode;
};

type RideEarning = {
  id: number;
  request_type: OriginalRequestType;
  request_type_display: string;
  book_id: string;
  driver: number;
  driver_name: string;
  driver_email: string;
  passenger: number;
  passenger_name: string;
  passenger_email: string;
  offer_price: string;
  tip_amount: string;
  commission_fee: string;
  total_earnings: string;
  currency: CurrencyCode;
  currency_display: string;
  request_snapshot: Record<string, unknown>;
  offer_snapshot: Record<string, unknown>;
  payment_id: string;
  is_paid_out: boolean;
  payout_request: number;
  completed_at: string;
  created_at: string;
  updated_at: string;
};

type PayoutSummary = {
  total_earnings: string;
  pending_earnings: string;
  paid_out_earnings: string;
  total_tips: string;
  currency: CurrencyCode;
  total_rides: number;
  pending_payouts: string;
  completed_payouts: string;
  pending_payouts_count: number;
  completed_payouts_count: number;
};

type PaypalPayoutData = {
  paypal_email?: string;
  paypal_verified: boolean;
  paypal_updated_at?: string;
  payoneer_account?: string;
  payoneer_verified: boolean;
  payoneer_updated_at?: string;
  has_paypal: boolean;
  has_payoneer: boolean;
  created_at: string;
  updated_at: string;
};

type PayoutPaymentResponse = {
  data: PaypalPayoutData;
};

type AddPayoneerAccountPayload = {
  payoneer_account: string;
};

type AddPaypalAccountPayload = {
  paypal_email: string;
};
