import Check from "@icons/checkbox_check.svg";
import clsx from "clsx";

interface ICheckboxProps {
  isChecked: boolean;
  isDisabled?: boolean;
  onChange?: (checked: boolean) => void;
}

export default function Checkbox({
  isChecked,
  isDisabled,
  onChange,
}: ICheckboxProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isDisabled) return;
    onChange?.(e.target.checked);
  };

  const iconStyles = clsx({
    "text-gray-500": isDisabled,
    "text-gray-100": !isDisabled,
  });

  const colorStyles = clsx(
    "min-w-[1.125rem] min-h-[1.125rem] flex items-center justify-center rounded-[0.25rem] border",
    {
      "p-[0.125rem] bg-gray-200 border-gray-300": isDisabled && isChecked,
      "p-[0.125rem] bg-Chateau-Green-400 border-Chateau-Green-400":
        !isDisabled && isChecked,
      "bg-gray-200 border-gray-300": isDisabled && !isChecked,
      "bg-gray-100 border-gray-500": !isDisabled && !isChecked,

      "cursor-not-allowed": isDisabled,
      "cursor-pointer": !isDisabled,
    }
  );

  return (
    <label className="inline-flex items-center">
      <input
        type="checkbox"
        checked={isChecked}
        disabled={isDisabled}
        onChange={handleChange}
        className="sr-only"
        role="checkbox"
        aria-checked={isChecked}
      />
      <div className={colorStyles}>
        {isChecked && <Check className={iconStyles} />}
      </div>
    </label>
  );
}
