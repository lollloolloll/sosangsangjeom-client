"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CollaborationCard,
  useInfiniteCollaborationRequests,
  AGREEMENTS_PROGRESS_STATE,
  CollaborationFilters,
  GetAgreementsData,
} from "@/entities/collaboration";
import { useLikeStore } from "@/entities/collaboration/model/likeStore";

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

  const { likedIds, fetchLikedIds, toggleLike, isToggling } = useLikeStore();

  const [collaborations, setCollaborations] = useState<CollaborationWithLike[]>(
    []
  );

  useEffect(() => {
    fetchLikedIds();
  }, [fetchLikedIds]);

  useEffect(() => {
    const processedData = fetchedData.map((item) => ({
      ...item,
      isLiked: likedIds.has(item.id),
    }));
    setCollaborations(processedData);
  }, [fetchedData, likedIds]);

  const handleLikeToggle = async (collaborationId: number) => {
    if (isToggling) return;
    await toggleLike(collaborationId);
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
                    onLikeToggle={() => handleLikeToggle(item.id)}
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
