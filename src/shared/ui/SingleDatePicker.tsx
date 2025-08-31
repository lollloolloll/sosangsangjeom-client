"use client";

import { useEffect, useState } from "react";
import { DayPicker, getDefaultClassNames } from "react-day-picker";
import { startOfToday } from "date-fns";
import { ko } from "date-fns/locale";
import "react-day-picker/dist/style.css";
import Button from "./button/Button";

interface SingleDatePickerProps {
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
  onCancel: () => void;
}

export default function SingleDatePicker({
  value,
  onChange,
  onCancel,
}: SingleDatePickerProps) {
  const today = startOfToday();
  const defaultClassNames = getDefaultClassNames();

  const [pendingDate, setPendingDate] = useState<Date | undefined>(value);

  useEffect(() => {
    setPendingDate(value);
  }, [value]);

  const handleSelect = (date: Date | undefined) => {
    setPendingDate(date);
  };

  const handleCancel = () => {
    setPendingDate(value); // 되돌리기
    onCancel?.();
  };

  const handleApply = () => {
    onChange(pendingDate); // 확정 반영
    onCancel?.();
  };

  return (
    <div className="bg-gray-200 border rounded-xl p-4">
      <DayPicker
        mode="single"
        selected={pendingDate}
        onSelect={handleSelect}
        today={today}
        disabled={{ before: today }}
        locale={ko}
        classNames={{
          today:
            "relative after:absolute after:w-1 after:h-1 after:rounded-full after:bg-Wild-Watermelon-500 after:bottom-2 after:left-1/2 after:-translate-x-1/2",
          day_selected: "",
          root: `${defaultClassNames.root}`,
          chevron: "fill-gray-500",
        }}
        modifiersClassNames={{
          selected:
            "bg-Chateau-Green-400 text-white rounded-full focus:outline-none",
        }}
      />

      {/* 하단 버튼 영역 */}
      <div className="w-full flex justify-end mt-4 gap-2">
        <Button
          variant="secondary"
          size="md"
          isRounded
          onClick={handleCancel}
          className="!w-fit"
        >
          취소
        </Button>
        <Button
          variant="primary"
          size="md"
          isRounded
          onClick={handleApply}
          isDisabled={!pendingDate}
          className="!w-fit"
        >
          선택
        </Button>
      </div>
    </div>
  );
}
