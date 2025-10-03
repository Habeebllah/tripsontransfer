import PaymentForm from "./payment-form";

export default function PaymentTab() {
  return (
    <div className="flex w-full flex-col items-start justify-start gap-y-6">
      <h2 className="text-base font-medium md:text-lg text-Grey-900">Payment Details</h2>
      <PaymentForm />
    </div>
  );
}
