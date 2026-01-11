export const StorageKeys = {
  passengerNotifications: "passenger_notifications",
};

export type PassengerNotificationStorage = {
  newOfferFromCarriers: boolean;
  newAndSpecial: boolean;
};

export function getPassengerNotifications(): PassengerNotificationStorage | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem(StorageKeys.passengerNotifications);
  return raw ? JSON.parse(raw) : null;
}

export function setPassengerNotifications(data: PassengerNotificationStorage) {
  if (typeof window === "undefined") return;
  localStorage.setItem(
    StorageKeys.passengerNotifications,
    JSON.stringify(data),
  );
}
