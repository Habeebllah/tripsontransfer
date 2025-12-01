import { Option } from "@/components/ui/form/select-field";

export const INITIAL_CAMERA = {
  center: { lat: 40.7, lng: -74 },
  zoom: 12,
};

export const CARRIERCANCELLATIONOPTIONS: Option[] = [
  {
    name: "Passenger Is Not Ready After Arrival",
    value: "Passenger Is Not Ready After Arrival",
    desc: "Driver waits the standard allowed waiting time (e.g., 5 minutes for regular rides, 10 minutes for premium rides), and the passenger still hasn’t shown up.",
  },
  {
    name: "Incorrect or Unsafe Pickup Location",
    value: "Incorrect or Unsafe Pickup Location",
    desc: "Address provided is incomplete or leads to a restricted area.",
  },
  {
    name: "Passenger Requests a Change Against Platform Policy",
    value: "Passenger Requests a Change Against Platform Policy",
    desc: "Major destination change after pickup was accepted or extra stops outside the agreed fare.",
  },
  {
    name: "Passenger Displays Unsafe or Concerning Behaviour",
    value: "Passenger Displays Unsafe or Concerning Behaviour",
    desc: "Visible intoxication that may cause risk.\n  Aggressive behaviour, harassment, or threats. \n Passenger attempts to exceed vehicle seating capacity.",
  },
  {
    name: "Vehicle Safety or Mechanical Issues",
    value: "Vehicle Safety or Mechanical Issues",
    desc: "Flat tire, engine warning, or sudden mechanical fault. \n Vehicle becomes temporarily unfit to complete the trip.",
  },
  {
    name: "Emergency or Unforeseen Personal Circumstances",
    value: "Emergency or Unforeseen Personal Circumstances",
    desc: "Sudden illness of the driver. \n Family emergency requiring immediate attention.",
  },
  {
    name: "Traffic Restrictions or Unexpected Road Closures",
    value: "Traffic Restrictions or Unexpected Road Closures",
    desc: "Roads closed due to accidents or police activity. Snowstorms or severe weather making the route unsafe.",
  },
  {
    name: "Passenger Violates Platform Safety Rules",
    value: "Passenger Violates Platform Safety Rules",
    desc: "Passenger tries to bring prohibited items (e.g., open alcohol, weapons). \n Passenger attempts to travel with an unrestrained pet without prior notice.",
  },
  {
    name: "Rider Provides Wrong Passenger Count",
    value: "Rider Provides Wrong Passenger Count",
    desc: "More passengers than the vehicle is licensed or insured to carry.",
  },
];


export const TRAVEL_SERVICE_TABS = [
  { tab: "ride", text: "Ride/Km" },
  { tab: "hour", text: "Ride/Hr" },
  { tab: "delivery", text: "Delivery/Kg" },
];