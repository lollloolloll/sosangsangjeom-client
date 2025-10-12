"use client";
import { useRef } from "react";

interface ITextAreaFieldProps {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  maxLength?: number;
  isError?: boolean;
  errorMessage?: string;
}

export default function TextAreaField({
  label,
  value,
  placeholder,
  onChange,
  maxLength = 1000,
  isError = false,
  errorMessage,
}: ITextAreaFieldProps) {
  const textAreaRef = useRef<HTMLDivElement>(null);

  const handleFocus = () => {
    if (textAreaRef.current) {
      textAreaRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const borderColor = isError
    ? "border-Wild-Watermelon-500 focus-within-:border-Wild-Watermelon-600"
    : "border-gray-400 focus-within:focus-within:border-Chateau-Green-400";

  return (
    <div ref={textAreaRef}>
      <label className="text-body text-gray-500">{label}</label>
      <div className="w-full mt-2">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={handleFocus}
          placeholder={placeholder}
          maxLength={maxLength}
          className={`w-full h-36 p-4 resize-none rounded-[0.375rem] border ${borderColor} bg-white outline-none font-pretendard text-body placeholder:text-gray-700`}
        />
        <div className="flex justify-between items-center text-footnote">
          {isError && errorMessage ? (
            <p className="text-Wild-Watermelon-500">{errorMessage}</p>
          ) : (
            <div />
          )}
          <span className="text-gray-500">
            {value.length}/{maxLength}
          </span>
        </div>
      </div>
    </div>
  );
}
