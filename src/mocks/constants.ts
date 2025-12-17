import { Option } from "@/components/ui/form/select-field";
import { TFunction } from "i18next";

export const DUMMYDISTANCE = "";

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

export const PASSENGER_CANCELLATION_OPTIONS: Option[] = [
  {
    name: "Change in Travel Plans",
    value: "Change in Travel Plans",
    desc: "The passenger’s schedule changed or the trip is no longer required.",
  },
  {
    name: "Emergency Situation",
    value: "Emergency Situation",
    desc: "A personal or family emergency prevents them from traveling.",
  },
  {
    name: "Illness or Health-Related Issue",
    value: "Illness or Health-Related Issue",
    desc: "The passenger suddenly becomes unwell and cannot proceed with the ride.",
  },
  {
    name: "Driver Delays",
    value: "Driver Delays",
    desc: "The driver is arriving late or significantly behind schedule.",
  },
  {
    name: "Wrong Pickup or Destination Address Entered",
    value: "Wrong Pickup or Destination Address Entered",
    desc: "Passenger realized the details are incorrect and needs to rebook.",
  },
  {
    name: "Trip No Longer Needed",
    value: "Trip No Longer Needed",
    desc: "They found an alternative transportation option or the trip was cancelled.",
  },
  {
    name: "Safety Concerns",
    value: "Safety Concerns",
    desc: "Passenger feels uncomfortable with the driver’s communication, vehicle condition, or circumstances.",
  },
  {
    name: "Miscommunication With Driver",
    value: "Miscommunication With Driver",
    desc: "Passenger and driver cannot align on pickup location, time, or instructions.",
  },
  {
    name: "Unexpected Weather Conditions",
    value: "Unexpected Weather Conditions",
    desc: "Bad weather makes travel unsafe or impossible.",
  },
  {
    name: "Payment Issues",
    value: "Payment Issues",
    desc: "Passenger cannot complete payment or payment failed.",
  },
  {
    name: "Vehicle Does Not Meet Passenger’s Expectations",
    value: "Vehicle Does Not Meet Passenger’s Expectations",
    desc: "The assigned vehicle type does not match what was selected or required.",
  },
  {
    name: "Excessive Fare Increase After Re-estimation",
    value: "Excessive Fare Increase After Re-estimation",
    desc: "Passenger declines revised pricing due to extended time or route.",
  },
  {
    name: "Pickup Time Overrun",
    value: "Pickup Time Overrun",
    desc: "Passenger waited beyond the reasonable or agreed tolerance time.",
  },
  {
    name: "Passenger No Longer Available at Pickup Time",
    value: "Passenger No Longer Available at Pickup Time",
    desc: "They are delayed, still at work, or stuck somewhere.",
  },
  {
    name: "Error in Booking",
    value: "Error in Booking",
    desc: "Passenger booked by mistake (e.g., wrong date/time).",
  },
  {
    name: "Driver Requests Additional Charges Outside App",
    value: "Driver Requests Additional Charges Outside App",
    desc: "Passenger feels the extra request is inappropriate (policy violation).",
  },
  {
    name: "Vehicle Capacity Not Suitable",
    value: "Vehicle Capacity Not Suitable",
    desc: "Passenger has more luggage or more people than the booked capacity.",
  },
  {
    name: "Passenger Prefers Another Driver Option",
    value: "Passenger Prefers Another Driver Option",
    desc: "After reviewing other fare options or ratings, they prefer to rebook.",
  },
  {
    name: "Trip Became Unnecessary Due to Meeting/Event Cancellation",
    value: "Trip Became Unnecessary Due to Meeting/Event Cancellation",
    desc: "Appointment, flight, or event was postponed or cancelled.",
  },
  {
    name: "Driver Not Responding",
    value: "Driver Not Responding",
    desc: "Passenger cannot reach the driver for confirmation.",
  },
];

export const TRAVEL_SERVICE_TABS = (t: TFunction) => [
  { tab: "ride", text: t("ride_km") },
  { tab: "hour", text: t("ride_hr") },
  { tab: "delivery", text: t("delivery_kg") },
];

export const GENERAL_FAQS = [
  {
    title: "What is GetTranzport.com?",
    content:
      "GetTranzport.com is a global long-distance ride-hiring platform where professional drivers set their own fare prices, and passengers choose the best option instantly in a transparent marketplace.",
  },
  {
    title: "How does the platform work?",
    content:
      "Drivers submit different fare prices, passengers compare options, select the best offer, and confirm their ride—quick, fair, and transparent.",
  },
  {
    title: "Is GetTranzport.com available worldwide?",
    content:
      "Yes. The platform operates in all cities and countries, supports multiple languages, and accepts all currencies.",
  },
  {
    title: "How do I book a ride?",
    content:
      "Enter your pickup and destination, review driver price submissions, choose the best offer, and confirm your booking.",
  },
  {
    title: "What type of rides does the platform support?",
    content:
      "The platform specializes in long-distance, intercity, cross-state, and cross-border travel.",
  },
];

export const PERSONAL_FAQS = [
  {
    title: "Can I choose my preferred driver?",
    content:
      "Yes. You can compare multiple driver prices and select your preferred driver based on cost, comfort, rating, or availability.",
  },
  {
    title: "What personal information is required?",
    content:
      "Only basic details such as your name, pickup point, destination, and active contact information.",
  },
  {
    title: "Is my personal data protected?",
    content:
      "Absolutely. All user information is encrypted and handled according to international data-protection standards.",
  },
  {
    title: "Can I cancel a booked ride?",
    content:
      "Yes. Cancellations are allowed based on our official cancellation policy, which explains refund rules depending on timing and ride status.",
  },
  {
    title: "Can I make a booking for someone else?",
    content:
      "Yes. You can book long-distance rides for family members, friends, or clients by providing their accurate details.",
  },
];

export const BUSINESS_FAQS = [
  {
    title: "Does GetTranzport.com support corporate or business travel?",
    content:
      "Yes. Companies can book long-distance rides for employees, executives, or clients with clear upfront pricing.",
  },
  {
    title: "Can businesses schedule future rides?",
    content:
      "Yes. Organizations can pre-schedule long-distance trips, airport transfers, or recurring travel needs.",
  },
  {
    title: "How does transparent pricing benefit businesses?",
    content:
      "Businesses can compare multiple driver rates instantly, which helps them manage travel budgets more effectively.",
  },
  {
    title: "Is there an option for business accounts?",
    content:
      "A business portal will allow companies to manage bookings, track rides, and organize travel for multiple staff members.",
  },
  {
    title: "Do businesses get invoices or receipts?",
    content:
      "Yes. Digital receipts and invoices are automatically generated for all completed rides.",
  },
];

export const DRIVERS_PRICING_FAQS = [
  {
    title: "How do drivers sign up on GetTranzport.com?",
    content:
      "Drivers can register by submitting required documents, vehicle information, identification, and proof of eligibility to operate long-distance rides.",
  },
  {
    title: "Who sets the fare prices?",
    content:
      "Drivers set their own ride prices. This creates a private-sector-driven marketplace where passengers choose from multiple driver-submitted offers.",
  },
  {
    title: "How does the platform ensure pricing fairness?",
    content:
      "Passengers see all driver prices instantly before booking, ensuring openness, competition, and transparent decision-making.",
  },
  {
    title: "What documents do drivers need to join?",
    content: `<ul className="col-start w-full gap-2">
        <li>Drivers must provide:</li>
        <li class"text-xs font-normal text-Grey-500">Valid driver&apos;s license</li>
        <li class"text-xs font-normal text-Grey-500">Vehicle papers</li>
        <li class"text-xs font-normal text-Grey-500">Proof of insurance</li>
        <li class"text-xs font-normal text-Grey-500">National ID</li>
        <li class"text-xs font-normal text-Grey-500">Driver photo</li>
        <li class"text-xs font-normal text-Grey-500">Vehicle photo</li>
        <li class"text-xs font-normal text-Grey-500">
          Authorization letter if the car owner is different from the driver
        </li>
        <li class"text-xs font-normal text-Grey-500">Owner’s national ID (if applicable)</li>
      </ul>`,
  },
  {
    title: "Do drivers pay commissions?",
    content:
      "Yes. A small marketplace service fee is deducted per completed ride to support platform operations.",
  },
  {
    title: "Can drivers cancel rides?",
    content:
      "Yes, but only for valid reasons such as vehicle issues, emergencies, incorrect passenger details, or safety concerns. Frequent cancellations may attract penalties.",
  },
  {
    title: "How quickly do drivers get paid?",
    content:
      "Payments are processed securely and transferred to the driver’s preferred payout method based on their country’s payout policy.",
  },
  {
    title: "Are pricing changes allowed?",
    content:
      "Drivers can adjust their fare prices anytime before the passenger selects an offer. Once accepted, the price becomes final.",
  },
];

export const VEHICLES_OFFERS = [
  { name: "Wifi", icon: "/svgs/offers/wifi.svg", value: "wifi" },
  { name: "Water", icon: "/svgs/offers/drinks.svg", value: "water" },
  { name: "Charger", icon: "/svgs/offers/charge.svg", value: "charger" },
  {
    name: "Disabled",
    icon: "/svgs/offers/booster-seat.svg",
    value: "disabled",
  },
  {
    name: "Armored",
    icon: "/svgs/offers/protected-glass.svg",
    value: "armored",
  },
  {
    name: "Air conditioner",
    icon: "/svgs/offers/ac.svg",
    value: "ac",
  },
];

export const PACKAGE_TYPES_OPTIONS = [
  { name: "Food", value: "Food" },
  { name: "Groceries", value: "Groceries" },
  { name: "Documents", value: "Documents" },
  { name: "Electronics", value: "Electronics" },
  { name: "Clothing & Accessories", value: "Clothing & Accessories" },
  { name: "Medicines / Pharmacy", value: "Medicines / Pharmacy" },
  { name: "Fragile Items", value: "Fragile Items" },
  { name: "Small Parcel", value: "Small Parcel" },
  { name: "Medium Parcel", value: "Medium Parcel" },
  { name: "Large Parcel", value: "Large Parcel" },
  { name: "Furniture / Bulky Item", value: "Furniture / Bulky Item" },
  { name: "Flowers & Gifts", value: "Flowers & Gifts" },
  { name: "Pet Supplies", value: "Pet Supplies" },
  { name: "Personal Items", value: "Personal Items" },
  {
    name: "Stationery / Office Supplies",
    value: "Stationery / Office Supplies",
  },
];

export const COLOR_OPTIONS = [
  { label: "Beige", value: "beige" },
  { label: "Black", value: "black" },
  { label: "Blue", value: "blue" },
  { label: "Brown", value: "brown" },
  { label: "Gold", value: "gold" },
  { label: "Grey", value: "grey" },
  { label: "Orange", value: "orange" },
  { label: "Purple", value: "purple" },
  { label: "Red", value: "red" },
  { label: "Silver", value: "silver" },
  { label: "White", value: "white" },
  { label: "Yellow", value: "yellow" },
];

export const LIMITED_TIME_OFFERS = [
  { name: "30 minutes", value: "30 minutes" },
  { name: "1h", value: "1 hour" },
  { name: "2h", value: "2 hours" },
  { name: "8h", value: "8 hours" },
  { name: "12h", value: "12 hours" },
  { name: "1d", value: "1 day" },
  { name: "2d", value: "2 days" },
  { name: "4d", value: "4 days" },
  { name: "6d", value: "6 days" },
];

export const CARRIER_TAB_FILTERS = [
  {
    tab: "ride_offer",
    text: "Ride/Km",
  },
  {
    tab: "hourly_ride",
    text: "Ride/Hr",
  },
  {
    tab: "delivery",
    text: "Delivery/Kg",
  },
];

export const OFFER_FEATURE_MAP: Record<string, keyof TripOffer> = {
  wifi: "has_wifi",
  water: "has_water",
  charger: "has_charger",
  disabled: "has_disabled",
  armored: "has_armored",
  ac: "has_ac",
};

export const requestTypeMap: Record<OriginalRequestType, RequestType> = {
  ride: "ride_offer",
  delivery: "delivery",
  hourly: "hourly_ride",
};


export const CURRENCIES: Record<CurrencyCode, CurrencyType> = {
  USD: { code: "USD", symbol: "$", name: "US Dollar" },
  EUR: { code: "EUR", symbol: "€", name: "Euro" },
  GBP: { code: "GBP", symbol: "£", name: "British Pound" },
  NGN: { code: "NGN", symbol: "₦", name: "Nigerian Naira" },
  CAD: { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  AUD: { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  JPY: { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  CNY: { code: "CNY", symbol: "¥", name: "Chinese Yuan" },
  INR: { code: "INR", symbol: "₹", name: "Indian Rupee" },
  ZAR: { code: "ZAR", symbol: "R", name: "South African Rand" },
  AED: { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
  KES: { code: "KES", symbol: "KSh", name: "Kenyan Shilling" },
  GHS: { code: "GHS", symbol: "₵", name: "Ghanaian Cedi" },
};

export const CURRENCY_LIST = Object.values(CURRENCIES);
