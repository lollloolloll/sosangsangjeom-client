import { useState } from "react";
import clsx from "clsx";
import Delete from "@icons/20/delete.svg";

interface InputFieldProps {
  label: string;
  value: string | number;
  placeholder: string;
  type: string;
  onChange: (value: string) => void;

  isError?: boolean;
  errorMessage?: string;
  readOnly?: boolean;
  onClick?: () => void;
}

export default function InputField({
  label,
  value,
  placeholder = "",
  type = "text",
  onChange,
  isError,
  errorMessage,
  readOnly,
  onClick,
}: InputFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  const borderStyles = clsx("border-b", {
    "border-Wild-Watermelon-500 focus-within-:border-Wild-Watermelon-600":
      isError,
    "border-gray-400 focus-within:border-b-[1.5px] focus-within:border-Chateau-Green-400":
      !isError,
  });

  return (
    <div>
      <label className="text-body text-gray-500">{label}</label>
      <div
        className={`w-full flex justify-between items-center ${borderStyles}`}
      >
        <input
          className="bg-transparent py-2 pl-1 text-body focus:outline-none placeholder:text-gray-700"
          type={type}
          value={value !== null && value !== undefined ? String(value) : ""}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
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
