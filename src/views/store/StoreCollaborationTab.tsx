"use client";

import {
  AGREEMENTS_PROGRESS_STATE,
  CollaborationListItem,
} from "@/entities/collaboration";
import CollaborationHistoryCard from "@/entities/collaboration/ui/CollaborationHistoryCard";
import { StoreData } from "@/entities/store";

interface Props {
  store: StoreData;
}

export default function StoreCollaborationTab({ store }: Props) {
  return (
    <div className="w-full bg-gray-100">
      {/* 진행중인 협업 목록 */}
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900 border-t border-gray-300">
        참여 중인 협업
      </p>
      <div className="flex flex-col gap-2">
        <CollaborationListItem
          thumbnailUrl={"썸네일"}
          title={"협업명"}
          category={"협업 카테고리"}
          progressState={AGREEMENTS_PROGRESS_STATE.PENDING}
          participantThumbnailUrls={[""]}
          participantCount={6}
          onClick={() => {}}
        />
      </div>

      {/* 완료된 협업 목록 */}
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900 border-t border-gray-300">
        진행했던 협업
      </p>
      <div className="flex flex-col gap-2">
        <CollaborationHistoryCard
          thumbnailUrl={""}
          title={"협업명"}
          participantCount={8}
          onClick={() => {}}
        />
      </div>
    </div>
  );
}
