"use client";

import { DayPicker } from "react-day-picker";
import { startOfToday } from "date-fns";
import { ko } from "date-fns/locale";
import "react-day-picker/dist/style.css";

interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
}

export default function DateRangePicker({
  value,
  onChange,
}: DateRangePickerProps) {
  const today = startOfToday();

  const handleSelect = (range: DateRange | undefined) => {
    if (!range) return;
    else if (value.from == undefined && value.to == undefined)
      onChange({ from: range.from, to: undefined });
    else if (value.from && value.to == undefined)
      onChange({ from: range.from, to: range.to });
    else if (value.from && value.to)
      onChange({ from: undefined, to: undefined });
  };

  return (
    <div className="bg-white border rounded-md shadow-lg p-4">
      <DayPicker
        mode="range"
        selected={value}
        onSelect={(range) => handleSelect(range as DateRange)}
        today={today}
        min={1}
        max={90}
        disabled={{ before: today }}
        locale={ko}
      />
    </div>
  );
}
