"use client";

import {
  AGREEMENTS_PROGRESS_STATE,
  CollaborationHistoryCard,
  CollaborationListItem,
} from "@/entities/collaboration";
import { useStoreDetailStore } from "@/entities/store";
import { DraggableContainer } from "@/shared";

export default function StoreCollaborationTab() {
  const { agreements } = useStoreDetailStore();

  // 진행 중인 소상팩 (모집 중 또는 진행 중)
  const ongoingAgreements = (agreements ?? []).filter(
    (a) =>
      a.progressState === AGREEMENTS_PROGRESS_STATE.RECRUITING ||
      a.progressState === AGREEMENTS_PROGRESS_STATE.STARTING
  );

  // 완료된 소상팩
  const completedAgreements = (agreements ?? []).filter(
    (a) => a.progressState === AGREEMENTS_PROGRESS_STATE.COMPLETED
  );

  return (
    <div className="w-full bg-gray-100">
      {/* 참여 중인 소상팩 */}
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900">
        참여 중인 소상팩
      </p>
      <div className="flex flex-col gap-2">
        {ongoingAgreements.map((agreement) => (
          <CollaborationListItem
            key={agreement.id}
            thumbnailUrl={agreement.images[0]}
            title={agreement.title}
            category={agreement.agreementsCategory?.value}
            progressState={agreement.progressState}
            participantThumbnailUrls={agreement.agreementsParticipant.map(
              (p) =>
                p.participantStore.thumbnail || "https://placehold.co/40x40"
            )}
            participantCount={agreement.agreementsParticipant.length}
            onClick={() => {}}
          />
        ))}
        {ongoingAgreements.length === 0 && (
          <p className="px-4 py-4 text-sm text-gray-700">
            진행중인 소상팩이 없습니다.
          </p>
        )}
      </div>

      {/* 완료된 소상팩 */}
      <div className="flex justify-between items-center">
        <p className="pl-4 pt-5 pb-3 text-title font-bold text-gray-900">
          진행했던 소상팩
        </p>
        {completedAgreements.length > 3 && (
          <button
            className="px-4 pt-5 pb-3 text-subheadline text-gray-700"
            onClick={() => {}}
          >
            더보기
          </button>
        )}
      </div>

      <div className="flex flex-col gap-2 px-4 pt-3 pb-5">
        <DraggableContainer className="flex flex-row gap-2">
          {completedAgreements.slice(0, 3).map((agreement) => (
            <CollaborationHistoryCard
              key={agreement.id}
              thumbnailUrl={agreement.images[0]}
              title={agreement.title}
              participantCount={agreement.participantCount}
              onClick={() => {}}
            />
          ))}
        </DraggableContainer>
        {completedAgreements.length === 0 && (
          <p className="text-sm text-gray-700">완료된 소상팩이 없습니다.</p>
        )}
      </div>
    </div>
  );
}
