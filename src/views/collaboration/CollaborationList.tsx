"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CollaborationCard,
  useInfiniteCollaborationRequests,
  AGREEMENTS_PROGRESS_STATE,
  CollaborationFilters,
  deleteAgreementsLikes,
  postAgreementsLikes,
  GetAgreementsData,
} from "@/entities/collaboration";

interface CollaborationListProps {
  filters: CollaborationFilters;
}

type CollaborationWithLike = GetAgreementsData & {
  isLiked: boolean;
};

export function CollaborationList({ filters }: CollaborationListProps) {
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
  const [isLiking, setIsLiking] = useState(false);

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
    if (isLiking) return;

    setIsLiking(true);
    try {
      if (currentLikedStatus) {
        await deleteAgreementsLikes({ agreementsId: collaborationId });
      } else {
        await postAgreementsLikes({ agreementsId: collaborationId });
      }

      setCollaborations((prev) =>
        prev.map((collab) =>
          collab.id === collaborationId
            ? { ...collab, isLiked: !collab.isLiked }
            : collab
        )
      );
    } catch (error) {
      console.error("좋아요 처리 중 오류가 발생했습니다.", error);
      alert("요청 처리 중 오류가 발생했습니다. 다시 시도해주세요.");
      // 여기서 원래 상태로 되돌리는 로직을 추가할 수도 있습니다.
    } finally {
      setIsLiking(false);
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
          <p className="text-body text-gray-700">조건에 맞는 협업이 없어요.</p>
        </div>
      )}

      {/* 7. 렌더링 시 'data'가 아닌 내부 상태 'collaborations'를 사용합니다. */}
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
                    // 8. 가공된 isLiked 상태를 props로 전달합니다.
                    liked={item.isLiked}
                    participant={item.agreementsParticipant.length}
                    review={item.agreementsReview.map((review) => review.value)}
                    // 9. 핸들러에 올바른 ID와 현재 좋아요 상태를 전달합니다.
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
