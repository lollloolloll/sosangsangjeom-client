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
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900">
        참여 중인 협업
      </p>
      <div className="flex flex-col gap-2">
        <CollaborationListItem
          thumbnailUrl={"https://placehold.co/300x200/png"}
          title={"협업명"}
          category={"협업 카테고리"}
          progressState={AGREEMENTS_PROGRESS_STATE.PENDING}
          participantThumbnailUrls={[""]}
          participantCount={6}
          onClick={() => {}}
        />
      </div>

      {/* 완료된 협업 목록 */}
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900">
        진행했던 협업
      </p>
      <div className="flex flex-col gap-2 px-4 pt-3 pb-5">
        <CollaborationHistoryCard
          thumbnailUrl={"https://placehold.co/300x200/png"}
          title={"협업명"}
          participantCount={8}
          onClick={() => {}}
        />
      </div>
    </div>
  );
}
