import { footerLinks, socialLinks } from "./routes";
import Image from "next/image";
import Qrcode from "/public/svgs/qrcode.svg";
import AppleStore from "/public/svgs/apple-store.svg";
import PlayStore from "/public/svgs/google-play.svg";
import Link from "next/link";
import CountryChanger from "@/components/ui/options/country-changer";

export default function Footer() {
  return (
    <footer className="text-Grey-900 bg-white px-4 py-12">
      <div className="container !mx-0 md:!mx-auto">
        <div className="grid w-full grid-cols-2 gap-5 pb-14 md:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 flex w-full flex-col items-start justify-start gap-4 md:col-span-1">
            <h3 className="text-sm font-semibold md:text-lg">Get The App</h3>
            <Image src={Qrcode} alt="qr code" />
            <div className="col-start gap-3">
              <Image src={AppleStore} alt="applestore" />
              <Image src={PlayStore} alt="playstore" />
            </div>
          </div>
          {footerLinks.map((item) => (
            <div
              key={item.title}
              className="flex w-full flex-col items-start justify-start gap-4"
            >
              <h3 className="text-sm font-semibold md:text-lg">{item.title}</h3>
              <ul className="col-start gap-y-3">
                {item.links.map((link) => (
                  <li key={link.text}>
                    <Link
                      href={link.href}
                      className="hover:text-Secondary-900 cursor-pointer text-xs font-normal transition-all hover:underline md:text-base"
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
            {socialLinks.map((social, idx) => (
              <Link
                href={social.href}
                key={idx}
                className="flex-center border-Grey-100 hover:bg-Grey-25 size-10 rounded-lg border bg-white shadow-[0px_1px_2px_0px_#0D0D120A] transition-all duration-200"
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
          <p className="text-Grey-600 text-xs font-medium md:text-sm">
            © Tripsontransfer 2025. - owned by 2-Nice Rideshare & Carpooling
            Transport Services Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
