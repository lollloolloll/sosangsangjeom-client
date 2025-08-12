"use client";

import {
  AGREEMENTS_PROGRESS_STATE,
  CollaborationListItem,
} from "@/entities/collaboration";
import ChipList from "@/widgets/chipList/ui/ChipList";

export default function MyPageCollaborationTab() {
  return (
    <div className="w-full bg-white">
      {/* 소상팩 정보 */}
      <div className="flex flex-col px-4 pt-5 pb-8">
        <p className="text-title text-gray-900 font-bold py-1">소상팩 정보</p>

        {/* 전체 소상팩 요약 */}
        <div className="w-full flex flex-row py-3 mb-3">
          <div className="w-full flex flex-col p-4 text-center">
            <p className="text-body text-gray-700">소상팩</p>
            <p className="text-headline text-gray-900">12</p>
          </div>
          <div className="w-full flex flex-col p-4 text-center">
            <p className="text-body text-gray-700">리뷰</p>
            <p className="text-headline text-gray-900">12</p>
          </div>
          <div className="w-full flex flex-col p-4 text-center">
            <p className="text-body text-gray-700">좋아요</p>
            <p className="text-headline text-gray-900">12</p>
          </div>
        </div>

        <ChipList
          chipList={["모집중", "진행중", "완료"]}
          onChipClick={() => {}}
        />

        <div className="flex flex-col mt-3">
          <CollaborationListItem
            thumbnailUrl=""
            title="제목"
            category="카테고리"
            progressState={AGREEMENTS_PROGRESS_STATE.COMPLETED}
            participantThumbnailUrls={[""]}
            participantCount={6}
            onClick={() => {}}
          />
        </div>
      </div>
    </div>
  );
}
