import Image from "next/image";
import Car from "/public/svgs/awaiting-car.svg";
import Clock from "/public/svgs/clock.svg";

export default function AwaitingLoader() {
  return (
    <div className="flex-center min-h-[300px] w-full">
      <div className="flex-between relative w-full max-w-[550px]">
        <div className="col-center text-Grey-600 max-w-[136px] gap-2 text-center text-xs sm:text-sm font-medium">
          <Image src={Clock} alt="clock" />
          <span>A short wait to receive best offers</span>
        </div>
        <div className="bg-Grey-300 absolute top-[28%] left-[54%] sm:left-[51.5%] h-0.5 w-[38%] sm:w-[68%] -translate-x-2/4 -translate-y-2/4" />
        <div className="col-center text-Grey-600 max-w-[136px] gap-2 text-center text-xs sm:text-sm font-medium">
          <Image src={Car} alt="car" />
          <span>Select and pay</span>
        </div>
      </div>
    </div>
  );
}
