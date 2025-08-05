"use client";

import Star from "@icons/review_star.svg";
import { ReviewCard, ReviewKeywordBar } from "@/entities/review";
import {
  GetAgreementsUniqueData,
  GetAgreementsReviewsParams,
  getAgreementsReviewsRequests,
  GetAgreementsReviewsData,
} from "@/entities/collaboration";
import ChipList from "@/widgets/chipList/ui/ChipList";
import { useState, useEffect, useMemo } from "react";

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

const KEYWORD_EMOJI_MAP: Record<string, string> = {
  친절해요: "😊",
  "아이디어가 좋아요": "💡",
  "채팅이 빨라요": "💬",
  "퀄리티가 높아요": "💯",
};

export default function CollaborationReviewTab({ collaboration }: Props) {
  const [reviews, setReviews] = useState<GetAgreementsReviewsData[]>(
    collaboration.agreementsReview
  );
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
      if (!collaboration.requestStore.id) {
        console.error("Store ID is missing, skipping fetch.");
        return;
      }
      const params: GetAgreementsReviewsParams = {
        page: 1,
        take: 10,
        targetStoreId: collaboration.requestStore.id,
        sort: selectedSort,
      };
      try {
        const response = await getAgreementsReviewsRequests(params);
        setReviews(response.data);
        console.log("Fetched reviews:", response.data);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      }
    };

    fetchReviews();
  }, [selectedSort, collaboration.requestStore.id]);

  const processedKeywords = useMemo(() => {
    if (!reviews || reviews.length === 0) {
      return [];
    }

    //  각 키워드의 등장 횟수를 계산 (집계)
    const keywordCounts = reviews.reduce<Record<string, number>>(
      (acc, review) => {
        const keyword = review.infoAgreementsReviewKeyword.value;
        acc[keyword] = (acc[keyword] || 0) + 1;
        return acc;
      },
      {}
    );

    // 집계된 데이터를 배열 형태로 변환
    const keywordArray = Object.entries(keywordCounts).map(
      ([keyword, count]) => ({
        keyword,
        count,
      })
    );

    const totalCount = keywordArray.reduce((sum, item) => sum + item.count, 0);

    // 목표로 하는 너비의 총합을 상수로 정의
    const TARGET_TOTAL_WIDTH = 150;

    return keywordArray
      .sort((a, b) => b.count - a.count)
      .map((item, index) => {
        const emoji = KEYWORD_EMOJI_MAP[item.keyword] || "🤔";

        //각 키워드의 너비를 (count / totalCount) * 목표값 으로 계산
        const scaledWidth =
          totalCount > 0 ? (item.count / totalCount) * TARGET_TOTAL_WIDTH : 0;

        return {
          label: item.keyword,
          value: scaledWidth, // 이제 value는 0~150 사이의 퍼센트 값이 됩니다.
          iconUrl: emojiToDataUrl(emoji),
          rank: index,
        };
      });
  }, [reviews]);

  // 평균 별점을 계산하는 로직
  const averageRating = useMemo(() => {
    if (!reviews || reviews.length === 0) return 0;
    const totalScore = reviews.reduce((sum, review) => sum + review.score, 0);
    return (totalScore / reviews.length).toFixed(1); // 소수점 첫째 자리까지 표시
  }, [reviews]);
  console.log("계산된 키워드 데이터:", processedKeywords);
  return (
    <div className="w-full bg-gray-100 pt-2">
      <div className="flex flex-col px-4 pt-4 pb-6 gap-4">
        <div className="flex flex-col gap-1">
          <p className="py-1 text-title text-gray-900">협업 후기</p>
          <div className="flex items-center gap-1">
            <Star className="text-Wild-Watermelon-500" />
            <p className="text-title text-Wild-Watermelon-500">
              {averageRating}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-[0.125rem]">
          {processedKeywords.map((item) => (
            <ReviewKeywordBar
              key={item.label}
              label={item.label}
              value={item.value}
              rank={item.rank}
              iconUrl={item.iconUrl}
            />
          ))}
        </div>
      </div>

      <div className="w-full flex justify-end px-4 mb-2">
        <ChipList
          dropdown={["최신순", "추천순", "인기순"]}
          chipList={[]}
          onChipClick={() => {}}
          onDropdownItemClick={(dropdownItem) => {
            if (dropdownItem) {
              setSelectedSort(SORT_MAP[dropdownItem]);
            }
          }}
        />
      </div>
      {reviews.map((review) => (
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
