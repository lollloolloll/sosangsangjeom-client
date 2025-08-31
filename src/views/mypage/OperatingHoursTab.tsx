import React, { useState, useEffect } from "react";
import { InputField, DateRangePicker, SingleDatePicker } from "@/shared";
import { useStoreEditStore } from "@/entities/store";

interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

const dateToYYYYMMDD = (date: Date): string => {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const yyyyMMDDToDate = (dateString: string): Date => {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export default function OperatingHoursTab() {
  const {
    weekdayHours,
    weekendHours,
    hasRegularHoliday,
    regularHolidays,
    specificHolidays: storeSpecificHolidays,
    setWeekdayHours,
    setWeekendHours,
    setHasRegularHoliday,
    setRegularHolidays,
    setSpecificHolidays,
  } = useStoreEditStore();

  const [localSpecificHolidays, setLocalSpecificHolidays] = useState<Date[]>([]);

  useEffect(() => {
    setLocalSpecificHolidays(storeSpecificHolidays.map(yyyyMMDDToDate).sort((a, b) => a.getTime() - b.getTime()));
  }, [storeSpecificHolidays]);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectionMode, setSelectionMode] = useState<"single" | "range">(
    "single"
  );

  const formatDate = (date: Date) => {
    return date
      .toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      })
      .replace(/\. /g, ".")
      .replace(".", "");
  };

  // 날짜 범위를 개별 날짜 배열로 변환
  const getDatesBetween = (start: Date, end: Date): Date[] => {
    const dates = [];
    const currentDate = new Date(start);

    while (currentDate <= end) {
      dates.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return dates;
  };

  const handleDateRangeSelect = (range: DateRange) => {
    if (range.from && range.to) {
      const newDates = getDatesBetween(range.from, range.to);
      const newSpecificHolidayStrings = [
        ...storeSpecificHolidays,
        ...newDates.map(dateToYYYYMMDD).filter(
          (dString) => !storeSpecificHolidays.includes(dString)
        ),
      ].sort();

      setSpecificHolidays(newSpecificHolidayStrings);
      setShowDatePicker(false);
    }
  };

  const handleRemoveHoliday = (dateToRemove: Date) => {
    const dateToRemoveString = dateToYYYYMMDD(dateToRemove);
    setSpecificHolidays(
      storeSpecificHolidays.filter((dString) => dString !== dateToRemoveString)
    );
  };

  const handleClearAllHolidays = () => {
    setSpecificHolidays([]);
  };

  const handleWeekdayStartChange = (value: string) => {
    setWeekdayHours({ ...weekdayHours, start: value });
  };

  const handleWeekdayEndChange = (value: string) => {
    setWeekdayHours({ ...weekdayHours, end: value });
  };

  const handleWeekendStartChange = (value: string) => {
    setWeekendHours({ ...weekendHours, start: value });
  };

  const handleWeekendEndChange = (value: string) => {
    setWeekendHours({ ...weekendHours, end: value });
  };

  const handleToggleHasRegularHoliday = (hasHoliday: boolean) => {
    setHasRegularHoliday(hasHoliday);
    if (!hasHoliday) {
      setRegularHolidays([]);
    }
  };

  const handleToggleRegularDayOff = (dayIndex: number) => {
    setRegularHolidays(
      regularHolidays.includes(dayIndex)
        ? regularHolidays.filter((day) => day !== dayIndex)
        : [...regularHolidays, dayIndex].sort((a, b) => a - b)
    );
  };

  const daysOfWeek = ["월", "화", "수", "목", "금", "토", "일"];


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
            <button
              onClick={() => handleToggleHasRegularHoliday(true)}
              className={`flex-1 py-4 px-0 border rounded-lg font-medium text-lg ${
                hasRegularHoliday
                  ? "bg-green-100 border-green-600 text-green-600"
                  : "bg-white border-gray-300 text-gray-600"
              }`}
            >
              휴무일 있음
            </button>
            <button
              onClick={() => handleToggleHasRegularHoliday(false)}
              className={`flex-1 py-4 px-0 border rounded-lg font-medium text-lg ${
                !hasRegularHoliday
                  ? "bg-green-100 border-green-600 text-green-600"
                  : "bg-white border-gray-300 text-gray-600"
              }`}
            >
              휴무일 없음
            </button>
          </div>
        </div>

        {/* 정기휴일 (Regular Day Off) - 휴무일 있음일 때만 표시 */}
        {hasRegularHoliday && (
          <div className="flex flex-col gap-2 w-80">
            <label className="text-gray-600 text-base">정기휴일</label>
            <div className="flex flex-wrap gap-1 w-full">
              {daysOfWeek.map((day, index) => (
                <button
                  key={day}
                  onClick={() => handleToggleRegularDayOff(index + 1)} // 월요일(1)부터 일요일(7)까지
                  className={`flex-1 min-w-[calc(100%/7-4px)] py-4 px-0 border rounded-lg font-medium text-lg ${
                    regularHolidays.includes(index + 1)
                      ? "bg-green-100 border-green-600 text-green-600"
                      : "bg-white border-gray-300 text-gray-600"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 지정 휴무일 (Specific Holiday) - 개선된 버전 */}
        <div className="flex flex-col gap-3 w-80">
          <div className="flex items-center justify-between">
            <label className="text-gray-600 text-base">지정 휴무일</label>
            {localSpecificHolidays.length > 0 && (
              <button
                onClick={handleClearAllHolidays}
                className="text-red-500 text-sm hover:text-red-700 transition-colors"
              >
                전체 삭제
              </button>
            )}
          </div>

          {/* 선택 모드 토글 */}
          <div className="flex gap-2 w-full">
            <button
              onClick={() => setSelectionMode("single")}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                selectionMode === "single"
                  ? "bg-green-100 border border-green-600 text-green-600"
                  : "bg-white border border-gray-300 text-gray-600"
              }`}
            >
              단일 선택
            </button>
            <button
              onClick={() => setSelectionMode("range")}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                selectionMode === "range"
                  ? "bg-green-100 border border-green-600 text-green-600"
                  : "bg-white border border-gray-300 text-gray-600"
              }`}
            >
              기간 선택
            </button>
          </div>

          {/* 날짜 추가 버튼 */}
          <button
            onClick={() => setShowDatePicker(true)}
            className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center gap-2 hover:border-green-500 hover:bg-green-50 transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gray-500"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            <span className="text-gray-600 font-medium">
              {selectionMode === "single" ? "휴무일 추가" : "휴무 기간 추가"}
            </span>
          </button>

          {/* 선택된 휴무일 목록 */}
          {localSpecificHolidays.length > 0 && (
            <div className="space-y-2">
              <div className="text-sm text-gray-500 font-medium">
                설정된 휴무일 ({localSpecificHolidays.length}개)
              </div>
              <div className="max-h-32 overflow-y-auto space-y-1">
                {localSpecificHolidays.map((date, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between px-3 py-2 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <span className="text-gray-700 font-medium">
                      {formatDate(date)}
                    </span>
                    <button
                      onClick={() => handleRemoveHoliday(date)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full p-1 transition-colors"
                      title="삭제"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* DatePicker 모달 */}
        {showDatePicker && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-4 m-4 max-w-sm w-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">
                  {selectionMode === "single"
                    ? "휴무일 선택"
                    : "휴무 기간 선택"}
                </h3>
                <button
                  onClick={() => {
                    setShowDatePicker(false);
                    setSelectedDate(undefined);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              {selectionMode === "single" ? (
                // 단일 날짜 선택기
                <SingleDatePicker
                  value={selectedDate}
                  onChange={(date) => {
                    if (date) {
                      const dateString = dateToYYYYMMDD(date);
                      if (!storeSpecificHolidays.includes(dateString)) {
                        setSpecificHolidays(
                          [...storeSpecificHolidays, dateString].sort()
                        );
                      }
                    }
                    setShowDatePicker(false);
                    setSelectedDate(undefined);
                  }}
                  onCancel={() => {
                    setShowDatePicker(false);
                    setSelectedDate(undefined);
                  }}
                />
              ) : (
                // 기간 선택기 (기존 DateRangePicker 사용)
                <DateRangePicker
                  value={{ from: undefined, to: undefined }}
                  onChange={handleDateRangeSelect}
                  onCancel={() => {
                    setShowDatePicker(false);
                  }}
                />
              )}
            </div>
          </div>
        )}

      </div>
    </>
  );
}
