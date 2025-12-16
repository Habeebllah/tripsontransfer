"use client";
import BaseButton from "@/components/ui/buttons/base-button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { extractYear } from "@/helpers/string";
import { createPaymentValidationAction } from "@/lib/actions/payment.action";
import { showToast } from "@/lib/toast";
import { requestTypeMap } from "@/mocks/constants";
import { Loader2, X } from "lucide-react";
import { useState } from "react";

export default function BookAction({
  offer,
  vehicle_category_details,
  data,
}: {
  data: TripPageOffer;
  offer: TripOffer;
  vehicle_category_details: VehicleCategory;
}) {
  console.log("🚀 ~ BookAction ~ offer:", offer)
  const { id, request_type } = data;
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(offer.offer_price),
          currency: "usd",
          description: `Trip payment - ${offer.carrier_vehicle_name}`,
          offer_id: id,
        }),
      });

      const data = await res.json();

      const paymentMethod = data.payment_intent
        ? data.payment_intent
        : data.session.payment_method_types?.[0];

      if (data) {
        const payload: PaymentInfoPayload = {
          amount: Number(offer.offer_price),
          request_type: requestTypeMap[request_type],
          offer_id: offer.id,
          payment_reference: data.session.id ?? "",
          payment_method: paymentMethod ?? "",
          request_id: id,
        };

        const response = await createPaymentValidationAction(payload);

        if (response.error) {
          showToast(response.message, "error");
        } else {
          window.location.href = data.url;
        }
      } else {
        console.error(data);
        alert("Failed to create checkout session");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while initiating checkout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <BaseButton className="w-fit! px-6 py-2!">Pay Now</BaseButton>
      </DrawerTrigger>
      <DrawerContent
        aria-describedby={undefined}
        className="max-h-screen min-w-[300px] overflow-x-hidden overflow-y-auto p-0 md:min-w-[668px]"
      >
        <DrawerHeader className="border-Grey-50 w-full border-b p-2">
          <DrawerTitle className="text-Grey-900 flex items-center justify-between text-start text-xl font-semibold md:text-2xl">
            Details
            <DrawerClose>
              <X />
            </DrawerClose>
          </DrawerTitle>
        </DrawerHeader>
        <div className="col-start h-[90vh] gap-5 overflow-y-auto p-3">
          {/* <div className="w-full">
            <DynamicSwiper
              data={carImages}
              renderSlide={(image: string) => (
                <Image
                  src={image}
                  alt="Car image"
                  width={500}
                  height={500}
                  className="mx-auto! h-auto! w-2/4! rounded-lg object-contain!"
                />
              )}
              showNavigation={true}
              showPagination={false}
              className="flex-center size-full"
              customPaginationClassName="absolute bottom-2 left-1/2 -translate-x-1/2 z-10"
            />
          </div> */}
          <div className="border-Grey-100 flex w-full items-start justify-between rounded-xl border p-4">
            <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
              Total
            </h3>
            <div className="flex flex-col items-end justify-end gap-3">
              <h4 className="text-Grey-900 text-xl font-semibold md:text-2xl">
                ${offer.offer_price}
              </h4>
              <p className="text-Grey-700 text-sm font-normal sm:text-base md:text-lg">
                Includes all taxes and fees
              </p>
            </div>
          </div>
          <div className="border-Grey-100 col-start w-full gap-2 rounded-xl border p-4">
            <h3 className="text-Grey-900 text-lg font-semibold sm:text-xl md:text-2xl">
              Languages driver speaks
            </h3>
            <div className="flex-start gap-2">-</div>
          </div>
          <div className="border-Grey-100 col-start w-full gap-2 rounded-xl border p-4">
            <h3 className="text-Grey-900 text-xl font-semibold md:text-2xl">
              Carrier Info
            </h3>
            <div className="grid w-full grid-cols-2">
              <p className="text-Grey-500 text-base font-medium md:text-lg">
                Carrier id
              </p>
              <p className="text-Grey-900 text-base font-bold md:text-lg">
                {offer.driver}
              </p>
            </div>
          </div>
          <div className="border-Grey-100 col-start w-full gap-2 rounded-xl border p-4">
            <h3 className="text-Grey-900 text-xl font-semibold md:text-2xl">
              Vehicle Info
            </h3>
            <div className="grid w-full grid-cols-2">
              <p className="text-Grey-500 text-base font-medium md:text-lg">
                Brand
              </p>
              <p className="text-Grey-900 text-base font-bold md:text-lg">
                {offer.carrier_vehicle_name}
              </p>
            </div>
            {/* <div className="grid w-full grid-cols-2">
              <p className="text-Grey-500 text-base font-medium md:text-lg">
                Model
              </p>
              <p className="text-Grey-900 text-base font-bold md:text-lg">
                {offer.carrier_vehicle_name}
              </p>
            </div> */}
            <div className="grid w-full grid-cols-2">
              <p className="text-Grey-500 text-base font-medium md:text-lg">
                Class
              </p>
              <p className="text-Grey-900 text-base font-bold uppercase md:text-lg">
                {vehicle_category_details.name}
              </p>
            </div>
            <div className="grid w-full grid-cols-2">
              <p className="text-Grey-500 text-base font-medium md:text-lg">
                Passengers
              </p>
              <p className="text-Grey-900 text-base font-bold md:text-lg">
                {vehicle_category_details.no_of_passengers}
              </p>
            </div>
            <div className="grid w-full grid-cols-2">
              <p className="text-Grey-500 text-base font-medium md:text-lg">
                Baggage
              </p>
              <p className="text-Grey-900 text-base font-bold md:text-lg">
                {vehicle_category_details.no_of_bags}
              </p>
            </div>
            <div className="grid w-full grid-cols-2">
              <p className="text-Grey-500 text-base font-medium md:text-lg">
                Year
              </p>
              <p className="text-Grey-900 text-base font-bold md:text-lg">
                {extractYear(offer.carrier_vehicle_name)}
              </p>
            </div>
            <div className="grid w-full grid-cols-2">
              <p className="text-Grey-500 text-base font-medium md:text-lg">
                Color
              </p>
              <p className="text-Grey-900 text-base font-bold md:text-lg">
                Black
              </p>
            </div>
          </div>
        </div>
        <div className="border-Grey-100 flex-between w-full border-t px-4 py-4">
          <h3 className="text-2xl font-bold md:text-4xl">
            ${offer.offer_price}
          </h3>
          <BaseButton
            disabled={loading}
            className="w-fit! px-8 py-3!"
            onClick={handleCheckout}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" />
                <span className="text-sm">Submitting...</span>
              </div>
            ) : (
              "Pay Now"
            )}
          </BaseButton>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
