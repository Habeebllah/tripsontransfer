import {
  createVehicleTypeAction,
  getVehicleTypeAction,
} from "@/lib/actions/carrier.action";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import CustomizeSwitch from "@/components/ui/form/customize-switch";
import { ChevronRight, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

type NotificationState = {
  economy: boolean;
  comfort: boolean;
  business: boolean;
  premium: boolean;
  suv: boolean;
  van: boolean;
  minibus: boolean;
  bus: boolean;
  delivery: boolean;
  vip?: boolean;
  allowNotifications: boolean;
};

export default function RideActions() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [notification, setNotification] = useState<NotificationState>({
    economy: false,
    comfort: false,
    business: false,
    premium: false,
    suv: false,
    van: false,
    minibus: false,
    bus: false,
    delivery: false,
    allowNotifications: false,
  });

  useEffect(() => {
    const fetchVehicleTypes = async () => {
      setIsLoading(true);
      const response = await getVehicleTypeAction();
      const isPermissionGranted =
        "Notification" in window && Notification.permission === "granted";
      if (!response.error && response.data) {
        setNotification((prev) => ({
          ...prev,
          ...response.data,
          allowNotifications: isPermissionGranted,
        }));
      }
      setIsLoading(false);
    };
    fetchVehicleTypes();
  }, []);

  const handleToggle = (type: keyof NotificationState) => {
    setNotification((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const handleSave = async () => {
    if ("Notification" in window && Notification.permission !== "granted") {
      await Notification.requestPermission();
    }

    setIsSaving(true);
    const payload: VehiclTypePayload = {
      economy: notification.economy,
      comfort: notification.comfort,
      van: notification.van,
      premium: notification.premium,
      suv: notification.suv,
      business: notification.business,
      minibus: notification.minibus,
      vip: notification.vip ?? false,
      delivery: notification.delivery,
      bus: notification.bus,
    };
    await createVehicleTypeAction(payload);
    setIsSaving(false);
  };

  return (
    <Dialog>
      <DialogTrigger className="border-Grey-50 bg-Grey-10 text-Grey-800 flex w-full flex-wrap items-start justify-between rounded-xl border px-3 py-3 text-start! text-xs font-medium sm:px-5 sm:text-sm relative">
        <div className="col-start gap-2 ">
          <h6 className="text-Grey-600 text-sm font-medium">
            Receive notifications about new rides requests
          </h6>
          <h2 className="text-Grey-900 text-sm font-medium md:text-base">
            Economy, Comfort, Business, Premium, VIP, SUV, Van, Minibus, Bus,
            Delivery
          </h2>
        </div>
        <div className="flex-center size-10 lg:size-8 rounded-full bg-[#bf2424] lg:absolute lg:top-2 lg:right-2">
          <ChevronRight className="size-8 lg:size-6 text-white" />
        </div>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[98vh] overflow-x-hidden overflow-y-auto p-0"
      >
        <DialogHeader className="border-Grey-50 w-full border-b p-2 text-start!">
          <DialogTitle className="text-Grey-900 text-start text-xl font-semibold md:text-2xl">
            Vehicle Types
          </DialogTitle>
          <p className="text-xs font-normal md:text-base">
            Check all vehicle types that your vehicle has passenger & baggage
            capacity for.
          </p>
        </DialogHeader>
        {isLoading ? (
          <div className="flex h-40 w-full items-center justify-center">
            <Loader2 className="text-Grey-500 size-8 animate-spin" />
          </div>
        ) : (
          <>
            <div className="w-full px-4 pb-4 text-sm">
              <div className="border-Grey-100 flex w-full items-center justify-between border-b py-3">
                <div>
                  <h5 className="text-Grey-600 text-sm font-medium md:text-base">
                    Economy
                  </h5>
                </div>
                <div className="flex items-center gap-2">
                  <CustomizeSwitch
                    isOn={notification.economy}
                    onToggle={() => handleToggle("economy")}
                  />
                </div>
              </div>
              <div className="border-Grey-100 flex w-full items-center justify-between border-b py-3">
                <div>
                  <h5 className="text-Grey-600 text-sm font-medium md:text-base">
                    Comfort
                  </h5>
                </div>
                <div className="flex items-center gap-2">
                  <CustomizeSwitch
                    isOn={notification.comfort}
                    onToggle={() => handleToggle("comfort")}
                  />
                </div>
              </div>
              <div className="border-Grey-100 flex w-full items-center justify-between border-b py-3">
                <div>
                  <h5 className="text-Grey-600 text-sm font-medium md:text-base">
                    Business
                  </h5>
                </div>
                <div className="flex items-center gap-2">
                  <CustomizeSwitch
                    isOn={notification.business}
                    onToggle={() => handleToggle("business")}
                  />
                </div>
              </div>
              <div className="border-Grey-100 flex w-full items-center justify-between border-b py-3">
                <div>
                  <h5 className="text-Grey-600 text-sm font-medium md:text-base">
                    Premium
                  </h5>
                </div>
                <div className="flex items-center gap-2">
                  <CustomizeSwitch
                    isOn={notification.premium}
                    onToggle={() => handleToggle("premium")}
                  />
                </div>
              </div>
              <div className="border-Grey-100 flex w-full items-center justify-between border-b py-3">
                <div>
                  <h5 className="text-Grey-600 text-sm font-medium md:text-base">
                    SUV
                  </h5>
                </div>
                <div className="flex items-center gap-2">
                  <CustomizeSwitch
                    isOn={notification.suv}
                    onToggle={() => handleToggle("suv")}
                  />
                </div>
              </div>
              <div className="border-Grey-100 flex w-full items-center justify-between border-b py-3">
                <div>
                  <h5 className="text-Grey-600 text-sm font-medium md:text-base">
                    Van
                  </h5>
                </div>
                <div className="flex items-center gap-2">
                  <CustomizeSwitch
                    isOn={notification.van}
                    onToggle={() => handleToggle("van")}
                  />
                </div>
              </div>
              <div className="border-Grey-100 flex w-full items-center justify-between border-b py-3">
                <div>
                  <h5 className="text-Grey-600 text-sm font-medium md:text-base">
                    Minibus
                  </h5>
                </div>
                <div className="flex items-center gap-2">
                  <CustomizeSwitch
                    isOn={notification.minibus}
                    onToggle={() => handleToggle("minibus")}
                  />
                </div>
              </div>
              <div className="border-Grey-100 flex w-full items-center justify-between border-b py-3">
                <div>
                  <h5 className="text-Grey-600 text-sm font-medium md:text-base">
                    Bus
                  </h5>
                </div>
                <div className="flex items-center gap-2">
                  <CustomizeSwitch
                    isOn={notification.bus}
                    onToggle={() => handleToggle("bus")}
                  />
                </div>
              </div>
              <div className="border-Grey-100 flex w-full items-center justify-between border-b py-3">
                <div>
                  <h5 className="text-Grey-600 text-sm font-medium md:text-base">
                    Delivery
                  </h5>
                </div>
                <div className="flex items-center gap-2">
                  <CustomizeSwitch
                    isOn={notification.delivery}
                    onToggle={() => handleToggle("delivery")}
                  />
                </div>
              </div>
            </div>
            <div className="flex w-full justify-end p-4 pt-0">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
              >
                {isSaving ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin" />
                    Saving...
                  </div>
                ) : (
                  "Update Notifications"
                )}
              </button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
