"use client";

import { StoreCard, GetStoreData } from "@/entities/store";

type StoreCollaborationTabProps = {
  store: GetStoreData | null;
};

export default function StoreCollaborationTab({
  store,
}: StoreCollaborationTabProps) {
  return (
    <div className="w-full bg-gray-100">
      {/* 진행중인 협업 목록 */}
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900 border-t border-gray-300">
        참여 중인 협업
      </p>
      <div className="flex flex-col gap-2"></div>

      {/* 완료된 협업 목록 */}
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900 border-t border-gray-300">
        진행했던 협업
      </p>
      <div className="flex flex-col gap-2"></div>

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
