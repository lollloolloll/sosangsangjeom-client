import DownArrow from "@icons/16/arrow-right.svg";
import UpArrow from "@icons/16/arrow-down.svg";
import Close from "@icons/16/close.svg";
import { ReactNode } from "react";

interface IChipProps {
  children: ReactNode;
  isSelected?: boolean;
  close?: boolean;
  dropdown?: boolean;
  isDropdownOpen?: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  onCloseClick?: React.MouseEventHandler<HTMLSpanElement>;
}

export default function Chip({
  children,
  isSelected,
  close,
  dropdown,
  isDropdownOpen,
  onClick,
  onCloseClick,
}: IChipProps) {
  const colorStyles = isSelected
    ? "bg-Chateau-Green-50 border-Chateau-Green-300 text-Chateau-Green-400"
    : "bg-gray-100 border-gray-300 text-gray-800";

  const chipStyles = dropdown || close ? "pl-4 pr-2" : "px-3";

  const handleCloseClick: React.MouseEventHandler<HTMLSpanElement> = (e) => {
    e.stopPropagation(); // 이벤트 버블링 막기
    onCloseClick?.(e); // onCloseClick 호출
  };

  return (
    <button
      className={`inline-flex items-center justify-center h-8 py-[0.38rem] rounded-[1.875rem] gap-1 border text-callout whitespace-nowrap ${colorStyles} ${chipStyles}`}
      onClick={onClick}
    >
      {children}
      {dropdown && (isDropdownOpen ? <UpArrow /> : <DownArrow />)}
      {close && (
        <span className="p-1" onClick={handleCloseClick}>
          <Close />
        </span>
      )}
    </button>
  );
}
