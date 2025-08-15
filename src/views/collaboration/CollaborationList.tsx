"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CollaborationCard,
  useInfiniteCollaborationRequests,
  AGREEMENTS_PROGRESS_STATE,
  CollaborationFilters,
  GetAgreementsData,
  useCollaborationLike,
} from "@/entities/collaboration";

interface CollaborationListProps {
  filters: CollaborationFilters;
}

type CollaborationWithLike = GetAgreementsData & {
  isLiked: boolean;
};

export default function CollaborationList({ filters }: CollaborationListProps) {
  const router = useRouter();

  const {
    data: fetchedData,
    isLoading,
    isFetched,
    triggerRef,
    scrollContainerRef,
  } = useInfiniteCollaborationRequests(filters);

  const [collaborations, setCollaborations] = useState<CollaborationWithLike[]>(
    []
  );
  const { toggleLike, isLiking } = useCollaborationLike();

  useEffect(() => {
    const processedData = fetchedData.map((item) => ({
      ...item,
      isLiked: item.agreementsLike && item.agreementsLike.length > 0,
    }));
    setCollaborations(processedData);
  }, [fetchedData]);

  const handleLikeToggle = async (
    collaborationId: number,
    currentLikedStatus: boolean
  ) => {
    // API 호출 로직이 훅으로 대체됨
    if (isLiking) return; // 중복 클릭 방지
    const success = await toggleLike(collaborationId, currentLikedStatus);

    // UI 업데이트 로직은 그대로 유지 (API 호출 성공 시에만)
    if (success) {
      setCollaborations((prev) =>
        prev.map((collab) =>
          collab.id === collaborationId
            ? { ...collab, isLiked: !collab.isLiked }
            : collab
        )
      );
    }
  };

  const isInitialLoading = isLoading && !isFetched;
  const isFetchingNextPage = isLoading && collaborations.length > 0;
  const isEmpty = isFetched && collaborations.length === 0;

  return (
    <div
      ref={scrollContainerRef}
      className="relative flex-grow overflow-y-auto"
    >
      {/* 로딩 및 빈 상태 UI */}
      {isInitialLoading && (
        <div className="h-10 flex justify-center items-center">
          <p>불러오는 중...</p>
        </div>
      )}
      {isEmpty && (
        <div className="flex flex-col justify-center items-center h-64">
          <p className="text-body text-gray-700">
            조건에 맞는 소상팩이 없어요.
          </p>
        </div>
      )}

      {!isEmpty && (
        <>
          <div className="grid grid-cols-1">
            {collaborations.map((item, index) =>
              item.progressState !== AGREEMENTS_PROGRESS_STATE.PENDING ? (
                <React.Fragment key={item.id}>
                  <CollaborationCard
                    storeThumbnailUrls={item.images}
                    participantThumbnailUrls={item.agreementsParticipant?.map(
                      (p) => p.participantStore?.thumbnail
                    )}
                    state={item.progressState}
                    storeCategory={
                      item.agreementsCategory?.value
                        ? [item.agreementsCategory.value]
                        : undefined
                    }
                    storename={item.requestStore?.name}
                    region={item.requestStore?.address || ""}
                    collaborationType={item.agreementsType.value}
                    title={item.title}
                    description={item.contentHtml}
                    liked={item.isLiked}
                    participant={item.agreementsParticipant.length}
                    review={item.agreementsReview.map((review) => review.value)}
                    onLikeToggle={() => handleLikeToggle(item.id, item.isLiked)}
                    onButtonClick={() => {
                      router.push(`/collaborations/${item.id}/apply`);
                    }}
                    onCardClick={() => {
                      router.push(`/collaborations/${item.id}`);
                    }}
                  />
                  {index < collaborations.length - 1 && (
                    <div className="flex h-auto flex-col items-start justify-center self-stretch px-4">
                      <div className="h-px w-full flex-shrink-0 bg-[#E7E7E7]" />
                    </div>
                  )}
                </React.Fragment>
              ) : null
            )}
          </div>
          <div ref={triggerRef} className="h-10 w-full" />
          {isFetchingNextPage && (
            <div className="flex justify-center items-center p-4">
              <p>불러오는 중...</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
