import Facebook from "@/components/icons/facebook";
import Instagram from "@/components/icons/instagram";
import Linkedin from "@/components/icons/linkedin";
import SupportMap from "@/components/icons/support-map";
import Twitter from "@/components/icons/twitter";
import Link from "next/link";

export default function SupportTab() {
  return (
    <div className="col-center gap-5 md:px-8 ">
      <h2 className="text-xl font-semibold text-black">Support</h2>
      <div className="col-start w-full gap-6">
        <SupportMap />
        <ul className='col-start gap-2'>
          <li className='text-sm md:text-base font-normal'>+1 431-334-2841</li>
          <li className='text-sm md:text-base font-normal'>+1 437-871-0939</li>
          <li className='text-sm md:text-base font-normal'>info@GetTranzport.com</li>
          <li className='text-sm md:text-base font-normal'>support@GetTranzport.com</li>
        </ul>
        <nav className="w-full flex flex-wrap gap-4 items-center justify-start text-Aqua-300">
          <Link href={"#"}>
            <Facebook />
          </Link>
          <Link href={"#"}>
            <Twitter />
          </Link>
          <Link href={"#"}>
            <Instagram />
          </Link>
          <Link href={"#"}>
            <Linkedin />
          </Link>
        </nav>
      </div>
    </div>
  );
}
