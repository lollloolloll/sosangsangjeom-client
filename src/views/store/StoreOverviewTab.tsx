"use client";

import Arrow from "@icons/16/arrow-right.svg";
import Location from "@icons/16/location.svg";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ReviewCard } from "@/entities/review";
import { useStoreDetailStore } from "@/entities/store";
import {
  AGREEMENTS_PROGRESS_STATE,
  CollaborationListItem,
  getAgreementsReviewsRequests,
  getAgreementsStoreRequests,
} from "@/entities/collaboration";
import { copyToClipboard, DraggableContainer, getRelativeDate } from "@/shared";

interface Props {
  onClickAgreementMore?: () => void;
  onClickReviewMore?: () => void;
}

export default function StoreOverviewTab({
  onClickAgreementMore,
  onClickReviewMore,
}: Props) {
  const router = useRouter();

  const { store, agreements, setAgreements, reviews, setReviews } =
    useStoreDetailStore();

  // 소상팩, 리뷰 정보를 최초 1회만 fetch
  useEffect(() => {
    if (!store || agreements || reviews) return;

    if (!agreements) {
      getAgreementsStoreRequests({
        storeId: store.id,
        page: 1,
        take: 10,
        progressState: AGREEMENTS_PROGRESS_STATE.STARTING,
      }).then((res) => setAgreements(res.data));
    }

    if (!reviews) {
      getAgreementsReviewsRequests({
        targetStoreId: store.id,
        page: 1,
        take: 10,
      }).then((res) => setReviews(res.data));
    }
  }, [store, agreements, reviews, setAgreements, setReviews]);

  if (!store) return null;

  const externalLinks: { label: string; href: string }[] = [
    store.instagramLink
      ? { label: "인스타그램", href: store.instagramLink }
      : null,
    store.naverPlaceLink
      ? { label: "네이버지도", href: store.naverPlaceLink }
      : null,
    store.homepageLink ? { label: "홈페이지", href: store.homepageLink } : null,
    store.naverBlogLink ? { label: "블로그", href: store.naverBlogLink } : null,
  ].filter((link): link is { label: string; href: string } => Boolean(link));

  return (
    <div className="w-full bg-white">
      {/* 기본 정보 */}
      <div className="flex flex-col gap-2 px-4 py-6 text-body text-gray-700 border-b border-gray-300">
        {/* 주소 */}
        {store.address && (
          <p className="flex gap-3 items-center">
            <Location />
            <span>{store.address}</span>
            <span
              className="text-callout text-gray-500 underline"
              onClick={() =>
                copyToClipboard(store.address ? store.address : "주소")
              }
            >
              복사
            </span>
          </p>
        )}
        {/* 영업시간 */}
        {store.businessHours && (
          <p className="flex gap-3 items-center">
            <Location />
            <span>{store.businessHours}</span>
          </p>
        )}
        {/* 전화번호 */}
        {store.phone && (
          <p className="flex gap-3 items-center">
            <Location />
            <span>{store.phone}</span>
          </p>
        )}
        {/* 링크 */}
        <div className="flex gap-[0.125rem] text-body text-gray-500 flex-wrap">
          {externalLinks.map((link, index) => (
            <div key={link.href} className="flex items-center gap-[0.125rem]">
              {index > 0 && <span className="text-gray-400">·</span>}
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {link.label}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* 소개 */}
      <p className="px-4 mt-5 mb-3 text-title font-bold text-gray-900">소개</p>
      <p className="line-clamp-3 px-4 mt-4 mb-8 text-body text-gray-600">
        {store.content}
      </p>

      {/* 진행 중인 소상팩 목록 - 3개까지만 보여줌 */}
      <p className="px-4 pt-5 pb-3 text-title font-bold text-gray-900 border-t border-gray-300">
        진행 중인 소상팩
      </p>
      {(agreements ?? []).length > 0 ? (
        <div className="flex flex-col gap-2">
          <DraggableContainer className="px-4 flex gap-2">
            {agreements?.slice(0, 3).map((agreement, index) => (
              <CollaborationListItem
                key={`${agreement.requestStore.id}-${index}`}
                thumbnailUrl={agreement.images[0]}
                title={agreement.title}
                category={agreement.agreementsCategory?.value}
                progressState={agreement.progressState}
                participantThumbnailUrls={agreement.agreementsParticipant.map(
                  (p) =>
                    p.participantStore.thumbnail || "https://placehold.co/40x40"
                )}
                participantCount={agreement.agreementsParticipant.length}
                onClick={() => {
                  router.push(`/agreements/${agreement.id}`);
                }}
              />
            ))}
          </DraggableContainer>
        </div>
      ) : (
        <p className="px-4 py-4 text-sm text-gray-700">
          진행중인 소상팩이 없습니다.
        </p>
      )}
      {(agreements ?? []).length > 3 && (
        <button
          className="w-full flex flex-row items-center justify-center gap-1 p-4 pb-6 text-callout font-bold text-gray-500 border-b border-gray-300"
          onClick={onClickAgreementMore}
        >
          소상팩 더보기
          <Arrow className="-rotate-90" />
        </button>
      )}

      {/* 후기 */}
      <p className="px-4 mt-5 mb-3 text-title font-bold text-gray-900">후기</p>
      {(reviews ?? []).length > 0 ? (
        <>
          {reviews?.slice(0, 3).map((review) => (
            <ReviewCard
              key={review.id}
              name={review.writeStore.name}
              rating={review.score}
              content={review.value}
              date={getRelativeDate(review.createdAt)}
            />
          ))}

          {(reviews ?? []).length > 3 && (
            <button
              onClick={onClickReviewMore}
              className="w-full flex flex-row items-center justify-center gap-1 p-4 pb-6 text-callout font-bold text-gray-500 border-b border-gray-300"
            >
              후기 더보기
              <Arrow className="-rotate-90" />
            </button>
          )}
        </>
      ) : (
        <p className="px-4 py-4 text-sm text-gray-700">
          작성된 후기가 없습니다.
        </p>
      )}
    </div>
  );
}
