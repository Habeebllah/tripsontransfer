"use client";

import DynamicSwiper from "@/components/ui/swiper/dynamic-swiper";
import GetUserName from "../header/get-user-name";
import { useTranslation } from "react-i18next";
import { getI18nData } from "@/helpers/i18n-helper";
import { TestimonySectionSchema } from "@/types/translation";

const testimonials = [
  {
    text: "GetTranzport has been a game changer for my frequent business trips. Reliable drivers and transparent pricing every time.",
    name: "Maria L",
    place: "New York",
  },
  {
    text: "Booking with GetTranzport was seamless. My driver was waiting at JFK, friendly, and the ride into Manhattan was smooth.",
    name: "John S",
    place: "London, United Kingdom",
  },
  {
    text: "I booked a luxury van for my family vacation. The ride was smooth, on time, and extremely comfortable.",
    name: "Fatima A",
    place: "Dubai, UAE",
  },
  {
    text: "Excellent service! The car was clean and the driver was punctual and professional. Highly recommend GetTranzport.",
    name: "David K",
    place: "Berlin, Germany",
  },
  {
    text: "My airport transfer was stress-free thanks to GetTranzport. Will definitely use them again for my next trip.",
    name: "Sophia P",
    place: "Paris, France",
  },
  {
    text: "The best transportation service I've used. Always on time, courteous drivers, and comfortable vehicles.",
    name: "Ahmed Z",
    place: "Cairo, Egypt",
  },
  {
    text: "Traveling with GetTranzport is a pleasure. They make every journey enjoyable and reliable.",
    name: "Elena R",
    place: "Rome, Italy",
  },
  {
    text: "Fantastic experience from booking to drop-off. GetTranzport truly understands customer service.",
    name: "Michael B",
    place: "Sydney, Australia",
  },
];

export default function Testimony() {
  const { t } = useTranslation();
  const data = getI18nData<TestimonySectionSchema>(
    t,
    "landing_page",
    "t_05.s",
  );

  return (
    <section className="bg-Aqua-300 text-white">
      <div className="container py-12 md:py-20">
        <div className="col-center mb-12 gap-7">
          <div className="col-center w-full gap-5">
            <h4 className="flex-center text-sm font-medium">
              <svg
                width="25"
                height="25"
                viewBox="0 0 25 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.08341 18.21C4.05316 17.1164 3.5 15.8889 3.5 13.8993C3.5 10.3998 5.95651 7.26264 9.53059 5.71216L10.4233 7.08977C7.08804 8.89437 6.43618 11.235 6.17564 12.711C6.71263 12.4333 7.41558 12.3356 8.10471 12.3995C9.90908 12.5667 11.3312 14.048 11.3312 15.8889C11.3312 17.8219 9.76416 19.3889 7.83116 19.3889C6.7581 19.3889 5.73196 18.8985 5.08341 18.21ZM15.0834 18.21C14.0532 17.1164 13.5 15.8889 13.5 13.8993C13.5 10.3998 15.9565 7.26264 19.5306 5.71216L20.4233 7.08977C17.088 8.89437 16.4362 11.235 16.1756 12.711C16.7126 12.4333 17.4156 12.3356 18.1047 12.3995C19.9091 12.5667 21.3312 14.048 21.3312 15.8889C21.3312 17.8219 19.7642 19.3889 17.8312 19.3889C16.7581 19.3889 15.732 18.8985 15.0834 18.21Z"
                  fill="white"
                />
              </svg>
              {data?.t_h_t_06}
            </h4>
            <h2 className="max-w-76.25 text-center text-3xl font-bold md:text-4xl lg:text-5xl">
              {data?.t_h_t_01}
            </h2>
          </div>
        </div>

        <DynamicSwiper
          data={testimonials}
          slidesPerView={3}
          className="mx-0! size-full max-w-full"
          showPagination={false}
          showNavigation={false}
          showCustomPaginationPagination={true}
          customPaginationClassName="absolute w-fit left-2/4 -translate-x-2/4 bottom-1 z-10"
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          renderSlide={(info: {
            text: string;
            name: string;
            place: string;
          }) => {
            return (
              <div className="col-start mb-9 w-[95%] gap-6 rounded-xl border border-white bg-[#21c462] p-5 text-white">
                <p className="text-base font-medium">{info.text}</p>
                <div className="flex-start gap-4">
                  <GetUserName fullName={info.name} className="size-10" />
                  <div className="col-start">
                    <h3 className="text-lg font-semibold">{info.name}</h3>
                    <p className="text-sm font-normal">{info.place}</p>
                  </div>
                </div>
              </div>
            );
          }}
        />
      </div>
    </section>
  );
}
