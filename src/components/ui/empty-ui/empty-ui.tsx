import { cn } from "@/lib/utils";
import Image from "next/image";

interface EmptyUIProps {
  content?: string;
  className?: string;
  descripton?: string;
  iconSource?: string;
}

const EmptyUI: React.FC<EmptyUIProps> = ({
  content = "No result found",
  iconSource = "/svgs/no-data.svg",
  descripton,
  className,
}) => {
  return (
    <div className="col-center w-full gap-y-5 py-20">
      <Image src={iconSource} alt={content} width={128} height={128} />
      <div className="col-center w-full">
        <p className={cn("text-center text-lg font-medium", className)}>
          {content}
        </p>
        {descripton && descripton.length > 0 && (
          <p className="font-regular text-center text-sm">{descripton}</p>
        )}
      </div>
    </div>
  );
};

export default EmptyUI;
