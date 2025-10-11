import { getColor, getInitials } from "@/helpers/string";
import { cn } from "@/lib/utils";

interface GetUserNameProps {
  className?: string;
  fullName: string;
}
const GetUserName: React.FC<GetUserNameProps> = ({
  className = "w-8 h-8",
  fullName = "",
}) => {
  return (
    <div
      className={cn(
        "text-Secondary-900 flex items-center justify-center rounded-full font-bold",
        className,
        getColor(fullName),
      )}
    >
      {getInitials(fullName)}
    </div>
  );
};

export default GetUserName;
