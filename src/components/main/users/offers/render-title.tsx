import { Loader } from "lucide-react";

type RenderTitleProps = {
  isAwaiting: boolean;
  offers_count: number;
};

export default function RenderTitle({
  isAwaiting,
  offers_count,
}: RenderTitleProps) {
  return (
    <div className="flex-start text-Grey-700 text-xs font-medium md:text-sm">
      {isAwaiting ? (
        <div className="flex-start gap-2">
          <Loader className="text-Aqua-300 size-5 animate-spin" />
          <h3>Connecting to Carriers/Drivers</h3>
        </div>
      ) : (
        <h2 className="flex flex-wrap items-start gap-2 md:flex-nowrap">
          <span className="max-w-[125px] md:max-w-full">
            Number of fare offers from Carriers/Drivers
          </span>{" "}
          <span className="bg-Secondary-700 flex-center rounded px-2 text-white">
            {offers_count}
          </span>{" "}
        </h2>
      )}
    </div>
  );
}
