"use client";

import { useEffect, useState } from "react";
import { DayPicker, getDefaultClassNames } from "react-day-picker";
import { startOfToday } from "date-fns";
import { ko } from "date-fns/locale";
import "react-day-picker/dist/style.css";
import Button from "./button/Button";

interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  onCancel: () => void;
}

export default function DateRangePicker({
  value,
  onChange,
  onCancel,
}: DateRangePickerProps) {
  const today = startOfToday();
  const defaultClassNames = getDefaultClassNames();

  const [pendingRange, setPendingRange] = useState<DateRange>(value);

  useEffect(() => {
    setPendingRange(value);
  }, [value]);

  const handleSelect = (range: DateRange | undefined) => {
    if (!range) return;

    const prevFrom = value.from;
    const prevTo = value.to;

    const isRestarting =
      prevFrom &&
      prevTo &&
      range.from &&
      range.from.getTime() !== prevFrom.getTime();

    if (isRestarting) {
      setPendingRange({ from: range.from, to: undefined });
    } else {
      setPendingRange(range);
    }
  };

  const handleCancel = () => {
    setPendingRange(value); // 되돌리기
    onCancel?.();
  };

  const handleApply = () => {
    onChange(pendingRange); // 확정 반영
    onCancel?.();
  };

  return (
    <div className="bg-gray-200 border rounded-xl p-4">
      <DayPicker
        mode="range"
        selected={pendingRange}
        onSelect={(range) => handleSelect(range as DateRange)}
        today={today}
        min={1}
        max={90}
        disabled={{ before: today }}
        locale={ko}
        classNames={{
          today:
            "relative after:absolute after:w-1 after:h-1 after:rounded-full after:bg-Wild-Watermelon-500 after:bottom-2 after:left-1/2 after:-translate-x-1/2",
          range_start: "bg-Chateau-Green-400 text-white rounded-l-full",
          range_end: "bg-Chateau-Green-400 text-white rounded-r-full",
          range_middle: "bg-gray-100 text-gray-800",
          day_selected:
            "bg-Chateau-Green-400 text-white rounded-full focus:outline-none focus-visible:outline-none",
          root: `${defaultClassNames.root}`,
          chevron: "fill-gray-500",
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
          isDisabled={!pendingRange.from || !pendingRange.to}
          className="!w-fit"
        >
          선택
        </Button>
      </div>
    </div>
  );
}
