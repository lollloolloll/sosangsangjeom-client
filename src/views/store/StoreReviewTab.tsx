"use client";

import Star from "@icons/review_star.svg";
import { ReviewCard, ReviewKeywordBar } from "@/entities/review";
import { useStoreDetailStore } from "@/entities/store";
import { getRelativeDate } from "@/shared";
import { useEffect, useState } from "react";
import { getAgreementsReviewsKeywordRequests } from "@/entities/collaboration";

interface KeywordItem {
  label: string;
  value: number;
  iconUrl: string | null;
}

export default function StoreReviewTab() {
  const { store, reviews } = useStoreDetailStore();

  const [keywords, setKeywords] = useState<KeywordItem[]>([]);
  const [averageScore, setAverageScore] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // 최초 1회 키워드 집계 데이터 호출
  useEffect(() => {
    if (!store?.id || isLoaded) return;

    getAgreementsReviewsKeywordRequests({
      targetId: store.id,
      by: "targetStoreId",
    }).then((res) => {
      const keywordList: KeywordItem[] = res.data.groupedWithKeywords.map(
        (kw) => ({
          label: kw.infoAgreementsReviewKeyword.value,
          value: kw._avg.score,
          iconUrl: kw.infoAgreementsReviewKeyword.iconUrl,
        })
      );

      // value 기준 내림차순 정렬
      keywordList.sort((a, b) => b.value - a.value);

      setKeywords(keywordList);
      setAverageScore(res.data.overall._avg.score);
      setIsLoaded(true);
    });
  }, [store, isLoaded]);

  if (!reviews?.length)
    return (
      <p className="px-4 py-4 text-sm text-gray-700">작성된 후기가 없습니다.</p>
    );

  return (
    <div className="w-full bg-gray-100">
      <p className="px-4 mt-6 mb-1 text-title font-bold text-gray-900">후기</p>
      {averageScore !== null && (
        <div className="flex items-center gap-1 px-4 mt-1">
          <Star className="text-Wild-Watermelon-500" />
          <p className="text-title text-Wild-Watermelon-500">
            {averageScore.toFixed(1)}
          </p>
        </div>
      )}

      <div className="flex flex-col gap-[0.125rem] px-4 mt-4 mb-6">
        {keywords.map((item, idx) => (
          <ReviewKeywordBar
            key={item.label}
            label={item.label}
            iconUrl={item.iconUrl}
            value={item.value}
            rank={idx}
          />
        ))}
      </div>
      <div className="flex justify-end px-4 mb-2"></div>
      {reviews.map((review) => (
        <ReviewCard
          key={review.id}
          name={review.writeStore.name}
          rating={review.score}
          content={review.value}
          date={getRelativeDate(review.createdAt)}
        />
      ))}
    </div>
  );
}
