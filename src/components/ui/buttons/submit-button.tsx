import BaseButton from "./base-button";

interface SubmitButtonProps {
  children: React.ReactNode;
  isSubmitting?: boolean;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}

export default function SubmitButton({
  children,
  isSubmitting,
  disabled,
  className,
  onClick,
}: SubmitButtonProps) {
  return (
    <BaseButton
      disabled={disabled}
      isSubmitting={isSubmitting}
      className={className}
      onClick={onClick}
    >
      {children}
    </BaseButton>
  );
}
