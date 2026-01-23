import Image from "next/image";

export default function AwaitingLoader() {
  return (
    <div className="flex-center min-h-[300px] w-full">
      <div className="flex-between relative w-full max-w-[550px]">
        <div className="col-center text-Grey-600 max-w-[136px] gap-2 text-center text-xs font-medium sm:text-sm">
          <Image src="/svgs/clock.svg" alt="clock" width={48} height={48} />
          <span>A short wait to receive best offers</span>
        </div>
        <div className="bg-Grey-300 absolute top-[28%] left-[54%] h-0.5 w-[38%] -translate-x-2/4 -translate-y-2/4 sm:left-[51.5%] sm:w-[68%]" />
        <div className="col-center text-Grey-600 max-w-[136px] gap-2 text-center text-xs font-medium sm:text-sm">
          <Image src="/svgs/awaiting-car.svg" alt="car" width={48} height={48} />
          <span>Select and pay</span>
        </div>
      </div>
    </div>
  );
}
