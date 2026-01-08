export interface PaymentAccount {
  method: string;
  email?: string;
  verified: boolean;
}


export interface ChartDataPoint {
  date: string;
  tips: number;
  delivery: number;
}