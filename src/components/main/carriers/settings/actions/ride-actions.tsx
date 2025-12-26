/* eslint-disable @typescript-eslint/no-explicit-any */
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
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function RideActions() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [notification, setNotification] = useState({
    economy: true,
    comfort: true,
    business: true,
    premium: true,
    suv: false,
    van: true,
    minibus: true,
    bus: true,
    parcel: false,
    allowNotifications: false,
  });

  useEffect(() => {
    const fetchVehicleTypes = async () => {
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
      setIsLoaded(true);
    };
    fetchVehicleTypes();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const requestNotificationPermission = async () => {
      if ("Notification" in window) {
        const permission = await Notification.requestPermission();
        const allowNotifications = permission === "granted";

        if (allowNotifications) {
          setNotification((prev: any) => {
            const updatedState = {
              ...prev,
              allowNotifications,
              economy: allowNotifications,
              comfort: allowNotifications,
              business: allowNotifications,
              premium: allowNotifications,
              suv: allowNotifications,
              van: allowNotifications,
              minibus: allowNotifications,
              bus: allowNotifications,
              parcel: allowNotifications,
            };
            const { allowNotifications: _, ...data } = updatedState;
            console.log("🚀 ~ requestNotificationPermission ~ _:", _)
            createVehicleTypeAction(data as VehiclTypePayload);
            return updatedState;
          });
        }
      } else {
        console.warn("Browser does not support notifications.");
      }
    };

    if (!notification.allowNotifications) {
      requestNotificationPermission();
    }
  }, [notification.allowNotifications, isLoaded]);

  const handleToggle = async (type: keyof typeof notification) => {
    if (notification.allowNotifications) {
      const updatedState = {
        ...notification,
        [type]: !notification[type],
      };
      setNotification(updatedState);
      const { allowNotifications, ...data } = updatedState;
      console.log("🚀 ~ handleToggle ~ allowNotifications:", allowNotifications)
      await createVehicleTypeAction(data as any);
    }
  };

  return (
    <Dialog>
      <DialogTrigger className="border-Grey-50 bg-Grey-10 text-Grey-800 flex w-full flex-wrap items-start justify-between gap-2 rounded-xl border px-3 py-3 text-start! text-xs font-medium sm:px-5 sm:text-sm">
        <div className="col-start gap-2">
          <h6 className="text-Grey-600 text-sm font-medium">
            Receive notifications about new rides requests
          </h6>
          <h2 className="text-Grey-900 text-sm font-medium md:text-base">
            Economy, Comfort, Business, Premium, VIP, SUV, Van, Minibus, Bus,
            Parcel
          </h2>
        </div>
        <ChevronDown className="size-6" />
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
                Parcel
              </h5>
            </div>
            <div className="flex items-center gap-2">
              <CustomizeSwitch
                isOn={notification.parcel}
                onToggle={() => handleToggle("parcel")}
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
