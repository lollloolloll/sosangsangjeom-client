"use client";

import Location from "@icons/16/location.svg";
import User from "@icons/16/user.svg";
import { useRouter } from "next/navigation";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import {
  CollaborationOverviewTab,
  CollaborationReviewTab,
} from "@/views/collaboration";
import Header from "@/widgets/header/ui/Header";
import {
  AGREEMENTS_PROGRESS_STATE_META,
  AgreementsParticipant,
  CollaborationRecommendedCard,
  GetAgreementsRecommendData,
  GetAgreementsUniqueData,
  useLikeStore,
} from "@/entities/collaboration";
import {
  Button,
  Thumbnail,
  TabList,
  Tag,
  mobileCtaPadding,
  useSwipe,
  DraggableContainer,
} from "@/shared";

interface Props {
  initialData: GetAgreementsUniqueData;
  recommendedData: GetAgreementsRecommendData[];
}
type CollaborationDetailWithLike = GetAgreementsUniqueData & {
  isLiked: boolean;
};

export default function CollaborationDetailPage({
  initialData,
  recommendedData,
}: Props) {
  const router = useRouter();
  const { likedIds, fetchLikedIds, toggleLike, isToggling } = useLikeStore();

  const [collaboration, setCollaboration] =
    useState<CollaborationDetailWithLike>(() => ({
      ...initialData,
      isLiked: likedIds.has(initialData.id),
    }));
  const [selectedTab, setSelectedTab] = useState(0); // 탭 인덱스
  const [isScrolled, setIsScrolled] = useState(false); // 스크롤 상태 추가
  const nameRef = useRef<HTMLDivElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0); // 현재 이미지 인덱스
  const [isImageModalOpen, setIsImageModalOpen] = useState(false); // 이미지 모달 상태

  const images =
    initialData.images.length > 0
      ? initialData.images
      : [initialData.requestStore.thumbnail];

  const goNext = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goPrev = () => {
    setCurrentImageIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  const swipeHandlers = useSwipe(goPrev, goNext); // useSwipe(onSwipeLeft, onSwipeRight)

  console.log("collaboration===", collaboration);
  console.log("추천데이터===", recommendedData);

  useEffect(() => {
    fetchLikedIds();
  }, [fetchLikedIds]);

  useEffect(() => {
    setCollaboration((prev) => ({
      ...prev,
      isLiked: likedIds.has(prev.id),
    }));
  }, [likedIds, initialData.id]);

  // Scroll 감지
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting); // 이름이 안보이면 true
      },
      { threshold: 0.1 }
    );

    if (nameRef.current) observer.observe(nameRef.current);

    return () => observer.disconnect();
  }, []);

  const handleHeartClick = async () => {
    if (isToggling) return; // 중복 클릭 방지
    await toggleLike(collaboration.id);
  };

  return (
    <div
      className={`h-screen flex flex-col w-full bg-gray-100 ${mobileCtaPadding}`}
    >
      {/* 헤더 (이미지 위로 겹치게) */}
      <div className="relative z-30">
        <Header
          variant="agreementDetail"
          storeName={isScrolled ? "소상팩 상세" : ""}
          className="px-2 absolute top-0 inset-x-0"
          onBackClick={() => {
            router.back();
          }}
          onHeartClick={handleHeartClick}
          isLiked={collaboration.isLiked}
          onShareClick={() => {
            const shareUrl = window.location.href;
            navigator.clipboard
              .writeText(shareUrl)
              .then(() => {
                alert("링크가 클립보드에 복사되었습니다.");
              })
              .catch((err) => {
                console.error("클립보드 복사 실패:", err);
                alert("복사에 실패했습니다");
              });
          }}
        />
      </div>
      <div className="flex-1 overflow-auto scrollbar-hidden pb-6">
        {/* 상단 이미지 */}
        <div
          className="w-full mx-auto relative overflow-hidden cursor-pointer"
          {...swipeHandlers}
          onClick={(e) => {
            // 스와이프 동작 중에는 클릭 이벤트를 무시
            if (swipeHandlers.getHasSwiped()) {
              return;
            }

            // 이미지가 여러 개일 때만 위치 계산 로직 실행
            if (images.length > 1) {
              const target = e.currentTarget;
              const rect = target.getBoundingClientRect();
              const clickX = e.clientX - rect.left; // div 내의 클릭 x좌표
              const width = target.offsetWidth;

              // 양쪽 30% 영역을 클릭하면 이미지 넘기기 (0.3은 조절 가능)
              if (clickX < width * 0.3) {
                goPrev();
                return; // 모달이 열리지 않도록 여기서 함수 종료
              }
              if (clickX > width * 0.7) {
                goNext();
                return; // 모달이 열리지 않도록 여기서 함수 종료
              }
            }

            // 위의 조건에 해당하지 않으면 (가운데 클릭이거나 이미지가 하나일 때) 모달 열기
            setIsImageModalOpen(true);
          }}
        >
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
          >
            {images.map((image, idx) => (
              <div key={idx} className="flex-shrink-0 w-full">
                <Thumbnail
                  src={image}
                  alt={`${collaboration.title} 이미지 ${idx + 1}`}
                  fullWidth
                  aspectRatio="16/9"
                />
              </div>
            ))}
          </div>

          {/* 인디케이터는 그대로 유지, 좌/우 클릭을 위한 투명 div는 삭제 */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
              {images.map((_, idx) => (
                <span
                  key={idx}
                  className={`block w-2 h-2 rounded-full ${
                    currentImageIndex === idx ? "bg-white" : "bg-gray-400"
                  }`}
                ></span>
              ))}
            </div>
          )}
        </div>

        {/* 이미지 확대 모달 */}
        {isImageModalOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
            onClick={() => setIsImageModalOpen(false)}
          >
            <Image
              src={images[currentImageIndex] || ""}
              alt="Enlarged Image"
              className="max-w-full max-h-full object-contain"
              width={800}
              height={600}
              style={{ width: "auto", height: "auto" }}
            />
          </div>
        )}

        {/* 대표 정보 */}
        <div
          ref={nameRef}
          className="flex flex-col gap-1 p-4 border-b-[0.25rem] border-gray-200"
        >
          <div className="flex gap-1">
            <Tag
              variant="default"
              color={
                AGREEMENTS_PROGRESS_STATE_META[collaboration.progressState]
                  .color
              }
            >
              {
                AGREEMENTS_PROGRESS_STATE_META[collaboration.progressState]
                  .label
              }
            </Tag>
            <Tag variant="default" color="red">
              {collaboration.agreementsType.value}
            </Tag>
          </div>
          <p className="text-title text-gray-900 font-bold py-1">
            {collaboration.title}
          </p>
          <div
            className="text-body text-gray-700"
            dangerouslySetInnerHTML={{ __html: collaboration.contentHtml }}
          />
          <p className="text-callout text-gray-500 pt-1 flex gap-[0.125rem]">
            {[
              collaboration.requestStore.address && (
                <span className="flex items-center gap-[0.18rem]">
                  <Location />
                  <span>{collaboration.requestStore.address}</span>
                </span>
              ),
              collaboration.agreementsParticipant.length > 0 && (
                <span className="flex items-center gap-[0.18rem]">
                  <User />
                  <span>
                    {collaboration.agreementsParticipant.length}/
                    {collaboration.participantCount}
                  </span>
                </span>
              ),
            ]
              .filter(Boolean)
              .map((item, index, array) => (
                <React.Fragment key={index}>
                  {item}
                  {index < array.length - 1 && (
                    <span className="text-gray-400">·</span>
                  )}
                </React.Fragment>
              ))}
          </p>
        </div>

        {/* 탭 */}
        {collaboration?.progressState === "COMPLETED" ? (
          <>
            <TabList
              tabs={["소상팩 한마디", "정보"]}
              selected={selectedTab}
              onChange={(index) => setSelectedTab(index)}
            />
            {/* 탭 - 소상팩 한마디 */}
            {selectedTab === 0 && (
              <CollaborationReviewTab collaboration={collaboration} />
            )}

            {/* 탭 - 정보 */}
            {selectedTab === 1 && (
              <CollaborationOverviewTab collaboration={collaboration} />
            )}
          </>
        ) : (
          <CollaborationOverviewTab collaboration={collaboration} />
        )}

        {/* 소상팩 추천 */}
        <div className="flex flex-col px-4 pt-5 pb-7 gap-3  border-gray-300">
          <p className="text-title text-gray-900 font-bold py-1">
            여긴 어때요?
          </p>
          <div className="flex gap-4 overflow-x-auto scrollbar-hidden pb-4">
            {recommendedData && recommendedData.length > 0 ? (
              <DraggableContainer className="flex gap-4">
                {recommendedData.map((rec) => (
                  <CollaborationRecommendedCard
                    key={rec.id}
                    thumbnail={rec.images?.[0]}
                    title={rec.title}
                    requestStoreAddress={""} // API 응답에 주소 정보가 없으므로 임시 처리
                    requestStoreCategory={rec.agreementsCategory?.value || ""}
                    participantThumbnailUrls={
                      rec.agreementsParticipant
                        .map(
                          (p: AgreementsParticipant) =>
                            p.participantStore?.thumbnail
                        )
                        .filter(Boolean) as string[]
                    }
                    participantCount={rec.agreementsParticipant.length}
                    onClick={() => router.push(`/collaborations/${rec.id}`)}
                  />
                ))}
              </DraggableContainer>
            ) : (
              <p className="text-gray-500 text-callout">
                추천할 만한 다른 소상팩이 없어요.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 하단 고정 버튼 */}
      <div
        className="fixed bottom-0 left-0 right-0 z-10"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="mx-auto max-w-none md:max-w-[420px] bg-gray-100 border-t border-gray-300">
          {collaboration?.progressState === "RECRUITING" && (
            <div className="flex gap-2 px-4 py-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() =>
                  router.push(`/collaborations/${collaboration.id}/apply`)
                }
              >
                신청하기
              </Button>
            </div>
          )}
          {collaboration?.progressState === "STARTING" && (
            <div className="px-4 py-2">
              <Button variant="primary" size="lg" isDisabled onClick={() => {}}>
                이미 진행 중인 소상팩이에요
              </Button>
            </div>
          )}
          {collaboration?.progressState === "COMPLETED" && (
            <div className="px-4 py-2">
              <Button
                variant="secondary"
                size="lg"
                isDisabled
                onClick={() => {}}
              >
                재진행 요청하기
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
