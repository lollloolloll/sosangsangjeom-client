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

// 백엔드 키워드와 프론트엔드 이모지를 매핑하는 객체를 만듭니다.
const KEYWORD_EMOJI_MAP: Record<string, string> = {
  친절해요: "😊",
  "아이디어가 좋아요": "💡",
  "채팅이 빨라요": "💬",
  "퀄리티가 높아요": "💯",
  // 필요한 다른 키워드들을 추가합니다.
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
        setReviews(response.data); // API 응답으로 리뷰 목록 업데이트
        console.log("Fetched reviews:", response.data);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      }
    };

    fetchReviews();
  }, [selectedSort, collaboration.requestStore.id]);

  // useMemo를 사용해 reviews 데이터가 바뀔 때만 키워드 데이터를 다시 계산합니다.
  const processedKeywords = useMemo(() => {
    // 1. 리뷰 목록(reviews state)이 비어있으면 빈 배열 반환
    if (!reviews || reviews.length === 0) {
      return [];
    }

    // 2. 각 키워드의 등장 횟수를 계산 (집계)
    const keywordCounts = reviews.reduce<Record<string, number>>(
      (acc, review) => {
        const keyword = review.infoAgreementsReviewKeyword.value;
        acc[keyword] = (acc[keyword] || 0) + 1;
        return acc;
      },
      {}
    );

    // 3. 집계된 데이터를 배열 형태로 변환
    const keywordArray = Object.entries(keywordCounts).map(
      ([keyword, count]) => ({
        keyword,
        count,
      })
    );

    // 4. 가장 높은 count 값을 찾아 퍼센트 계산의 기준으로 삼습니다.
    const maxCount = Math.max(...keywordArray.map((item) => item.count));

    // 5. count가 높은 순으로 정렬하고, ReviewKeywordBar props 형태로 가공합니다.
    return keywordArray
      .sort((a, b) => b.count - a.count)
      .map((item, index) => {
        const emoji = KEYWORD_EMOJI_MAP[item.keyword] || "🤔";
        return {
          label: item.keyword,
          value: maxCount > 0 ? (item.count / maxCount) * 100 : 0,
          iconUrl: emojiToDataUrl(emoji),
          rank: index,
        };
      });
  }, [reviews]); // 이제 reviews state가 바뀔 때마다 재계산됩니다.

  // 평균 별점을 계산하는 로직 추가
  const averageRating = useMemo(() => {
    if (!reviews || reviews.length === 0) return 0;
    const totalScore = reviews.reduce((sum, review) => sum + review.score, 0);
    return (totalScore / reviews.length).toFixed(1); // 소수점 첫째 자리까지 표시
  }, [reviews]);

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
