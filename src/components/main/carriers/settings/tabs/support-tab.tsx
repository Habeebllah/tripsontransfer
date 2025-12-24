import { socialLinks } from "@/components/main/footer/routes";
import Image from "next/image";
import Link from "next/link";

export default function SupportTab() {
  return (
    <div className="col-center gap-5 md:px-8">
      <h2 className="text-xl font-semibold text-black">Support</h2>
      <div className="col-start w-full gap-6">
        <ul className="col-start gap-2">
          <li className="text-sm font-normal md:text-base">
            <Link href="tel:+14313342841">
              +1 812-365-1362 (Call & SMS only)
            </Link>
          </li>
          <li className="text-sm font-normal md:text-base">
            <Link href="https://wa.me/14378710939">
              +1 431-334-2841 (WhatsApp chat only)
            </Link>
          </li>
          <li className="text-sm font-normal md:text-base">
            info@GetTranzport.com
          </li>
          <li className="text-sm font-normal md:text-base">
            support@GetTranzport.com
          </li>
        </ul>
        <nav className="col-start mt-4 gap-2 md:mt-0">
          <h6 className="text-xs font-medium">Connect with us on our social</h6>
          <div className="flex flex-wrap gap-2">
            {socialLinks.map((social, idx) => (
              <Link
                href={social.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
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
        </nav>
      </div>
    </div>
  );
}
