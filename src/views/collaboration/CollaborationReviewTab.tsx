"use client";

import Star from "@icons/review_star.svg";
import { StoreRecommendedCard } from "@/entities/store";
import { ReviewCard, ReviewKeywordBar } from "@/entities/review";
import { Chip } from "@/shared";

function emojiToDataUrl(emoji: string): string {
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='20' height='20'>
      <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='16'>
        ${emoji}
      </text>
    </svg>
  `;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const keywords = [
  { label: "친절해요", value: 70, iconUrl: emojiToDataUrl("😊") },
  { label: "아이디어가 좋아요", value: 50, iconUrl: emojiToDataUrl("💡") },
  { label: "채팅이 빨라요", value: 40, iconUrl: emojiToDataUrl("💬") },
  { label: "퀄리티가 높아요", value: 20, iconUrl: emojiToDataUrl("💯") },
];

export default function CollaborationReviewTab() {
  return (
    <div className="w-full bg-gray-100 pt-2">
      <div className="flex flex-col px-4 pt-4 pb-6 gap-4">
        <div className="flex flex-col gap-1">
          <p className="py-1 text-title text-gray-900">협업 후기</p>
          <div className="flex items-center gap-1">
            <Star className="text-Wild-Watermelon-500" />
            <p className="text-title text-Wild-Watermelon-500">4.8</p>
          </div>
        </div>
        <div className="flex flex-col gap-[0.125rem]">
          {keywords.map((item, idx) => (
            <ReviewKeywordBar
              key={item.label}
              label={item.label}
              value={item.value}
              rank={idx}
              iconUrl={item.iconUrl}
            />
          ))}
        </div>
      </div>

      <div className="w-full flex justify-end px-4 mb-2">
        <Chip onClick={() => {}} dropdown>
          최신순
        </Chip>
      </div>
      <ReviewCard
        name="김서연"
        rating={3}
        content="겨울 시즌 디저트 페어에 참여했는데, 정말 좋은 경험이었습니다. 다른 카페들과의 협업을 통해 새로운 아이디어도 없고, 고객들의 반응도 너무 좋았어요겨울 시즌 디저트 페어에 참여했는데, 정말 좋은 경험이었습니다. 다른 카페들과의 협업을 통해 새로운 아이디어도 없고, 고객들의 반응도 너무 좋았어요"
        date="3일전"
      />
      <ReviewCard
        name="김서연"
        rating={3}
        content="겨울 시즌 디저트 페어에 참여했는데, 정말 좋은 경험이었습니다. 다른 카페들과의 협업을 통해 새로운 아이디어도 없고, 고객들의 반응도 너무 좋았어요겨울 시즌 디저트 페어에 참여했는데, 정말 좋은 경험이었습니다. 다른 카페들과의 협업을 통해 새로운 아이디어도 없고, 고객들의 반응도 너무 좋았어요"
        date="3일전"
      />
      <ReviewCard
        name="김서연"
        rating={3}
        content="겨울 시즌 디저트 페어에 참여했는데, 정말 좋은 경험이었습니다. 다른 카페들과의 협업을 통해 새로운 아이디어도 없고, 고객들의 반응도 너무 좋았어요겨울 시즌 디저트 페어에 참여했는데, 정말 좋은 경험이었습니다. 다른 카페들과의 협업을 통해 새로운 아이디어도 없고, 고객들의 반응도 너무 좋았어요"
        date="3일전"
      />

      {/* 추천 상점 */}
      <p className="px-4 mt-5 mb-3 text-title font-bold text-gray-900">
        여긴 어때요?
      </p>
      <div className="px-4 flex gap-2 overflow-x-scroll scrollbar-hidden">
        <StoreRecommendedCard
          thumbnail={"https://placehold.co/300x200/png"}
          name="상점1"
          category="카페"
          address="강남구"
          onClick={() => {}}
        />
        <StoreRecommendedCard
          thumbnail={"https://placehold.co/300x200/png"}
          name="상점1"
          category="카페"
          address="강남구"
          onClick={() => {}}
        />
        <StoreRecommendedCard
          thumbnail={"https://placehold.co/300x200/png"}
          name="상점1"
          category="카페"
          address="강남구"
          onClick={() => {}}
        />
      </div>
    </div>
  );
}
