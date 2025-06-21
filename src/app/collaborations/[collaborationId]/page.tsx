"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  CollaborationOverviewTab,
  CollaborationReviewTab,
} from "@/views/collaboration";
import Header from "@/widgets/header/ui/Header";
import {
  AGREEMENTS_PROGRESS_STATE_META,
  getAgreementUniqueRequests,
  GetAgreementsUniqueData,
} from "@/entities/collaboration";
import { Button, Thumbnail, TabList, Tag } from "@/shared";

export default function CollaborationDetailPage() {
  const { collaborationId } = useParams() as { collaborationId: string };
  const router = useRouter();

  const [collaboration, setCollaboration] = useState<GetAgreementsUniqueData>(); // 협업 정보
  const [selectedTab, setSelectedTab] = useState(0); // 탭 인덱스
  const [isScrolled, setIsScrolled] = useState(false); // 스크롤 여부 - 헤더 변경을 위함
  const nameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetch = async () => {
      const res = await getAgreementUniqueRequests({
        id: Number(collaborationId),
      });
      setCollaboration(res.data);
    };
    fetch();
  }, [collaborationId]);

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
          src={collaboration?.thumbnail}
          alt={collaboration?.title}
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
              collaboration?.state
                ? AGREEMENTS_PROGRESS_STATE_META[collaboration.state].color
                : "gray"
            }
          >
            {collaboration?.state
              ? AGREEMENTS_PROGRESS_STATE_META[collaboration.state].label
              : ""}
          </Tag>
        </div>
        <p className="text-title text-gray-900 font-bold py-1">
          {collaboration?.title}
        </p>
        <p className="text-body text-gray-700">{collaboration?.content}</p>
        <p className="text-callout text-gray-500 pt-1">
          {/* <span>{collaboration?.region}</span> */}
          {" · "}
          <span>2/{collaboration?.participantCount}</span>
        </p>
      </div>

      {/* 탭 */}
      <TabList
        tabs={["협업 한마디", "정보"]}
        onChange={(index) => setSelectedTab(index)}
      />

      {/* 탭 - 협업 한마디 */}
      {selectedTab === 0 && <CollaborationReviewTab />}

      {/* 탭 - 정보 */}
      {selectedTab === 1 && <CollaborationOverviewTab />}

      {/* 하단 고정 버튼 */}
      {collaboration?.state === "RECRUITING" && (
        <div className="flex gap-2 fixed w-full bottom-0 left-0 px-4 py-2 z-10 bg-gray-100 border-t border-gray-300">
          <Button variant="secondary" size="lg" onClick={() => {}}>
            채팅하기
          </Button>
          <Button variant="primary" size="lg" onClick={() => {}}>
            신청하기
          </Button>
        </div>
      )}
      {collaboration?.state === "STARTING" && (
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
      {collaboration?.state === "COMPLETED" && (
        <div className="fixed w-full bottom-0 left-0 px-4 py-2 z-10 bg-gray-100 border-t border-gray-300">
          <Button variant="secondary" size="lg" isRounded onClick={() => {}}>
            재진행 요청하기
          </Button>
        </div>
      )}
    </div>
  );
}
