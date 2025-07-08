import { useEffect, useRef } from "react";
import DropdownItem from "./DropdownItem";

interface IDropdownProps<T extends string> {
  dropdownList: T[];
  onDropdownItemClick: (dropdownItem: T) => void;
  selectedItem?: T;
  isOpen: boolean;
  onClose: () => void;
}

<<<<<<< HEAD
export default function Dropdown<T extends string>({
  dropdownList,
  onDropdownItemClick,
  selectedItem,
  isOpen,
  onClose,
=======
export default function Dropdown<T extends string>({ 
  dropdownList, 
  onDropdownItemClick, 
  selectedItem,
  isOpen, 
  onClose 
>>>>>>> develop
}: IDropdownProps<T>) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 드롭다운 외부 클릭 시 닫기
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
<<<<<<< HEAD
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
=======
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
>>>>>>> develop
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
<<<<<<< HEAD
    <>
      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute top-full p-1 min-w-36 rounded-lg border border-gray-300 bg-white shadow-lg shadow-black/10 z-10"
=======
    <div ref={dropdownRef} className="relative">
      {isOpen && (
        <div className="absolute p-1 min-w-36 rounded-lg border border-gray-300 bg-white shadow-lg shadow-black/10"
>>>>>>> develop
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
<<<<<<< HEAD
    </>
=======
    </div>
>>>>>>> develop
  );
}
