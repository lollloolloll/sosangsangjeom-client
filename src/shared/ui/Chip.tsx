import DownArrow from "@icons/16/arrow-right.svg";
import { ReactNode } from "react";

interface IChipProps {
  children: ReactNode;
  isSelected: boolean;
  dropdown: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export default function Chip({
  children,
  isSelected,
  dropdown,
  onClick,
}: IChipProps) {
  const colorStyles = isSelected
    ? "bg-green-10 border-green-25 text-green-100"
    : "bg-gray-200 border-gray-300 text-gray-800";

  const dropdownStyles = dropdown ? "pl-4 pr-2" : "px-3";

  return (
    <button
      className={`inline-flex items-center justify-center h-8 py-[0.38rem] rounded-[1.875rem] gap-1 border text-callout whitespace-nowrap ${colorStyles} ${dropdownStyles}`}
      onClick={onClick}
    >
      {children}
      {dropdown && <DownArrow />}
    </button>
  );
}
