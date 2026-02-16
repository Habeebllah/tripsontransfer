import DocumentIcon from "./icons/document-icon";
import DollarIcon from "./icons/dollar-icon";
import NotificationBell from "./icons/notification-bell";
import PickupIcon from "./icons/pickup-icon";
import ReviewIcon from "./icons/review-icon";
import UsersIcon from "./icons/users-icon";
import VehicleIcon from "./icons/vehicle-icon";

export const settingsTabs = [
  {
    icon: UsersIcon,
    query: "carrier-profile",
    text: "Carrier / Legal Entity profile",
  },
  {
    icon: UsersIcon,
    query: "carrier-individual-profile",
    text: "Individual Driver Profile",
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
    text: "Preferred Operating Countries & Provinces/States",
  },

  {
    icon: DollarIcon,
    query: "payment",
    text: "Payout Methods",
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
    query: "personal-info",
    text: "Personal Details",
  },
  {
    icon: UsersIcon,
    query: "users",
    text: "Drivers under me (If applicable)",
  },
];
