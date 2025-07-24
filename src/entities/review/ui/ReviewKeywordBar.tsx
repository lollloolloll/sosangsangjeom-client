"use client";

import Image from "next/image";

interface ReviewKeywordBarProps {
  label: string;
  iconUrl: string | null;
  value: number; // 1 ~ 5 점수
  rank: number; // 0 = 1위
}

const colorMap = [
  "bg-Wild-Watermelon-400",
  "bg-Wild-Watermelon-300",
  "bg-Wild-Watermelon-200",
  "bg-Wild-Watermelon-100",
];

const getColorClassByRank = (rank: number) =>
  colorMap[rank] ?? "bg-Wild-Watermelon-100";

export default function ReviewKeywordBar({
  label,
  iconUrl,
  value,
  rank,
}: ReviewKeywordBarProps) {
  const backgroundClass = getColorClassByRank(rank);
  const widthPercent = `${(value / 5) * 100}%`;

  return (
    <div className="w-full bg-gray-200 rounded-lg overflow-hidden min-h-12">
      <div className="relative z-0 h-full">
        {/* 색상 바 */}
        <div
          className={`absolute inset-y-0 left-0 min-h-12 transition-all duration-300 ${backgroundClass}`}
          style={{ width: widthPercent }}
        />

        {/* 텍스트 내용 */}
        <div className="relative z-10 flex items-center gap-2 px-4 py-2 min-h-12">
          {iconUrl ? (
            <Image src={iconUrl} alt={label} width={20} height={20} />
          ) : (
            <div className="w-5 h-5 bg-gray-400 rounded-full" />
          )}
          <span className="text-headline text-gray-900">{label}</span>
        </div>
      </div>
    </div>
  );
}
