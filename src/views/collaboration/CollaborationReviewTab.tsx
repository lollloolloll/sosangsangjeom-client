"use client";

import Star from "@icons/review_star.svg";
import { ReviewCard, ReviewKeywordBar } from "@/entities/review";
import {
  GetAgreementsUniqueData,
  GetAgreementsReviewsParams,
} from "@/entities/collaboration";
import { getAgreementsReviewsRequests } from "@/entities/collaboration/api/collaborationApi";
import ChipList from "@/widgets/chipList/ui/ChipList";
import { useState, useEffect } from "react";

interface Props {
  collaboration: GetAgreementsUniqueData;
}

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

export default function CollaborationReviewTab({ collaboration }: Props) {
  const [selectedSort, setSelectedSort] = useState<
    "CREATED_AT:DESC" | "RECOMMEND:DESC" | "POPULARITY:DESC"
  >("CREATED_AT:DESC");

  const SORT_MAP: Record<
    string,
    "CREATED_AT:DESC" | "RECOMMEND:DESC" | "POPULARITY:DESC"
  > = {
    최신순: "CREATED_AT:DESC",
    추천순: "RECOMMEND:DESC",
    인기순: "POPULARITY:DESC",
  };

  useEffect(() => {
    const fetchReviews = async () => {
      console.log(
        "Requesting reviews for store ID:",
        collaboration.requestStore.id
      );
      const params: GetAgreementsReviewsParams = {
        page: 1,
        take: 10,
        targetStoreId: collaboration.requestStore.id, // Assuming this is the correct ID to use
        sort: selectedSort,
      };
      try {
        const response = await getAgreementsReviewsRequests(params);
        console.log("Fetched reviews:", response.data);
        // You might want to update the collaboration.agreementsReview here or manage it in state
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      }
    };

    fetchReviews();
  }, [selectedSort, collaboration]);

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
        <ChipList
          dropdown={["최신순", "추천순", "인기순"]}
          chipList={[]}
          onChipClick={() => {}} // Added to satisfy the IChipListProps interface
          onDropdownItemClick={(dropdownItem) => {
            if (dropdownItem) {
              setSelectedSort(SORT_MAP[dropdownItem]);
            }
          }}
        />
      </div>
      {collaboration.agreementsReview.map((review) => (
        <ReviewCard
          key={review.id}
          name={review.writeStore.name}
          rating={review.score}
          content={review.value}
          date={review.createdAt}
        />
      ))}
    </div>
  );
}
