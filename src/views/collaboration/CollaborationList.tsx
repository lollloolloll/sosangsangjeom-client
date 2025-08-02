"use client";
import React from "react";
import { useRouter } from "next/navigation";
import {
  CollaborationCard,
  useInfiniteCollaborationRequests,
  AGREEMENTS_PROGRESS_STATE,
  CollaborationFilters, // 훅에서 정의한 필터 타입
} from "@/entities/collaboration";

// 부모로부터 필터 값을 props로 받습니다.
interface CollaborationListProps {
  filters: CollaborationFilters;
}

export function CollaborationList({ filters }: CollaborationListProps) {
  const router = useRouter();

  // 이제 이 훅은 CollaborationList 컴포넌트의 생명주기를 따릅니다.
  // 이 컴포넌트가 리마운트되면 훅도 새로 실행됩니다.
  const { data, isLoading, isFetched, triggerRef, scrollContainerRef } =
    useInfiniteCollaborationRequests(filters);

  const isInitialLoading = isLoading && !isFetched;
  const isFetchingNextPage = isLoading && data.length > 0;
  const isEmpty = isFetched && data.length === 0;

  return (
    <div
      ref={scrollContainerRef}
      className="relative flex-grow overflow-y-auto"
    >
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
      {!isEmpty && (
        <>
          <div className="grid grid-cols-1">
            {data.map((item, index) =>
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
                    liked={false}
                    participant={item.agreementsParticipant.length}
                    review={item.agreementsReview.map((review) => review.value)}
                    onLikeToggle={() => {}}
                    onButtonClick={() => {
                      router.push(`/collaborations/${item.id}/apply`);
                    }}
                    onCardClick={() => {
                      router.push(`/collaborations/${item.id}`);
                    }}
                  />
                  {index < data.length - 1 && (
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
