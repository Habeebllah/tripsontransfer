export const AvailableOffers = [
  {
    car: "/images/cars/economy.png",
    title: "Chevrolet Traverse, 2019",
    offers: [
      "/svgs/offers/wifi.svg",
      "/svgs/offers/charge.svg",
      "/svgs/offers/drinks.svg",
      "/svgs/offers/ac.svg",
      "/svgs/offers/booster-seat.svg",
      "/svgs/offers/protected-glass.svg",
    ],
    price: 140,
  },
  {
    car: "/images/cars/economy.png",
    title: "Toyota camry Hev",
    offers: [
      "/svgs/offers/wifi.svg",
      "/svgs/offers/charge.svg",
      "/svgs/offers/ac.svg",
    ],
    price: 100,
  },
  {
    car: "/images/cars/economy.png",
    title: "Chevrolet Traverse, 2019",
    offers: [
      "/svgs/offers/charge.svg",
      "/svgs/offers/drinks.svg",
      "/svgs/offers/ac.svg",
      "/svgs/offers/booster-seat.svg",
    ],
    price: 140,
  },
];

export const orders = [
  {
    id: "BK-2025-001231",
    status: "Requesting offers",
    from: "Los Angeles International Airport (LAX)",
    to: "Union Square Cafe, East 19th Street, New York, NY, USA",
    date: "1 May 2025, 08:00",
    passengers: 2,
    offers: 0,
  },
  {
    id: "BK-2025-001232",
    status: "Cancelled",
    from: "New York Marriott Marquis, Broadway",
    to: "Union Square Cafe, East 19th Street",
    date: "1 May 2025, 08:00",
    passengers: 2,
    offers: 2,
  },
  {
    id: "BK-2025-001233",
    status: "Confirmed",
    from: "Los Angeles International Airport (LAX)",
    to: "316 Golden Beach Drive",
    date: "1 May 2025, 08:00",
    passengers: 2,
    offers: 2,
    price: 85,
  },
  {
    id: "BK-2025-001234",
    status: "In-progress",
    from: "Los Angeles International Airport (LAX)",
    to: "316 Golden Beach Drive",
    date: "1 May 2025, 08:00",
    passengers: 2,
    offers: 2,
    price: 85,
  },
  {
    id: "BK-2025-001235",
    status: "Completed",
    from: "Los Angeles International Airport (LAX)",
    to: "316 Golden Beach Drive",
    date: "1 May 2025, 08:00",
    passengers: 2,
    offers: 2,
    price: 85,
  },
];

export const offers = [
  "/svgs/offers/wifi.svg",
  "/svgs/offers/charge.svg",
  "/svgs/offers/drinks.svg",
  "/svgs/offers/ac.svg",
  "/svgs/offers/booster-seat.svg",
  "/svgs/offers/protected-glass.svg",
];

export const newRequestData: RequestCardProps[] = [
  {
    requestId: "#86HGF5570",
    date: "Sun 28 Sep",
    time: "4:41 PM",
    pickupLocation: "94648 Murphy Wells, Jonstad 15893,Nayasharak Point",
    dropoffLocation: "94648 Murphy Wells, Jonstad 15893,Nayasharak Point",
    distance: "41km",
    duration: "~ 52 Mins",
    vehicleType: "Economy",
    passengers: 1,
    isReturnTrip: false,
    newOffer: true,
  },
  {
    requestId: "#86HGF5570",
    date: "Sun 28 Sep",
    time: "4:41 PM",
    pickupLocation: "94648 Murphy Wells, Jonstad 15893,Nayasharak Point",
    dropoffLocation: "94648 Murphy Wells, Jonstad 15893,Nayasharak Point",
    distance: "41km",
    duration: "~ 52 Mins",
    vehicleType: "Comfort",
    passengers: 1,
    isReturnTrip: true,
    newOffer: true,
  },
];

export const requestWithMyOfferData: RequestCardProps[] = [
  {
    requestId: "#86HGF5570",
    date: "Sun 28 Sep",
    time: "4:41 PM",
    pickupLocation: "94648 Murphy Wells, Jonstad 15893,Nayasharak Point",
    dropoffLocation: "94648 Murphy Wells, Jonstad 15893,Nayasharak Point",
    distance: "41km",
    duration: "~ 52 Mins",
    vehicleType: "Economy",
    passengers: 1,
    isReturnTrip: false,
    newOffer: false,
  },
  {
    requestId: "#86HGF5570",
    date: "Sun 28 Sep",
    time: "4:41 PM",
    pickupLocation: "94648 Murphy Wells, Jonstad 15893,Nayasharak Point",
    dropoffLocation: "94648 Murphy Wells, Jonstad 15893,Nayasharak Point",
    distance: "41km",
    duration: "~ 52 Mins",
    vehicleType: "Comfort",
    passengers: 1,
    isReturnTrip: true,
    newOffer: true,
  },
];

export const rideCards: RideCardType[] = [
  {
    id: "BK-2025-001233",
    status: "Confirmed",
    pickupLocation: "Los Angeles International Airport (LAX)",
    dropoffLocation: "316 Golden Beach Drive",
    date: "1 May 2025, 08:00",
  },
  {
    id: "BK-2025-001243",
    status: "Upcoming",
    pickupLocation: "Los Angeles International Airport (LAX)",
    dropoffLocation: "316 Golden Beach Drive",
    date: "1 May 2025, 08:00",
  },
  {
    id: "BK-2025-001234",
    status: "In-progress",
    pickupLocation: "Los Angeles International Airport (LAX)",
    dropoffLocation: "316 Golden Beach Drive",
    date: "1 May 2025, 08:00",
  },
  {
    id: "BK-2025-001246",
    status: "Completed",
    pickupLocation: "Los Angeles International Airport (LAX)",
    dropoffLocation: "316 Golden Beach Drive",
    date: "1 May 2025, 08:00",
  },
];

export const pastRideCards: RideCardType[] = [
  {
    id: "BK-2025-001233",
    status: "Upcoming",
    pickupLocation: "Los Angeles International Airport (LAX)",
    dropoffLocation: "316 Golden Beach Drive",
    date: "1 May 2025, 08:00",
  },
  {
    id: "BK-2025-001234",
    status: "Dispute",
    pickupLocation: "Los Angeles International Airport (LAX)",
    dropoffLocation: "316 Golden Beach Drive",
    date: "1 May 2025, 08:00",
  },
];
