import Image from "next/image";

export default function BusinessWhy() {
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
              Why Partner with Us
            </h2>
          </div>
        </div>
        <div className="grid w-full gap-6 lg:grid-cols-3">
          <div className="col-start gap-6">
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image
                src="/svgs/business-1.svg"
                alt="icon"
                width={80}
                height={80}
              />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  Customised Travel & Billing
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  Get rates and invoicing designed for your organization’s needs
                  — clear billing, flexible payment terms.
                </p>
              </div>
            </div>
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image
                src="/svgs/business-2.svg"
                alt="icon"
                width={80}
                height={80}
              />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  Scale with Ease
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  Whether it’s single-day events or ongoing transport for staff
                  & clients, we have the capacity and network globally.
                </p>
              </div>
            </div>
          </div>
          <div className="w-full">
            <Image
              src="/images/business-why.png"
              alt="why image"
              className="rounded-lg"
              width={600}
              height={400}
            />
          </div>
          <div className="col-start gap-6">
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image
                src="/svgs/business-3.svg"
                alt="icon"
                width={80}
                height={80}
              />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  Reliable & Premium Service
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  Maintain high standards: verified vehicles, professional
                  drivers, and service consistent with your brand’s reputation.
                </p>
              </div>
            </div>
            <div className="border-Grey-100 col-start w-full gap-6 rounded-lg border p-4 md:p-6">
              <Image
                src="/svgs/business-4.svg"
                alt="icon"
                width={80}
                height={80}
              />
              <div className="col-start gap-4">
                <h3 className="text-Grey-900 text-lg font-semibold md:text-xl">
                  Dedicated Support & Technology
                </h3>
                <p className="text-Grey-500 text-sm font-normal md:text-base">
                  From account management to real-time ride tracking and
                  reporting tools — manage your transfers efficiently and
                  transparently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
