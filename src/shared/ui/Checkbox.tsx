import Check from "@icons/checkbox_check.svg"
import clsx from "clsx";

interface ICheckboxProps {
  isChecked: boolean;
  isDisabled?: boolean;
  onChange?: (checked: boolean) => void;
}

export default function Checkbox({ isChecked, isDisabled, onChange }: ICheckboxProps) {
  const iconStyles = clsx({
    "text-gray-500": isDisabled,
    "text-gray-100": !isDisabled,
  });
  
  const colorStyles = clsx({
    "p-[0.125rem] bg-gray-300 border-gray-400": isDisabled && isChecked,
    "p-[0.125rem] bg-Chateau-Green-400 border-Chateau-Green-400": !isDisabled && isChecked,
    "bg-gray-300 border-gray-400": isDisabled && !isChecked,
    "bg-gray-100 border-gray-400": !isDisabled && !isChecked,
  });

  const handleClick = () => {
    if (isDisabled) return;
    onChange?.(!isChecked);
  };

  return (
    <button
      className={`w-[1.125rem] h-[1.125rem] flex items-center justify-center rounded-[0.25rem] border
        ${colorStyles}`}
      onClick={handleClick}
      disabled={isDisabled}
      role="checkbox"
      aria-checked={isChecked}
    >
      {isChecked && <Check className={iconStyles}/>}
    </button>
  );
}
