"use client";
import { getFooterLinks, socialLinks } from "./routes";
import Image from "next/image";
import Link from "next/link";
import CountryChanger from "@/components/ui/options/country-changer";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  const footerOptionLinks = getFooterLinks(t);

  return (
    <footer className="text-Grey-900 bg-white px-4 py-12">
      <div className="container mx-0! md:mx-auto!">
        <div className="grid w-full grid-cols-2 gap-5 pb-14 md:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 flex w-full flex-col items-start justify-start gap-4 md:col-span-1">
            <h3 className="text-sm font-semibold md:text-lg">
              {/* {t("footer_company_title")} */}
              Download our mobile apps:
            </h3>
            <div className="col-start gap-4">
              <div className="col-start gap-2">
                
                <ul className="col-start gap-4 text-xs font-normal text-Grey-600 md:text-sm">
                  <li className="flex flex-col gap-1">
                    <span>
                      <span className="font-semibold">&quot;GetTranzport&quot;</span> - Ubiquitous Ride (for passengers)
                    </span>
                    <div className="flex flex-row gap-2 mt-1 md:gap-3 md:grid md:grid-cols-2 md:mt-2 lg:gap-4">
                      <Image
                        src="/svgs/apple-store.svg"
                        alt="Download on App Store"
                        className="w-24 h-auto sm:w-28 md:w-32 lg:w-36"
                        width={144}
                        height={48}
                      />
                      <Image
                        src="/svgs/google-play.svg"
                        alt="Get it on Google Play"
                        className="w-24 h-auto sm:w-28 md:w-32 lg:w-36"
                        width={144}
                        height={48}
                      />
                    </div>
                  </li>
                  <li className="flex flex-col gap-1 mt-4">
                    <span>
                      <span className="font-semibold">&quot;GetTranzport&quot;</span> - Ubiquitous Driver (for drivers)
                    </span>
                    <div className="flex flex-row gap-2 mt-1 md:gap-3 md:grid md:grid-cols-2 md:mt-2 lg:gap-4">
                      <Image
                        src="/svgs/apple-store.svg"
                        alt="Download on App Store"
                        className="w-24 h-auto sm:w-28 md:w-32 lg:w-36"
                        width={144}
                        height={48}
                      />
                      <Image
                        src="/svgs/google-play.svg"
                        alt="Get it on Google Play"
                        className="w-24 h-auto sm:w-28 md:w-32 lg:w-36"
                        width={144}
                        height={48}
                      />
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {footerOptionLinks.map((item, idx) => (
            <div
              key={idx}
              className="flex w-full flex-col items-start justify-start gap-4"
            >
              <h3 className="text-sm font-semibold md:text-lg">{item.title}</h3>
              <ul className="col-start gap-y-3">
                {item.links.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="hover:text-Secondary-900 cursor-pointer text-xs font-normal transition-all hover:underline md:text-sm"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-Grey-100 flex w-full flex-col items-center justify-center gap-3 border-t py-4 md:flex-row md:justify-between">
          <div className="flex flex-wrap items-start justify-start gap-2 md:flex-nowrap md:items-center md:justify-center md:gap-5">
            <div className="w-full md:w-fit">
              <CountryChanger />
            </div>
            <nav className="col-start mt-4 gap-2 md:mt-0">
              <h6 className="text-xs font-medium md:hidden">
                Connect with us on our social platforms
              </h6>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((social, idx) => (
                  <Link
                    href={social.href}
                    key={idx}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-center border-Grey-100 hover:bg-Grey-25 size-9 rounded-lg border bg-white shadow-[0px_1px_2px_0px_#0D0D120A] transition-all duration-200 sm:size-10"
                  >
                    <Image
                      src={social.icon}
                      alt="social icon"
                      width={18}
                      height={18}
                    />
                  </Link>
                ))}
              </div>
            </nav>
          </div>
          <p className="text-Grey-600 flex flex-wrap items-start gap-1 text-xs font-medium md:items-center">
            © GetTranzport 2025. Owned & controlled by :{" "}
            <span className="flex items-center gap-1">
              {" "}
              <Image
                src="/images/carpooling.jpg"
                alt="company icon"
                width={40}
                height={40}
                className="object-contain"
              />{" "}
              <span>2-Nice Rideshare & Carpooling Transport Services Inc.</span>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
