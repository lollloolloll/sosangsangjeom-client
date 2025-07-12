"use client";

import { useEffect, useRef } from "react";
import DropdownItem from "./DropdownItem";

interface IDropdownProps<T extends string> {
  dropdownList: T[];
  onDropdownItemClick: (dropdownItem: T) => void;
  selectedItem?: T;
  isOpen: boolean;
  onClose: () => void;
}

export default function Dropdown<T extends string>({
  dropdownList,
  onDropdownItemClick,
  selectedItem,
  isOpen,
  onClose,
}: IDropdownProps<T>) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 드롭다운 외부 클릭 시 닫기
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <>
      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute top-full p-1 min-w-36 rounded-lg border border-gray-300 bg-white shadow-lg shadow-black/10 z-30"
        >
          {dropdownList.map((dropdownItem) => (
            <DropdownItem
              key={dropdownItem}
              isSelected={dropdownItem === selectedItem}
              onClick={() => onDropdownItemClick(dropdownItem)}
            >
              {dropdownItem}
            </DropdownItem>
          ))}
        </div>
      )}
    </>
  );
}
