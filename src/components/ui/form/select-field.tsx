import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export type Option = { name: string; value: string; desc?: string };

type SelectFieldProps = {
  name: string;
  options: Option[];
  placeholder?: string;
  value?: string;
  handleValue?: (value: string) => void;
  className?: string;
  optionClassName?: string;
  disabled?: boolean;
  label: string;
  renderItem?: (item: Option) => React.ReactElement;
  showRenderItem?: boolean;
};

export default function SelectField({
  options,
  name,
  placeholder = "Select",
  value,
  handleValue,
  className,
  optionClassName,
  disabled,
  label,
  showRenderItem = false,
  renderItem,
}: SelectFieldProps) {
  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="flex w-full flex-col gap-y-1.5">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <div className="relative w-full">
        <Select
          name={name}
          defaultValue={value}
          onValueChange={handleValue}
          disabled={disabled}
        >
          <SelectTrigger className={className}>
            {showRenderItem && selectedOption && renderItem ? (
              <span>{selectedOption.name}</span>
            ) : (
              <SelectValue placeholder={placeholder} />
            )}
          </SelectTrigger>

          <SelectContent className={cn("", optionClassName)}>
            {options?.map((option, index) => (
              <SelectItem key={index} value={option.value}>
                {showRenderItem && renderItem
                  ? renderItem(option)
                  : option.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
