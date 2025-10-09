"use client";

import ArrowIcon from "@icons/16/arrow-right.svg";
import { useRef, useState } from "react";

interface ISelectBoxProps {
  options: string[];
  selectedOptions: string[];
  placeholder: string;
  onChange: (selected: string[]) => void;
}

export default function SelectBox({
  options,
  selectedOptions,
  placeholder,
  onChange,
}: ISelectBoxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectBoxRef = useRef<HTMLDivElement>(null);

  const handleToggleOption = (option: string) => {
    if (selectedOptions.includes(option)) {
      onChange(selectedOptions.filter((item) => item !== option));
    } else {
      onChange([...selectedOptions, option]);
    }
  };

  const handleOpen = () => {
    setIsOpen((prev) => !prev);
    if (selectBoxRef.current) {
      selectBoxRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const displayText =
    selectedOptions.length > 0 ? selectedOptions.join(", ") : placeholder;

  return (
    <div className="w-full" ref={selectBoxRef}>
      <button
        type="button"
        onClick={handleOpen}
        className="w-full flex items-center justify-between p-4 gap-2 border border-gray-400 rounded-[0.375rem] bg-white text-gray-800"
      >
        <span
          className={`${
            selectedOptions.length ? "text-Chateau-Green-400" : "text-gray-700"
          } truncate`}
        >
          {displayText}
        </span>
        <ArrowIcon />
      </button>

      {isOpen && (
        <div className="w-full mt-2 border border-gray-300 rounded-lg bg-gray-100 flex flex-col">
          {options.map((option) => (
            <label
              key={option}
              className="flex items-center px-3 py-2 gap-3 min-h-12 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedOptions.includes(option)}
                onChange={() => handleToggleOption(option)}
                className="w-4 h-4"
              />
              <span className="text-gray-800">{option}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
