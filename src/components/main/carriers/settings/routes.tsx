import DocumentIcon from "./icons/document-icon";
import DollarIcon from "./icons/dollar-icon";
import NotificationBell from "./icons/notification-bell";
import PickupIcon from "./icons/pickup-icon";
import ReviewIcon from "./icons/review-icon";
import SupportIcon from "./icons/support-icon";
import UsersIcon from "./icons/users-icon";
import VehicleIcon from "./icons/vehicle-icon";

export const settingsTabs = [
  {
    icon: UsersIcon,
    query: "carrier-profile",
    text: "Carrier profile",
  },
  {
    icon: VehicleIcon,
    query: "vehicle",
    text: "Vehicles",
  },
  {
    icon: DocumentIcon,
    query: "documents",
    text: "Documents",
  },

  {
    icon: PickupIcon,
    query: "preferred-pickup-areas",
    text: "Preferred Pickup Cities",
  },

  {
    icon: DollarIcon,
    query: "payment",
    text: "Payment",
  },
  {
    icon: NotificationBell,
    query: "notification",
    text: "Notifications",
  },
  {
    icon: ReviewIcon,
    query: "reviews",
    text: "Reviews",
  },
  {
    icon: UsersIcon,
    query: "users",
    text: "Drivers under me (If applicable)",
  },
  {
    icon: SupportIcon,
    query: "support",
    text: "Support",
  },
];
