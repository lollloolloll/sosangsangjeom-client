import React, { useState, useEffect } from "react";
import {
  Button,
  InputField,
  DateRangePicker,
  SingleDatePicker,
} from "@/shared";
import { StoreDetail, updateStore, UpdateStoreRequest } from "@/entities/store";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

type Props = {
  store?: Pick<StoreDetail, "id" | "businessHours"> | null;
};

interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

export default function OperatingHoursTab({ store }: Props) {
  const router = useRouter();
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

  const [weekdayHours, setWeekdayHours] = useState(
    parseBusinessHours(store?.businessHours).weekday
  );
  const [weekendHours, setWeekendHours] = useState(
    parseBusinessHours(store?.businessHours).weekend
  );

  // 정기 휴무일 관련 상태
  const [hasRegularHoliday, setHasRegularHoliday] = useState(false); // 정기 휴무일 있음/없음
  const [regularHolidays, setRegularHolidays] = useState<number[]>([]); // 선택된 정기 휴무일 (0:일, 1:월, ..., 6:토)

  // 지정 휴무일 관련 상태
  const [specificHolidays, setSpecificHolidays] = useState<Date[]>([]);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectionMode, setSelectionMode] = useState<"single" | "range">(
    "single"
  );

  useEffect(() => {
    const newHours = parseBusinessHours(store?.businessHours);
    setWeekdayHours(newHours.weekday);
    setWeekendHours(newHours.weekend);
  }, [store]);

  // 날짜 포맷팅 함수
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

  // 날짜 범위 선택 핸들러
  const handleDateRangeSelect = (range: DateRange) => {
    if (range.from && range.to) {
      const newDates = getDatesBetween(range.from, range.to);
      setSpecificHolidays((prev) => {
        const existingDates = prev.map((d) => d.getTime());
        const uniqueNewDates = newDates.filter(
          (d) => !existingDates.includes(d.getTime())
        );
        return [...prev, ...uniqueNewDates].sort(
          (a, b) => a.getTime() - b.getTime()
        );
      });
      setShowDatePicker(false);
    }
  };

  // 특정 날짜 삭제
  const handleRemoveHoliday = (dateToRemove: Date) => {
    setSpecificHolidays((prev) =>
      prev.filter((date) => date.getTime() !== dateToRemove.getTime())
    );
  };

  // 모든 휴무일 삭제
  const handleClearAllHolidays = () => {
    setSpecificHolidays([]);
  };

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

  // 정기 휴무일 토글 핸들러
  const handleToggleHasRegularHoliday = (hasHoliday: boolean) => {
    setHasRegularHoliday(hasHoliday);
    if (!hasHoliday) {
      setRegularHolidays([]); // 휴무일 없음 선택 시 정기휴일 초기화
    }
  };

  // 정기휴일 요일 선택/해제 핸들러
  const handleToggleRegularDayOff = (dayIndex: number) => {
    setRegularHolidays((prev) =>
      prev.includes(dayIndex)
        ? prev.filter((day) => day !== dayIndex)
        : [...prev, dayIndex].sort((a, b) => a - b)
    );
  };

  const daysOfWeek = ["월", "화", "수", "목", "금", "토", "일"];

  const handleUpdateOperatingHours = async () => {
    if (!store?.id) {
      toast.error("상점 ID를 찾을 수 없습니다.");
      return;
    }

    const businessHoursPayload = [];
    if (weekdayHours.start && weekdayHours.end) {
      businessHoursPayload.push(
        `평일 ${weekdayHours.start}-${weekdayHours.end}`
      );
    }
    if (weekendHours.start && weekendHours.end) {
      businessHoursPayload.push(
        `주말 ${weekendHours.start}-${weekendHours.end}`
      );
    }

    const payload: UpdateStoreRequest = {
      businessHours: businessHoursPayload.join(", ") || null,
      // Note: The current API (UpdateStoreRequest in types.ts) does not support
      // updating regularHolidays or specificHolidays directly.
      // These fields would require backend API modifications to be sent.
    };

    try {
      await updateStore(store.id, payload);
      toast.success("영업시간/휴무일 정보가 성공적으로 수정되었습니다.");
      router.back();
    } catch (error) {
      console.error("Failed to update operating hours:", error);
      toast.error("영업시간/휴무일 정보 수정에 실패했습니다.");
    }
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
            {specificHolidays.length > 0 && (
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
          {specificHolidays.length > 0 && (
            <div className="space-y-2">
              <div className="text-sm text-gray-500 font-medium">
                설정된 휴무일 ({specificHolidays.length}개)
              </div>
              <div className="max-h-32 overflow-y-auto space-y-1">
                {specificHolidays.map((date, index) => (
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
                      setSpecificHolidays((prev) => {
                        const existingDates = prev.map((d) => d.getTime());
                        if (!existingDates.includes(date.getTime())) {
                          return [...prev, date].sort(
                            (a, b) => a.getTime() - b.getTime()
                          );
                        }
                        return prev;
                      });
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
              onClick={handleUpdateOperatingHours}
            >
              수정 완료
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
