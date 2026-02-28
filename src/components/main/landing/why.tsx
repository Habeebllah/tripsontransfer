"use client";

import Image from "next/image";

export default function Why() {
  return (
    <section>
      <div className="container py-12 md:py-20">
        <div className="col-center mb-12 gap-7">
          <div className="col-center w-full gap-5">
            <h4 className="flex-center text-Aqua-300 rounded-md p-1 text-sm font-medium shadow-[0px_1px_2px_0px_#0D0D120F]">
              <svg
                width="21"
                height="20"
                viewBox="0 0 21 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.25 2.5L3.75 11.5H10.5L9.75 17.5L17.25 8.5H10.5L11.25 2.5Z"
                  stroke="#0D3BBA"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Why GetTranzport
            </h4>
            <h2 className="max-w-101.25 text-center text-3xl font-bold md:text-4xl lg:text-5xl">
              Travel Made Simple & Reliable
            </h2>
            <p className="text-Grey-500 max-w-240 text-center text-sm font-normal md:text-base">
              At GetTranzport.com, our mission is to redefine long-distance
              travel by making every journey easier, safer, and more transparent
              for both passengers and drivers. We operate in all cities and all
              countries of the world — speaking every language and transacting
              in every currency — to give you a reliable ride-hiring experience
              anywhere you go.
            </p>
          </div>
        </div>
        <div className="grid w-full gap-6 lg:grid-cols-3">
          <div className="col-start gap-6">
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src="/svgs/why1.svg" alt="icon" width={80} height={80} />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  Reliable Every Time
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  We ensure timely pickups and smooth rides, so you never worry
                  about delays or missed appointments.
                </p>
              </div>
            </div>
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src="/svgs/why2.svg" alt="icon" width={80} height={80} />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  Transparent Pricing
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  No hidden costs or surprise fees — get clear, upfront fares
                  you can trust before you book.
                </p>
              </div>
            </div>
          </div>
          <div className="w-full">
            <Image
              src="/images/why.png"
              alt="why image"
              className="h-full rounded-lg object-cover"
              width={600}
              height={400}
            />
          </div>
          <div className="col-start gap-6">
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src="/svgs/why3.svg" alt="icon" width={80} height={80} />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  Comfort & Choice
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  From economy cars to luxury vans, choose the ride that fits
                  your style, group size, or occasion.
                </p>
              </div>
            </div>
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image src="/svgs/why4.svg" alt="icon" width={80} height={80} />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  Safety First Always
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  All drivers are verified professionals, vehicles
                  well-maintained, and your journey secured with strict safety
                  standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
