import { cn } from "@/lib/utils";
import Link from "next/link";

export default function FilterActions({
  activeStatus,
}: {
  activeStatus: "all" | "active" | "history";
}) {
  
  return (
    <div className="flex-between my-6 w-full">
      <div className="flex space-x-2">
        {["all", "active", "history"].map((action, idx) => (
          <Link
            href={`/user/my-orders?status=${action}`}
            key={idx}
            className={cn(
              "rounded-xl px-5 py-2 font-normal capitalize md:px-12",
              activeStatus === action
                ? "bg-Secondary-800 text-white"
                : "border-Grey-50 text-Grey-600 border bg-white",
            )}
          >
            {action}
          </Link>
        ))}
      </div>
    </div>
  );
}
