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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import DynamicSwiper from "@/components/ui/swiper/dynamic-swiper";
import { getCurrencySymbol } from "@/lib/currency";
import { Loader2, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import languageToCountryCodeMap from "@/utils/language-country-map";
import { showToast } from "@/lib/toast";
import { getLanguageName } from "@/helpers/string";

export default function BookAction({
  offer,
  data,
}: {
  data: TripPageOffer;
  offer: TripOfferUnion;
}) {
  const { id, currency, request_type } = data;
  const [loading, setLoading] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "paypal">(
    "stripe",
  );

  const isTripOffer = (offer: TripOfferUnion): offer is TripOffer =>
    (offer as TripOffer).vehicle_details !== undefined;

  const isDeliveryTripOffer = (
    offer: TripOfferUnion,
  ): offer is DeliveryTripOffer =>
    (offer as DeliveryTripOffer).vehicle_info !== undefined;

  function isHourlyTripOffer(offer: TripOfferUnion): offer is HourlyTripOffer {
    return (offer as HourlyTripOffer).offer_type === "hourly";
  }

  const vehiclePictures: VehiclePictureResponse[] = isTripOffer(offer)
    ? offer.vehicle_pictures
    : isDeliveryTripOffer(offer) || isHourlyTripOffer(offer)
      ? offer.vehicle_info.pictures
      : [];

  const vehicleInfo = isTripOffer(offer)
    ? offer.vehicle_details
    : isDeliveryTripOffer(offer) || isHourlyTripOffer(offer)
      ? offer.vehicle_info
      : null;

  const carrierInfo = isTripOffer(offer)
    ? offer.carrier_id
    : isDeliveryTripOffer(offer) || isHourlyTripOffer(offer)
      ? offer.driver_info.carrier_id
      : null;

  const driverLanguages: string[] = isTripOffer(offer)
    ? offer.driver_languages
    : isDeliveryTripOffer(offer) || isHourlyTripOffer(offer)
      ? offer.driver_info.languages
      : [];

  const handleStripeCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(offer.total_price),
          currency: currency.toLocaleLowerCase(),
          description: `Trip payment - ${
            isTripOffer(offer)
              ? offer.carrier_vehicle_name
              : offer.vehicle_info?.display_name
          }`,
          offer_id: id,
          request_type: request_type,
        }),
      });

      const data = await res.json();
      if (data?.url) {
        window.location.href = data.url;
      } else {
        console.error(data);
        showToast(`Price too small`, "error");
      }
    } catch (err) {
      showToast(`Error: ${err}`, "error");
    } finally {
      setLoading(false);
    }
  };

  const handlePaypalCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/paypal/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(offer.total_price),
          currency: currency.toLowerCase(),
          description: `Trip payment - ${
            isTripOffer(offer)
              ? offer.carrier_vehicle_name
              : offer.vehicle_info?.display_name
          }`,
          offer_id: id,
          request_type: request_type,
        }),
      });

      const data = await res.json();
      console.log("🚀 ~ handlePaypalCheckout ~ data:", data)

      if (data?.url) {
        window.location.href = data.url;
      } else {
        showToast("Paypal checkout failed", "error");
      }
    } catch (err) {
      console.log("🚀 ~ handlePaypalCheckout ~ err:", err)
      showToast(`Paypal error: ${err}`, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmPayment = async () => {
    if (paymentMethod === "paypal") {
      await handlePaypalCheckout();
      return;
    }
    await handleStripeCheckout();
  };

  return (
    <>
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
            <div className="w-full">
              <DynamicSwiper
                data={vehiclePictures}
                renderSlide={(image: VehiclePictureResponse) => (
                  <div className="relative mx-auto h-[273px] w-full md:w-[522px]">
                    <Image src={image.url} alt="Car image" fill />
                  </div>
                )}
                showNavigation={true}
                showPagination={false}
                className="flex-center size-full"
                customPaginationClassName="absolute bottom-2 left-1/2 -translate-x-1/2 z-10"
              />
            </div>
            <div className="border-Grey-100 flex w-full items-start justify-between rounded-xl border p-4">
              <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                Total
              </h3>
              <div className="flex flex-col items-end justify-end gap-3">
                <h4 className="text-Grey-900 text-xl font-semibold md:text-2xl">
                  {getCurrencySymbol(currency as CurrencyCode)}{" "}
                  {offer.total_price}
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
              <div className="flex-start gap-4">
                {driverLanguages.map((lang, idx) => (
                  <div className="flex-start gap-2" key={idx}>
                    <span className="text-sm font-medium md:text-base">
                      {getLanguageName(lang)}
                    </span>
                    <Image
                      src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${
                        languageToCountryCodeMap[lang] || lang.toUpperCase()
                      }.svg`}
                      alt="flag icon"
                      width={20}
                      height={20}
                    />
                  </div>
                ))}
              </div>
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
                  {carrierInfo}
                </p>
              </div>
            </div>
            {vehicleInfo && (
              <div className="border-Grey-100 col-start w-full gap-2 rounded-xl border p-4">
                <h3 className="text-Grey-900 text-xl font-semibold md:text-2xl">
                  Vehicle Info
                </h3>
                <div className="grid w-full grid-cols-2">
                  <p className="text-Grey-500 text-base font-medium md:text-lg">
                    Brand
                  </p>
                  <p className="text-Grey-900 text-base font-bold md:text-lg">
                    {vehicleInfo.brand}
                  </p>
                </div>
                <div className="grid w-full grid-cols-2">
                  <p className="text-Grey-500 text-base font-medium md:text-lg">
                    Model
                  </p>
                  <p className="text-Grey-900 text-base font-bold md:text-lg">
                    {vehicleInfo.model}
                  </p>
                </div>
                <div className="grid w-full grid-cols-2">
                  <p className="text-Grey-500 text-base font-medium md:text-lg">
                    Passengers
                  </p>
                  <p className="text-Grey-900 text-base font-bold md:text-lg">
                    {vehicleInfo.no_of_passengers}
                  </p>
                </div>
                <div className="grid w-full grid-cols-2">
                  <p className="text-Grey-500 text-base font-medium md:text-lg">
                    Luggage
                  </p>
                  <p className="text-Grey-900 text-base font-bold md:text-lg">
                    {vehicleInfo.no_of_luggage}
                  </p>
                </div>
                <div className="grid w-full grid-cols-2">
                  <p className="text-Grey-500 text-base font-medium md:text-lg">
                    Year
                  </p>
                  <p className="text-Grey-900 text-base font-bold md:text-lg">
                    {vehicleInfo.year || "N/A"}
                  </p>
                </div>
                <div className="grid w-full grid-cols-2">
                  <p className="text-Grey-500 text-base font-medium md:text-lg">
                    Color
                  </p>
                  <p className="text-Grey-900 text-base font-bold capitalize md:text-lg">
                    {vehicleInfo.color || "N/A"}
                  </p>
                </div>
              </div>
            )}
          </div>
          <div className="border-Grey-100 flex-between w-full border-t px-4 py-4">
            <h3 className="text-2xl font-bold md:text-4xl">
              {getCurrencySymbol(currency as CurrencyCode)} {offer.total_price}
            </h3>
            <BaseButton
              disabled={loading}
              className="w-fit! px-8 py-3!"
              onClick={() => setShowPaymentDialog(true)}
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
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Select Payment Method</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <button
              type="button"
              onClick={() => setPaymentMethod("stripe")}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all",
                paymentMethod === "stripe"
                  ? "border-Aqua-25 bg-Grey-50 ring-Aqua-25 ring-1"
                  : "border-Grey-200 hover:border-Grey-300",
              )}
            >
              <div className="flex items-center gap-3">
                <Image src="/svgs/stripe.svg" alt="stripe icon" width={24} height={24} />
                <span className="text-Grey-900 font-semibold">Stripe</span>
              </div>
              <div
                className={cn(
                  "flex size-5 items-center justify-center rounded-full border",
                  paymentMethod === "stripe"
                    ? "border-Aqua-200 bg-Aqua-200"
                    : "border-Grey-300",
                )}
              >
                {paymentMethod === "stripe" && (
                  <div className="size-2 rounded-full bg-white" />
                )}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod("paypal")}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all",
                paymentMethod === "paypal"
                  ? "border-Aqua-25 bg-Grey-50 ring-Aqua-25 ring-1"
                  : "border-Grey-200 hover:border-Grey-300",
              )}
            >
              <div className="flex items-center gap-3">
                <Image src="/svgs/paypal.svg" alt="paypal icon" width={24} height={24} />
                <span className="text-Grey-900 font-semibold">Paypal</span>
                {/* <span className="bg-Grey-100 text-Grey-600 rounded-full px-2 py-0.5 text-xs font-medium">
                  Coming Soon
                </span> */}
              </div>
              <div
                className={cn(
                  "flex size-5 items-center justify-center rounded-full border",
                  paymentMethod === "paypal"
                    ? "border-Aqua-200 bg-Aqua-200"
                    : "border-Grey-300",
                )}
              >
                {paymentMethod === "paypal" && (
                  <div className="size-2 rounded-full bg-white" />
                )}
              </div>
            </button>
          </div>
          <div className="flex justify-end">
            <BaseButton
              disabled={loading}
              className="w-full py-3!"
              onClick={handleConfirmPayment}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  <span className="text-sm">Processing...</span>
                </div>
              ) : (
                `Pay ${getCurrencySymbol(currency as CurrencyCode)} ${
                  offer.total_price
                }`
              )}
            </BaseButton>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
