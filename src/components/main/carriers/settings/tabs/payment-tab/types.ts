export type PaymentMethod = "paypal" | "payoneer";

export interface PaymentAccount {
  method: PaymentMethod;
  email: string;
  verified: boolean;
}

export interface EarningsData {
  totalEarnings: number;
  tips: number;
  delivery: number;
}

export interface ChartDataPoint {
  date: string;
  tips: number;
  delivery: number;
}