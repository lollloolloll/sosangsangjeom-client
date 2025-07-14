"use client";

import Arrow from "@icons/16/arrow-right.svg";
import { ReviewCard } from "@/entities/review";
import { StoreCard, StoreData, StoreInsightCard } from "@/entities/store";
import { Chip } from "@/shared";

type StoreOverviewTabProps = {
  store: StoreData | null;
};

export default function StoreOverviewTab({ store }: StoreOverviewTabProps) {
  return (
    <div className="w-full bg-white">
      {/* 기본 정보 */}
      <div className="flex flex-col gap-2 px-4 py-6 text-body text-gray-700 border-b border-gray-300">
        <p>{store?.address}</p>
        <p>{store?.address}</p>
        <p>{store?.phone}</p>
        <div className="flex gap-2 underline">
          {/* 임시로 빌드 에러를 잡기 위해 수정 */}
          {store?.etcLinks?.map((url, idx) => {
            const label = url.includes("instagram")
              ? "인스타그램"
              : url.includes("naver")
              ? "네이버지도"
              : `링크${idx + 1}`;

            return (
              <a
                key={idx}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {label}
              </a>
            );
          })}
        </div>
      </div>

      {/* AI 요약 */}
      <p className="px-4 mt-5 mb-3 text-title font-bold text-gray-900">
        AI 가게 요약
      </p>
      <div className="flex gap-1 px-4 pt-3 pb-5 overflow-x-scroll scrollbar-hidden border-b border-gray-300">
        <StoreInsightCard title="협업 관심도" percentage={1} count={24} />
        <StoreInsightCard title="협업 만족도" percentage={3} count={24} />
        <StoreInsightCard title="협업 만족도" percentage={3} count={24} />
        <StoreInsightCard title="협업 만족도" percentage={3} count={24} />
      </div>

      {/* 소개 */}
      <p className="px-4 mt-5 mb-3 text-title font-bold text-gray-900">소개</p>
      <p className="line-clamp-3 px-4 mt-4 mb-8 text-body text-gray-600">
        {store?.content}
      </p>

      {/* 협업 목록 */}
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900 border-t border-gray-300">
        진행 중인 협업
      </p>
      <div className="flex flex-col gap-2"></div>
      <button className="w-full flex flex-row items-center justify-center gap-1 p-4 pb-6 text-callout font-bold text-gray-500 border-b border-gray-300">
        협업 더보기
        <Arrow className="-rotate-90" />
      </button>

      {/* 후기 */}
      <p className="px-4 mt-5 mb-3 text-title font-bold text-gray-900">후기</p>
      <div className="flex gap-2 px-4 mt-1 mb-3">
        <Chip onClick={() => {}} dropdown>
          추천순
        </Chip>
        <Chip onClick={() => {}} dropdown>
          전체
        </Chip>
      </div>
      <ReviewCard
        name="김서연"
        rating={3}
        content="겨울 시즌 디저트 페어에 참여했는데, 정말 좋은 경험이었습니다. 다른 카페들과의 협업을 통해 새로운 아이디어도 없고, 고객들의 반응도 너무 좋았어요겨울 시즌 디저트 페어에 참여했는데, 정말 좋은 경험이었습니다. 다른 카페들과의 협업을 통해 새로운 아이디어도 없고, 고객들의 반응도 너무 좋았어요"
        date="3일전"
        isCollaboration={true}
      />
      <button className="w-full flex flex-row items-center justify-center gap-1 p-4 pb-6 text-callout font-bold text-gray-500 border-b border-gray-300">
        협업 더보기
        <Arrow className="-rotate-90" />
      </button>

      {/* 추천 상점 */}
      <p className="px-4 mt-5 mb-3 text-title font-bold text-gray-900">
        여긴 어때요?
      </p>
      <div className="px-4 flex gap-2 overflow-x-scroll scrollbar-hidden">
        <StoreCard
          name="상점1"
          category="카페"
          address="강남구"
          onClick={() => {}}
        />
        <StoreCard
          name="상점1"
          category="카페"
          address="강남구"
          onClick={() => {}}
        />
        <StoreCard
          name="상점1"
          category="카페"
          address="강남구"
          onClick={() => {}}
        />
      </div>
    </div>
  );
}
