"use client";

import { useRef, useState } from "react";
import clsx from "clsx";
import Delete from "@icons/20/delete.svg";

interface InputFieldProps {
  label?: string; // Make label optional
  value: string | number;
  placeholder: string;
  onChange: (value: string) => void;

  isError?: boolean;
  errorMessage?: string;
  readOnly?: boolean;
  onClick?: () => void;
  className?: string; // Add className prop
  type?: string; // Make type optional
}

export default function InputField({
  label,
  value,
  placeholder = "",
  type = "text", // Default type to "text"
  onChange,
  isError,
  errorMessage,
  readOnly,
  onClick,
  className, // Destructure className
}: InputFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLDivElement>(null);

  const handleFocus = () => {
    setIsFocused(true);
    if (inputRef.current) {
      inputRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const borderStyles = clsx("border-b", {
    "border-Wild-Watermelon-500 focus-within-:border-Wild-Watermelon-600":
      isError,
    "border-gray-400 focus-within:border-b-[1.5px] focus-within:border-Chateau-Green-400":
      !isError,
  });

  return (
    <div className={clsx("w-full", className)} ref={inputRef}>
      {label && <label className="text-body text-gray-500">{label}</label>}
      <div className={`w-full flex gap-2 items-center ${borderStyles}`}>
        <input
          className="w-full bg-transparent py-2 pl-1 text-body focus:outline-none placeholder:text-gray-700"
          type={type}
          value={value !== null && value !== undefined ? String(value) : ""}
          placeholder={placeholder}
          onFocus={handleFocus}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => onChange?.(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
            }
          }}
          onClick={onClick}
          readOnly={readOnly}
        />
        {String(value).length > 0 && isFocused && (
          <Delete
            className="w-6 h-6 cursor-pointer"
            onClick={() => onChange?.("")}
          />
        )}
      </div>
      {isError && errorMessage && (
        <p className="mt-1 px-1 text-footnote text-Wild-Watermelon-500 ">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
