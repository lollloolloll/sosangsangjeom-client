"use client";

interface ReviewKeywordBarProps {
  label: string;
  value: number; // 0 ~ 100 (%)
  rank: number; // 0 = 1위
}

const emojiMap: Record<string, string> = {
  친절해요: "😊",
  "아이디어가 좋아요": "💡",
  "채팅이 빨라요": "💬",
  "퀄리티가 높아요": "💯",
};

const colorMap = [
  "bg-Wild-Watermelon-400",
  "bg-Wild-Watermelon-300",
  "bg-Wild-Watermelon-200",
  "bg-Wild-Watermelon-100",
];

export default function ReviewKeywordBar({
  label,
  value,
  rank,
}: ReviewKeywordBarProps) {
  const resolvedEmoji = emojiMap[label];
  const backgroundClass = colorMap[rank];

  return (
    <div className="w-full bg-gray-200 rounded-lg overflow-hidden min-h-12">
      <div className="relative z-0 h-full">
        {/* 색상 바 */}
        <div
          className={`absolute inset-y-0 left-0 min-h-12 ${backgroundClass}`}
          style={{ width: `${value}%` }}
        />
        {/* 텍스트 내용 */}
        <div className="relative z-10 flex items-center gap-2 px-4 py-2 min-h-12">
          <span className="text-xl">{resolvedEmoji}</span>
          <span className="text-headline text-gray-900">{label}</span>
        </div>
      </div>
    </div>
  );
}
