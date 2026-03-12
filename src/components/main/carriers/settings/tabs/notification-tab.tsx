"use client";

import CustomizeSwitch from "@/components/ui/form/customize-switch";
import { useEffect, useState } from "react";
import RideActions from "../actions/ride-actions";
import { showErrorToast } from "@/lib/toast";

export default function NotificationTab() {
  const [isLoaded, setIsLoaded] = useState(false);
  console.log("🚀 ~ NotificationTab ~ isLoaded:", isLoaded)
  const [notification, setNotification] = useState({
    newRideRequest: true,
    newRideViaEmail: true,
    newRideViaSms: true,
    nearbyRequest: false,
    rideStart: false,
    allowNotifications: false,
  });

  useEffect(() => {
    const storedNotifications = localStorage.getItem("notifications");
    if (storedNotifications) {
      setNotification(JSON.parse(storedNotifications));
    }
    setIsLoaded(true);
  }, []);

  const handleToggle = async (type: keyof typeof notification) => {
    if (!("Notification" in window)) {
      showErrorToast("This browser does not support desktop notifications.");
      return;
    }

    // iOS/Safari fix: Only ask if permission is currently 'default'
    if (Notification.permission === "default") {
      try {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
          showErrorToast(
            "Permission denied. Please enable notifications in your browser settings.",
          );
          return;
        }
      } catch {
        showErrorToast(
          "Notifications must be enabled from your Home Screen on iOS.",
        );
        return;
      }
    }

    // If permission is already denied in settings
    if (Notification.permission === "denied") {
      showErrorToast(
        "Notifications are blocked. Please reset permissions in your browser settings.",
      );
      return;
    }

    // Update state and localStorage
    setNotification((prev) => {
      const updatedState = {
        ...prev,
        [type]: !prev[type],
        allowNotifications: true,
      };
      localStorage.setItem("notifications", JSON.stringify(updatedState));
      return updatedState;
    });
  };

  return (
    <div className="col-center gap-5 pb-20">
      <h2 className="text-xl font-semibold text-black">Notification</h2>
      <div className="flex w-full flex-col gap-4">
        <RideActions />
        <div className="border-Grey-100 flex w-full items-center justify-between rounded-lg border px-4 py-6">
          <div>
            <h5 className="text-Grey-600 text-sm font-medium md:text-base">
              Receive notifications about new ride requests by push
            </h5>
          </div>
          <div className="flex items-center gap-2">
            <CustomizeSwitch
              isOn={notification.newRideRequest}
              onToggle={() => handleToggle("newRideRequest")}
            />
          </div>
        </div>
        <div className="border-Grey-100 flex w-full items-center justify-between rounded-lg border px-4 py-6">
          <div>
            <h5 className="text-Grey-600 text-sm font-medium md:text-base">
              Receive notifications about new ride requests by email
            </h5>
          </div>
          <div className="flex items-center gap-2">
            <CustomizeSwitch
              isOn={notification.newRideViaEmail}
              onToggle={() => handleToggle("newRideViaEmail")}
            />
          </div>
        </div>
        <div className="border-Grey-100 flex w-full items-center justify-between rounded-lg border px-4 py-6">
          <div>
            <h5 className="text-Grey-600 text-sm font-medium md:text-base">
              Receive notifications about new ride requests by SMS
            </h5>
          </div>
          <div className="flex items-center gap-2">
            <CustomizeSwitch
              isOn={notification.newRideViaSms}
              onToggle={() => handleToggle("newRideViaSms")}
            />
          </div>
        </div>
        <div className="border-Grey-100 flex w-full items-center justify-between rounded-lg border px-4 py-6">
          <div>
            <h5 className="text-Grey-600 text-sm font-medium md:text-base">
              Receive pushes about nearby urgent requests
            </h5>
          </div>
          <div className="flex items-center gap-2">
            <CustomizeSwitch
              isOn={notification.nearbyRequest}
              onToggle={() => handleToggle("nearbyRequest")}
            />
          </div>
        </div>
        <div className="border-Grey-100 flex w-full items-center justify-between rounded-lg border px-4 py-6">
          <div>
            <h5 className="text-Grey-600 text-sm font-medium md:text-base">
              Receive notifications 24 hours prior to the ride start
            </h5>
          </div>
          <div className="flex items-center gap-2">
            <CustomizeSwitch
              isOn={notification.rideStart}
              onToggle={() => handleToggle("rideStart")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
