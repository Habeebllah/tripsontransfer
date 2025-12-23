"use client";

import CustomizeSwitch from "@/components/ui/form/customize-switch";
import { useEffect, useState } from "react";
import RideActions from "../actions/ride-actions";

export default function NotificationTab() {
  const [isLoaded, setIsLoaded] = useState(false);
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

  useEffect(() => {
    if (!isLoaded) return;

    const requestNotificationPermission = async () => {
      if ("Notification" in window) {
        const permission = await Notification.requestPermission();
        const allowNotifications = permission === "granted";

        if (allowNotifications) {
          setNotification((prev) => {
            const updatedState = {
              ...prev,
              allowNotifications,
              newRideRequest: allowNotifications,
              newRideViaEmail: allowNotifications,
              newRideViaSms: allowNotifications,
              nearbyRequest: allowNotifications,
              rideStart: allowNotifications,
            };
            localStorage.setItem("notifications", JSON.stringify(updatedState));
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

  const handleToggle = (type: keyof typeof notification) => {
    if (notification.allowNotifications) {
      setNotification((prev) => {
        const updatedState = {
          ...prev,
          [type]: !prev[type],
        };
        localStorage.setItem("notifications", JSON.stringify(updatedState));
        return updatedState;
      });
    }
  };

  return (
    <div className="col-center gap-5">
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
