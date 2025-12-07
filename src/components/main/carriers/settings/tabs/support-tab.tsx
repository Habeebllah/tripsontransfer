import Facebook from "@/components/icons/facebook";
import Instagram from "@/components/icons/instagram";
import Linkedin from "@/components/icons/linkedin";
import SupportMap from "@/components/icons/support-map";
import Twitter from "@/components/icons/twitter";
import Link from "next/link";

export default function SupportTab() {
  return (
    <div className="col-center gap-5 md:px-8">
      <h2 className="text-xl font-semibold text-black">Support</h2>
      <div className="col-start w-full gap-6">
        <SupportMap />
        <ul className="col-start gap-2">
          <li className="text-sm font-normal md:text-base">+1 431-334-2841</li>
          <li className="text-sm font-normal md:text-base">+1 437-871-0939</li>
          <li className="text-sm font-normal md:text-base">
            info@GetTranzport.com
          </li>
          <li className="text-sm font-normal md:text-base">
            support@GetTranzport.com
          </li>
        </ul>
        <nav className="text-Aqua-300 flex w-full flex-wrap items-center justify-start gap-4">
          <Link
            href={"http://web.facebook.com/profile.php?id=61583328250111"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Facebook />
          </Link>
          <Link href={"http://x.com/gettranzport"} target="_blank" rel="noopener noreferrer">
            <Twitter />
          </Link>
          <Link href={"https://www.instagram.com/gettranzport?igsh=b3Zsbm90OTNnM2F4"} target="_blank" rel="noopener noreferrer">
            <Instagram />
          </Link>
          <Link href={"https://www.linkedin.com/company/2-nice-rideshare-carpooling-transport-services-inc/"} target="_blank" rel="noopener noreferrer">
            <Linkedin />
          </Link>
        </nav>
      </div>
    </div>
  );
}
