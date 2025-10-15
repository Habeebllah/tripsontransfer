import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Option = { name: string; value: string };

type SelectFieldProps = {
  name: string;
  options: Option[];
  placeholder?: string;
  value?: string;
  handleValue?: (value: string) => void;
  className?: string;
  disabled?: boolean;
  label: string;
};

export default function SelectField({
  options,
  name,
  placeholder = "Select",
  value,
  handleValue,
  className,
  disabled,
  label,
}: SelectFieldProps) {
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
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>

          <SelectContent>
            {options?.map((option, index) => (
              <SelectItem key={index} value={option.value}>
                {option.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
