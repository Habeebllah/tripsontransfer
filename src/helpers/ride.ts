export function getPickupText(order: TripRequest) {
  if (order.request_type === "ride") {
    return order.pickup_location ?? order.pickup;
  }

  return order.pickup_address;
}

export function getDropoffText(order: TripRequest) {
  if (order.request_type === "ride") {
    return order.dropoff_location ?? order.dropoff;
  }

  return order.dropoff_address;
}

export function getTripDate(order: TripRequest) {
  if (order.request_type === "ride") {
    return order.pickup_date;
  }

  if (order.request_type === "hourly") {
    return order.pickup_date;
  }

  // delivery
  return order.date;
}

export function getTripTime(order: TripRequest) {
  if (order.request_type === "ride") {
    return order.pickup_time;
  }

  if (order.request_type === "hourly") {
    return order.pickup_time;
  }

  // delivery
  return order.time;
}

export function getPassengerCount(order: TripRequest) {
  if (order.request_type === "ride" || order.request_type === "hourly") {
    return order.adults + order.kids;
  }

  return null;
}

export function getLuggageCount(order: TripRequest) {
  if (order.request_type === "ride" || order.request_type === "hourly") {
    return order.luggage;
  }

  return null;
}

export function getDropoffDateCount(order: TripRequest) {
  if (order.request_type === "ride" || order.request_type === "hourly") {
    return {
      date: order.dropoff_date,
      time: order.dropoff_time,
      pickup_date: order.pickup_date,
      pickup_time: order.pickup_time,
    };
  }

  if (order.request_type === "delivery") {
    return {
      pickup_date: order.date,
      pickup_time: order.time,
    };
  }

  return null;
}

export function getDistanceText(order: TripRequest) {
  return `${order.distance} ${order.distance_unit}`;
}

export function isDeliveryRequest(
  order: TripRequest,
): order is DeliveryRequest {
  return order.request_type === "delivery";
}

export function getDriverInfo(offer: TripOfferUnion | undefined | null) {
  if (!offer) return null;

  // Ride
  if ("driver_fullname" in offer) {
    return {
      fullname: offer.driver_fullname,
      email: offer.driver_email,
      phone: offer.driver_phone,
    };
  }

  // Hourly / Delivery
  if ("driver_info" in offer && offer.driver_info) {
    return {
      fullname: offer.driver_info.fullname,
      email: offer.driver_info.email,
      phone: offer.driver_info.phone,
    };
  }

  return null;
}

export const isTripOffer = (offer: TripOfferUnion): offer is TripOffer =>
  (offer as TripOffer).offer_type !== undefined;

export function isDeliveryTripOffer(
  offer: TripOfferUnion,
): offer is DeliveryTripOffer {
  return (offer as DeliveryTripOffer).offer_type === "delivery";
}

export function isHourlyTripOffer(
  offer: TripOfferUnion,
): offer is HourlyTripOffer {
  return (offer as HourlyTripOffer).offer_type === "hourly";
}

export const isTripRequestOffer = (
  offer: TripOfferUnion | undefined,
): offer is TripOffer => !!offer && "driver_fullname" in offer;

export function isDeliveryTripRequestOffer(
  offer: TripOfferUnion | undefined,
): offer is DeliveryTripOffer {
  return !!offer && (offer as DeliveryTripOffer).offer_type === "delivery";
}

export function isHourlyTripRequestOffer(
  offer: TripOfferUnion | undefined,
): offer is HourlyTripOffer {
  return !!offer && (offer as HourlyTripOffer).offer_type === "hourly";
}
