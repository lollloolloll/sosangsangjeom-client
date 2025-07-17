"use client";

import Star from "@icons/review_star.svg";
import { ReviewCard, ReviewKeywordBar } from "@/entities/review";
import { Chip } from "@/shared";
import { AgreementsReview } from "@/entities/collaboration";
import { getRelativeDate } from "@/shared/lib/getRelativeDate";

const keywords = [
  { label: "친절해요", value: 70 },
  { label: "아이디어가 좋아요", value: 50 },
  { label: "채팅이 빨라요", value: 40 },
  { label: "퀄리티가 높아요", value: 20 },
];

interface Props {
  reviews: AgreementsReview[];
}

export default function StoreReviewTab({ reviews }: Props) {
  return (
    <div className="w-full bg-gray-100">
      <p className="px-4 mt-6 mb-1 text-title font-bold text-gray-900">후기</p>
      <div className="flex items-center gap-1 px-4 mt-1">
        <Star className="text-Wild-Watermelon-500" />
        <p className="text-title text-Wild-Watermelon-500">4.8</p>
      </div>

      <div className="flex flex-col gap-[0.125rem] px-4 mt-4 mb-6">
        {keywords.map((item, idx) => (
          <ReviewKeywordBar
            key={item.label}
            label={item.label}
            value={item.value}
            rank={idx}
          />
        ))}
      </div>

      <div className="flex justify-end px-4 mb-2"></div>
      {reviews.length > 0 ? (
        <>
          <Chip onClick={() => {}} dropdown>
            최신순
          </Chip>

          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              name={review.writeStore.name}
              rating={review.score}
              content={review.value}
              date={getRelativeDate(review.createdAt)}
              isCollaboration={true}
            />
          ))}
        </>
      ) : (
        <p className="px-4 pb-5 text-sm text-gray-700">
          작성된 후기가 없습니다.
        </p>
      )}
    </div>
  );
}
