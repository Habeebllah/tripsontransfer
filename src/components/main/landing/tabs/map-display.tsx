// import { useBooking } from "@/context/booking-context";

export function MapDisplay() {
  //   const { from, to } = useBooking();

  return (
    <div className="relative order-1 size-full max-w-full border bg-gray-200 lg:rounded-2xl lg:order-2">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.156148482005!2d-73.9883951251325!3d40.758590234763865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2585500e85589%3A0x18f39d1f8ee2a312!2sNew%20York%20Marriott%20Marquis!5e0!3m2!1sen!2sng!4v1760390239600!5m2!1sen!2sng"
        className="h-[400px] w-full lg:rounded-2xl lg:h-full"
        loading="lazy"
      ></iframe>
    </div>
  );
}
