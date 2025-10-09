"use client";

import CalendarIcon from "@icons/dateInputField_calendar.svg";
import { useMemo } from "react";
import { format } from "date-fns";

interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

interface IDateInputFieldProps {
  type: "start" | "end";
  label: string;
  placeholder: string;
  value: DateRange;
  onOpen: () => void;
  onClick?: () => void;
  isError?: boolean;
  errorMessage?: string;
}

export default function DateInputField({
  type,
  label,
  placeholder,
  value,
  onOpen,
  onClick,
  isError = false,
  errorMessage,
}: IDateInputFieldProps) {
  const displayValue = useMemo(() => {
    const date = type === "start" ? value.from : value.to;
    return date ? format(date, "yyyy-MM-dd") : "";
  }, [value, type]);

  const borderColor = isError
    ? "!border-Wild-Watermelon-500"
    : "border-gray-400";

  return (
    <div>
      <label className="text-body text-gray-500">{label}</label>
      <div
        className={`w-full flex items-center p-4 gap-2 mt-2 rounded-[0.375rem] border ${borderColor}`}
      >
        <input
          type="text"
          value={displayValue}
          readOnly
          onClick={() => {
            if (onClick) {
              onClick();
            }
            onOpen();
          }}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none font-pretendard text-body cursor-pointer text-gray-800 placeholder:text-gray-700"
        />
        <CalendarIcon
          onClick={() => {
            if (onClick) {
              onClick();
            }
            onOpen();
          }}
          className="cursor-pointer"
        />
      </div>
      {isError && errorMessage && (
        <p className="mt-1 px-1 text-footnote text-Wild-Watermelon-500">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
