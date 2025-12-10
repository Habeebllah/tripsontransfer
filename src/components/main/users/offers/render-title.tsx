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
    <div className="flex-start text-Grey-700 truncate text-xs font-medium md:text-sm">
      {isAwaiting ? (
        <div className="flex-start gap-2">
          <Loader className="text-Aqua-300 size-5 animate-spin" />
          <h3>Connecting to carriers</h3>
        </div>
      ) : (
        <h2 className="flex-start gap-2">
          Offerings{" "}
          <span className="bg-Secondary-700 flex-center rounded px-2 text-white">
            {offers_count}
          </span>{" "}
        </h2>
      )}
    </div>
  );
}
