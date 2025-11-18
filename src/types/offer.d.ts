type RequestCardProps = {
  date: string;
  time: string;
  requestId: string;
  pickupLocation: string;
  dropoffLocation: string;
  distance: string;
  duration: string;
  vehicleType: string;
  passengers: number;
  isReturnTrip: boolean;
  newOffer: boolean;
};

type RideCardType = {
  id: string;
  status: string;
  date: string;
  pickupLocation: string;
  dropoffLocation: string;
};
