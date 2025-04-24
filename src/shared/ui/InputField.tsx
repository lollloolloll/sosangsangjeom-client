import { useState } from "react";
import clsx from "clsx";
import Delete from "@icons/20/delete.svg";

interface InputFieldProps {
  label: string;
  value: string | number;
  placeholder: string;
  type: string;
  onChange: (value: string) => void;

  floatingLabel?: boolean;
  inputRef?: React.Ref<HTMLInputElement>;
  isError?: boolean;
  errorMessage?: string;
  readOnly?: boolean;
  onBlur?: () => void;
  onClick?: () => void;
}

export default function InputField({
  label,
  value,
  placeholder = "",
  type = "text",
  onChange,
  floatingLabel = false,
  inputRef,
  isError,
  errorMessage,
  readOnly,
  onBlur,
  onClick,
}: InputFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  const showFloatingLabel =
    (typeof value === "string" && value.trim().length > 0) ||
    (typeof value === "number" && !Number.isNaN(value));

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  const labelStyles = clsx(
    "absolute left-1 transition-all duration-200 text-body",
    {
      "text-[#BD2C0F]": isError,
      "text-gray-500": !isError,
    },
    floatingLabel
      ? {
          "top-[-0.75rem] opacity-100": showFloatingLabel,
          "top-3 opacity-0": !showFloatingLabel,
        }
      : "top-0 opacity-100"
  );

  const inputStyles = clsx(
    "w-full min-h-12 px-1 pt-4 bg-transparent text-title border-b focus:outline-none",
    {
      "border-[#BD2C0F] focus:border-red-500": isError,
      "border-gray-400 focus:border-b-[1.5px] focus:border-green-500": !isError,
    }
  );

  return (
    <div className="relative w-full">
      <label className={labelStyles}>{label}</label>

      <div className="relative">
        <input
          ref={inputRef}
          type={type}
          value={value !== null && value !== undefined ? String(value) : ""}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
          onBlur={handleBlur}
          onChange={(e) => onChange?.(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
            }
          }}
          onClick={onClick}
          readOnly={readOnly}
          className={inputStyles}
        />
        {String(value).length > 0 && isFocused && (
          <Delete
            className="w-6 h-6 absolute right-1 top-1/2 cursor-pointer"
            onClick={() => onChange?.("")}
          />
        )}
      </div>
      {isError && errorMessage && (
        <p className="mt-1 px-1 text-footnote text-[#BD2C0F] ">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
