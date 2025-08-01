"use client";

import Location from "@icons/16/location.svg";
import User from "@icons/16/user.svg";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  CollaborationOverviewTab,
  CollaborationReviewTab,
} from "@/views/collaboration";
import Header from "@/widgets/header/ui/Header";
import {
  AGREEMENTS_PROGRESS_STATE_META,
  GetAgreementsUniqueData,
} from "@/entities/collaboration";
import { Button, Thumbnail, TabList, Tag } from "@/shared";

interface Props {
  initialData: GetAgreementsUniqueData;
}

export default function CollaborationDetailPage({ initialData }: Props) {
  const router = useRouter();

  const collaboration = initialData;

  console.log("collaboration===", collaboration);

  const [selectedTab, setSelectedTab] = useState(0); // 탭 인덱스
  const [isScrolled, setIsScrolled] = useState(false); // 스크롤 여부 - 헤더 변경을 위함
  const nameRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="h-screen overflow-auto w-full bg-gray-100 pb-24">
      {/* 헤더 */}
      <div className="fixed top-0 left-0 right-0 z-20">
        <Header
          variant="storeDetail"
          storeName={isScrolled ? "협업 상세" : ""}
          className={isScrolled ? "bg-gray-100 px-2" : "px-2"}
          onBackClick={() => {
            router.back();
          }}
          onHeartClick={() => {}}
          onShareClick={() => {}}
        />
      </div>

      {/* 상단 이미지 */}
      <div className="w-full max-w-md mx-auto">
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
              AGREEMENTS_PROGRESS_STATE_META[collaboration.progressState].color
            }
          >
            {AGREEMENTS_PROGRESS_STATE_META[collaboration.progressState].label}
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
          <span className="flex items-center gap-[0.18rem]">
            <Location />
            <span>{collaboration?.requestStore.address}</span>
          </span>
          <span className="text-gray-400"> · </span>
          <span className="flex items-center gap-[0.18rem]">
            <User className="text-gray-500" />
            <span>
              {collaboration.agreementsParticipant.length}/
              {collaboration.participantCount}
            </span>
          </span>
        </p>
      </div>

      {/* 탭 */}
      {collaboration?.progressState === "COMPLETED" ? (
        <>
          <TabList
            tabs={["협업 한마디", "정보"]}
            selected={selectedTab}
            onChange={(index) => setSelectedTab(index)}
          />
          {/* 탭 - 협업 한마디 */}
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

      {/* 협업 추천 */}
      <div className="flex flex-col px-4 pt-5 pb-7 gap-7 border-b border-gray-300">
        <p className="text-title text-gray-900 font-bold py-1">여긴 어때요?</p>
      </div>

      {/* 하단 고정 버튼 */}
      {collaboration?.progressState === "RECRUITING" && (
        <div className="flex gap-2 fixed w-full bottom-0 left-0 px-4 py-2 z-10 bg-gray-100 border-t border-gray-300">
          <Button variant="secondary" size="lg" onClick={() => {}}>
            채팅하기
          </Button>
          <Button variant="primary" size="lg" onClick={() => {}}>
            신청하기
          </Button>
        </div>
      )}
      {collaboration?.progressState === "STARTING" && (
        <div className="fixed w-full bottom-0 left-0 px-4 py-2 z-10 bg-gray-100 border-t border-gray-300">
          <Button
            variant="primary"
            size="lg"
            isDisabled
            isRounded
            onClick={() => {}}
          >
            이미 진행 중인 협업이에요
          </Button>
        </div>
      )}
      {collaboration?.progressState === "COMPLETED" && (
        <div className="fixed w-full bottom-0 left-0 px-4 py-2 z-10 bg-gray-100 border-t border-gray-300">
          <Button variant="secondary" size="lg" isRounded onClick={() => {}}>
            재진행 요청하기
          </Button>
        </div>
      )}
    </div>
  );
}
