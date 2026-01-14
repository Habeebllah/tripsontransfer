type PaymentInfoPayload = {
  request_type: RequestType;
  request_id: number;
  offer_id: number;
  payment_reference: string;
  payment_method: string;
  amount: number;
};

type PaypalPaymentInfoPayload = {
  request_type: RequestType;
  request_id: number;
  offer_id: number;
  payment_reference: string;
  currency: string;
  amount: number;
};

type PaymentInfoResponse = {
  message: string;
  request_type: RequestType;
  request_id: number;
  request_book_id: string;
  request_status: RideStatus;
  offer_id: number;
  offer_status: string;
  payment_reference: string;
  payment_method: string;
  amount_paid: string;
};
