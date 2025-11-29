import BaseButton from "@/components/ui/buttons/base-button";
import Image from "next/image";
import Link from "next/link";

export default function VehicleTab() {
  return (
    <div className="col-center gap-5">
      <h2 className="text-xl font-semibold text-black">Vehicles</h2>
      {[0, 1].map((_, idx) => (
        <Link
          key={idx}
          href={"/carrier/settings/vehicle/edit"}
          className="border-Grey-100 relative flex w-full flex-wrap gap-6 rounded-lg border p-4"
        >
          <div className="flex-center bg-Grey-50 size-[100px] rounded-lg">
            <span className="text-xs font-semibold">No image</span>
          </div>
          <div className="col-start flex-1 gap-2">
            <div className="flex-between w-full">
              <h3 className="text-lg font-semibold">Toyota Avalon {idx + 1}</h3>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15.833 5.83301V14.999C15.833 16.8399 14.3408 18.3328 12.5 18.333H7.5C5.65905 18.333 4.16602 16.84 4.16602 14.999V5.83301H15.833ZM8.33301 8.54102C7.98783 8.54102 7.70801 8.82084 7.70801 9.16602V14.999C7.70801 15.3442 7.98783 15.624 8.33301 15.624C8.67819 15.624 8.95801 15.3442 8.95801 14.999V9.16602C8.95801 8.82084 8.67819 8.54102 8.33301 8.54102ZM11.666 8.54102C11.321 8.54119 11.041 8.82095 11.041 9.16602V14.999C11.041 15.3441 11.321 15.6238 11.666 15.624C12.0112 15.624 12.291 15.3442 12.291 14.999V9.16602C12.291 8.82084 12.0112 8.54102 11.666 8.54102ZM10.7744 1.66602C11.3317 1.66603 11.852 1.94455 12.1611 2.4082L12.916 3.54102H16.041C16.3862 3.54102 16.666 3.82084 16.666 4.16602C16.666 4.51119 16.3862 4.79102 16.041 4.79102H3.95801C3.61283 4.79102 3.33301 4.51119 3.33301 4.16602C3.33301 3.82084 3.61283 3.54102 3.95801 3.54102H7.08301L7.83789 2.4082C8.14693 1.94464 8.66749 1.66614 9.22461 1.66602H10.7744Z"
                  fill="#DF1C41"
                />
              </svg>
            </div>
            <div className="flex-start gap-2">
              <span className="text-lg font-semibold">2020</span>
              <div className="bg-Primary-300 size-2 rounded-full" />
              <span className="border-Grey-100 bg-Grey-10 rounded-full border px-2 py-1.5 text-xs font-semibold">
                IKE4340
              </span>
            </div>
            <div className="flex-start gap-3">
              <h6 className="text-lg font-semibold">Comfort</h6>
              <div className="flex-start gap-1.5">
                <Image
                  src={"/svgs/user.svg"}
                  alt="user icon"
                  className="size-4"
                  width={16}
                  height={16}
                />
                <span className="font-interSemibold text-grey-900 text-base">
                  X 6
                </span>
                <Image
                  src={"/svgs/briefcase.svg"}
                  alt="briefcase icon"
                  className="size-4"
                  width={16}
                  height={16}
                />
                <span className="font-interSemibold text-grey-900 text-base">
                  X 6
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
      <BaseButton
        href="/carrier/settings/vehicle/add"
        className="bg-Grey-900! hover:bg-Grey-90! w-full"
      >
        Add Vehicle
      </BaseButton>
    </div>
  );
}
