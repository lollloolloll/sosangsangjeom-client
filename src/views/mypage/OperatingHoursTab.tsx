import React, { useState, useEffect } from "react";
import { Button, InputField } from "@/shared";
import { StoreDetail } from "@/entities/store/types";

type Props = {
  store?: Pick<StoreDetail, "id" | "businessHours"> | null;
};

export default function OperatingHoursTab({ store }: Props) {
  const parseBusinessHours = (
    businessHoursString: string | null | undefined
  ) => {
    if (!businessHoursString) {
      return {
        weekday: { start: "", end: "" },
        weekend: { start: "", end: "" },
      };
    }
    const parts = businessHoursString.split(", ");
    let weekday = { start: "", end: "" };
    let weekend = { start: "", end: "" };

    parts.forEach((part) => {
      if (part.startsWith("평일")) {
        const times = part.replace("평일 ", "").split("-");
        weekday = { start: times[0] || "", end: times[1] || "" };
      } else if (part.startsWith("주말")) {
        const times = part.replace("주말 ", "").split("-");
        weekend = { start: times[0] || "", end: times[1] || "" };
      }
    });
    return { weekday, weekend };
  };

  const initialHours = parseBusinessHours(store?.businessHours);
  const [weekdayHours, setWeekdayHours] = useState(initialHours.weekday);
  const [weekendHours, setWeekendHours] = useState(initialHours.weekend);

  useEffect(() => {
    const newHours = parseBusinessHours(store?.businessHours);
    setWeekdayHours(newHours.weekday);
    setWeekendHours(newHours.weekend);
  }, [store?.businessHours]);

  const handleWeekdayStartChange = (value: string) => {
    setWeekdayHours((prev) => ({ ...prev, start: value }));
  };

  const handleWeekdayEndChange = (value: string) => {
    setWeekdayHours((prev) => ({ ...prev, end: value }));
  };

  const handleWeekendStartChange = (value: string) => {
    setWeekendHours((prev) => ({ ...prev, start: value }));
  };

  const handleWeekendEndChange = (value: string) => {
    setWeekendHours((prev) => ({ ...prev, end: value }));
  };

  return (
    <>
      {/* Content Area */}
      <div className="flex-1 p-4 bg-white border-b border-gray-200 flex flex-col gap-6">
        {/* 평일 (Weekday) */}
        <div className="flex flex-col gap-2 w-80">
          <label className="text-gray-600 text-base">평일</label>
          <div className="flex gap-2 w-full">
            <InputField
              value={weekdayHours.start}
              placeholder="HH:mm"
              onChange={handleWeekdayStartChange}
              className="flex-1"
            />
            <InputField
              value={weekdayHours.end}
              placeholder="HH:mm"
              onChange={handleWeekdayEndChange}
              className="flex-1"
            />
          </div>
        </div>

        {/* 주말 (Weekend) */}
        <div className="flex flex-col gap-2 w-80">
          <label className="text-gray-600 text-base">주말</label>
          <div className="flex gap-2 w-full">
            <InputField
              value={weekendHours.start}
              placeholder="HH:mm"
              onChange={handleWeekendStartChange}
              className="flex-1"
            />
            <InputField
              value={weekendHours.end}
              placeholder="HH:mm"
              onChange={handleWeekendEndChange}
              className="flex-1"
            />
          </div>
        </div>

        {/* 정기 휴무일 (Regular Holiday) */}
        <div className="flex flex-col gap-2 w-80">
          <label className="text-gray-600 text-base">정기 휴무일</label>
          <div className="flex gap-2 w-full">
            <button className="flex-1 py-4 px-0 bg-green-100 border border-green-600 rounded-lg text-green-600 font-medium text-lg">
              휴무일 있음
            </button>
            <button className="flex-1 py-4 px-0 bg-white border border-green-600 rounded-lg text-green-600 font-medium text-lg">
              휴무일 없음
            </button>
          </div>
        </div>

        {/* 정기휴일 (Regular Day Off) */}
        <div className="flex flex-col gap-2 w-80">
          <label className="text-gray-600 text-base">정기휴일</label>
          <div className="flex flex-wrap gap-1 w-full">
            <button className="flex-1 min-w-[calc(100%/7-4px)] py-4 px-0 bg-green-100 border border-green-600 rounded-lg text-green-600 font-medium text-lg">
              월
            </button>
            <button className="flex-1 min-w-[calc(100%/7-4px)] py-4 px-0 bg-white border border-green-600 rounded-lg text-green-600 font-medium text-lg">
              화
            </button>
            <button className="flex-1 min-w-[calc(100%/7-4px)] py-4 px-0 bg-white border border-green-600 rounded-lg text-green-600 font-medium text-lg">
              수
            </button>
            <button className="flex-1 min-w-[calc(100%/7-4px)] py-4 px-0 bg-white border border-green-600 rounded-lg text-green-600 font-medium text-lg">
              목
            </button>
            <button className="flex-1 min-w-[calc(100%/7-4px)] py-4 px-0 bg-white border border-green-600 rounded-lg text-green-600 font-medium text-lg">
              금
            </button>
            <button className="flex-1 min-w-[calc(100%/7-4px)] py-4 px-0 bg-white border border-green-600 rounded-lg text-green-600 font-medium text-lg">
              토
            </button>
            <button className="flex-1 min-w-[calc(100%/7-4px)] py-4 px-0 bg-white border border-green-600 rounded-lg text-green-600 font-medium text-lg">
              일
            </button>
          </div>
        </div>

        {/* 지정 휴무일 (Specific Holiday) */}
        <div className="flex flex-col gap-2 w-80">
          <label className="text-gray-600 text-base">지정 휴무일</label>
          <div className="flex items-center w-full p-4 border border-gray-400 rounded-md">
            <span className="flex-1 text-gray-700">YYYY.MM.DD</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="2"
                y="4"
                width="12"
                height="10"
                rx="2"
                stroke="#9B9B9B"
                strokeWidth="1"
              />
              <path
                d="M2 7.33333H14"
                stroke="#9B9B9B"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <path
                d="M6 10.6667H10"
                stroke="#9B9B9B"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <path
                d="M5.33333 2V4.66667"
                stroke="#9B9B9B"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <path
                d="M10.6667 2V4.66667"
                stroke="#9B9B9B"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
        {/* 하단 고정 버튼 */}
        <div
          className="fixed bottom-0 left-0 right-0 z-50 flex justify-center"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="w-full max-w-none md:max-w-[420px] px-4 py-2 bg-gray-100">
            <Button
              variant="primary"
              size="lg"
              isRounded
              className="w-full"
              onClick={() => {}}
            >
              수정 완료
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
