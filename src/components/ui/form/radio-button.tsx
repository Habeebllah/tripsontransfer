import { cn } from "@/lib/utils";

interface RadioButtonProps {
  selected: boolean;
  className?: string;
  selectedClassName?: string;
}

const RadioButton: React.FC<RadioButtonProps> = ({
  selected,
  className,
  selectedClassName = "bg-Primary-300",
}) => {
  return (
    <div
      className={cn(
        "flex-center border-Grey-100 size-7 rounded-full border",
        selected ? selectedClassName : "bg-white",
        className,
      )}
    >
      {selected && <div className="size-2 rounded-full bg-white" />}
    </div>
  );
};

export default RadioButton;
