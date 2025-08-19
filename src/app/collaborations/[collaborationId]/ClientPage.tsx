"use client";

import Location from "@icons/16/location.svg";
import User from "@icons/16/user.svg";
import { useRouter } from "next/navigation";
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
import toast from "react-hot-toast";
import { Button, Thumbnail, TabList, Tag } from "@/shared";
import { useUserStore } from "@/entities/user";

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
  const { user, isLoading } = useUserStore();

  const [collaboration, setCollaboration] =
    useState<CollaborationDetailWithLike>(() => ({
      ...initialData,
      isLiked: likedIds.has(initialData.id),
    }));
  const [selectedTab, setSelectedTab] = useState(0); // 탭 인덱스
  const [isScrolled, setIsScrolled] = useState(false); // 스크롤 상태 추가
  const nameRef = useRef<HTMLDivElement>(null);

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

  const handleApplyClick = () => {
    if (isLoading) {
      toast.error("사용자 정보를 불러오는 중입니다. 잠시 후 다시 시도해주세요.");
      return;
    }

    if (!user) {
      toast.error("로그인이 필요한 서비스예요. 로그인 후 다시 시도해 주세요.");
      router.replace("/login");
      return;
    }

    if (!user.store || user.store.length === 0) {
      toast("소상팩을 신청하려면 상점 등록이 필요해요!", { icon: "🏪" });
      router.replace("/signup"); // 또는 '/shop/register'
      return;
    }

    router.push(`/collaborations/${collaboration.id}/apply`);
  };

  return (
    <div className="h-screen flex flex-col w-full bg-gray-100">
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
      <div className="flex-1 overflow-auto scrollbar-hidden">
        {/* 상단 이미지 */}
        <div className="w-full mx-auto">
          <Thumbnail
            src={initialData.images[0]}
            alt={collaboration.title}
            fullWidth
            aspectRatio="16/9"
          />
        </div>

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
          <p className="text-body text-gray-700">{collaboration.contentHtml}</p>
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
        <div className="flex flex-col px-4 pt-5 pb-7 gap-3 border-b border-gray-300">
          <p className="text-title text-gray-900 font-bold py-1">
            여긴 어때요?
          </p>
          <div className="flex gap-4 overflow-x-auto scrollbar-hidden pb-2">
            {recommendedData && recommendedData.length > 0 ? (
              recommendedData.map((rec) => (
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
              ))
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
        {/*
          mx-auto, max-w-[420px]: PC에서 중앙 정렬을 위한 컨테이너 (Navbar와 동일하게 조정)
          bg-gray-100, border-t, border-gray-300: 기존 스타일 유지
        */}
        <div className="mx-auto max-w-none md:max-w-[420px] bg-gray-100 border-t border-gray-300">
          {collaboration?.progressState === "RECRUITING" && (
            <div className="flex gap-2 px-4 py-2">
              <Button
                variant="primary"
                size="lg"
                onClick={handleApplyClick}
              >
                신청하기
              </Button>
            </div>
          )}
          {collaboration?.progressState === "STARTING" && (
            <div className="px-4 py-2">
              <Button
                variant="primary"
                size="lg"
                isDisabled
                onClick={() => {}}
              >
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
