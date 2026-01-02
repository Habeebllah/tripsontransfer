import ContactUsForm from "@/components/main/contact-us/contact-us-form";
import BaseButton from "@/components/ui/buttons/base-button";
import TawkToWidget from "@/components/ui/widgets/tawk-to-widget";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Have any question? drop a message",
};

export default function page() {
  return (
    <main>
      <section className="w-full py-16">
        <div className="container">
          <div className="grid w-full gap-6 lg:grid-cols-2 lg:gap-10">
            <div className="flex w-full flex-col items-center justify-center gap-3 md:items-start md:justify-start">
              <h6 className="text-Aqua-300 text-sm font-bold uppercase">
                customer support
              </h6>
              <h2 className="text-center text-4xl font-bold lg:max-w-[508px] lg:text-start lg:text-5xl">
                Have any question? drop a message
              </h2>
              <div className="mt-5 grid w-full gap-5 md:grid-cols-2">
                <div className="col-start w-full gap-2 rounded-xl border border-[#E7E8EA] p-4">
                  <div className="flex-center size-12 rounded-full border border-white bg-white shadow-[0px_2px_2px_0px_#0E0E0F1A]">
                    <svg
                      width="20"
                      height="21"
                      viewBox="0 0 20 21"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1.66797 10.889C1.66797 6.28662 5.39893 2.55566 10.0013 2.55566C14.6036 2.55566 18.3346 6.28662 18.3346 10.889C18.3346 15.4913 14.6036 19.2223 10.0013 19.2223H1.66797L4.10874 16.7816C2.60071 15.2735 1.66797 13.1902 1.66797 10.889ZM5.69166 17.5557H10.0013C13.6832 17.5557 16.668 14.5709 16.668 10.889C16.668 7.2071 13.6832 4.22233 10.0013 4.22233C6.3194 4.22233 3.33464 7.2071 3.33464 10.889C3.33464 12.6827 4.044 14.3597 5.28726 15.6031L6.46577 16.7816L5.69166 17.5557ZM6.66797 11.7223H13.3346C13.3346 13.5632 11.8422 15.0557 10.0013 15.0557C8.16035 15.0557 6.66797 13.5632 6.66797 11.7223Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <div className="col-start mt-5 gap-1">
                    <h5 className="text-Grey-900 text-base font-bold">
                      24/7 Live Chat{" "}
                      <span className="bg-Primary-300/10 text-Primary-900 rounded-full px-2 py-1 text-sm">
                        ONLINE
                      </span>
                    </h5>
                    <p className="text-Grey-700 text-sm font-normal">
                      Contact with customer services.
                    </p>
                  </div>
                  <TawkToWidget />
                </div>
                <div className="col-start w-full gap-2 rounded-xl border border-[#E7E8EA] p-4">
                  <div className="flex-center size-12 rounded-full border border-white bg-white shadow-[0px_2px_2px_0px_#0E0E0F1A]">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9 1V3H15V1H17V3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H7V1H9ZM20 11H4V19H20V11ZM11 13V17H6V13H11ZM7 5H4V9H20V5H17V7H15V5H9V7H7V5Z"
                        fill="#0D0D12"
                      />
                    </svg>
                  </div>
                  <div className="col-start mt-5 gap-1">
                    <h5 className="text-Grey-900 text-base font-bold">
                      Schedule a Call
                    </h5>
                    <p className="text-Grey-700 text-sm font-normal">
                      Available always (office hours only).
                    </p>
                  </div>
                  <BaseButton
                    href="https://calendly.com/gettranzport/30min"
                    className="bg-Secondary-900! text-white! mt-1 w-full font-semibold!"
                  >
                    Schedule
                  </BaseButton>
                </div>
              </div>
            </div>
            <div className="border-Grey-50 w-full rounded-xl border px-4 py-6 md:px-6 md:py-10 lg:px-10">
              <h3 className="text-xl font-bold pb-2">Message Us Through Contact Form</h3>
              <p className="text-sm font-normal pb-4">
                We are here to help you with any questions you may have. Please fill out the form below and we will get back to you as soon as possible.
              </p>
              <ContactUsForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
