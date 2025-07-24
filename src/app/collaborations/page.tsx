"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Header from "@/widgets/header/ui/Header";
import ChipList from "@/widgets/chipList/ui/ChipList";
import {
  AGREEMENTS_PROGRESS_STATE,
  CollaborationCard,
  useInfiniteCollaborationRequests,
} from "@/entities/collaboration";
import { FabButton, TabList } from "@/shared";

export default function CollaborationPage() {
  const router = useRouter();

  const [selectedTab, setSelectedTab] = useState("전체");

  const { data, isLoading, triggerRef, scrollContainerRef } =
    useInfiniteCollaborationRequests();

  return (
    <div className="flex flex-col h-screen">
      <div className="pl-4 pr-2 flex items-center space-x-2">
        <Header
          variant="default"
          title="우리동네 협업"
          onSearchClick={() => {}}
          onChatClick={() => {}}
        />
      </div>
      <TabList
        tabs={["전체", "모집중", "진행중", "완료"]}
        selected={["전체", "모집중", "진행중", "완료"].indexOf(selectedTab)}
        onChange={(index) =>
          setSelectedTab(["전체", "모집중", "진행중", "완료"][index])
        }
      />
      <div className="flex flex-col gap-4 px-4 py-4">
        <p className="text-title text-gray-900">
          {selectedTab}
          <span> 협업</span>
        </p>
        <div className="flex items-start gap-2 overflow-x-auto whitespace-nowrap">
          <div className="flex-shrink-0">
            <ChipList
              chipList={["공동할인", "공동매장", "공동체험"]}
              onChipClick={(chip) => console.log(chip)}
            />
          </div>
          <div className=" flex-shrink-0">
            <ChipList
              dropdown={["최신순", "인기순"]}
              chipList={[]}
              onChipClick={() => {
                console.log("드롭다운 칩클릭...!");
              }}
              onDropdownItemClick={(dropdownItem) => console.log(dropdownItem)}
            />
          </div>
        </div>
      </div>

      {/* 메인 컨텐츠 영역 (스크롤 가능) */}
      <div
        ref={scrollContainerRef} // 스크롤 컨테이너 ref 연결
        className="relative flex-grow overflow-y-auto " // 남은 공간 채우고 스크롤 적용
      >
        {/* 프로젝트 카드 목록 */}
        <div className="grid grid-cols-1">
          {data.map((item, index) =>
            item.progressState !== AGREEMENTS_PROGRESS_STATE.PENDING ? (
              <React.Fragment key={item.id}>
                <CollaborationCard
                  storeThumbnailUrls={[
                    "https://placehold.co/300x200/png",
                    "https://placehold.co/300x200/png",
                    "https://placehold.co/300x200/png",
                    "https://placehold.co/300x200/png",
                  ]}
                  participantThumbnailUrls={[
                    "https://placehold.co/300x200/png",
                    "https://placehold.co/300x200/png",
                    "https://placehold.co/300x200/png",
                    "https://placehold.co/300x200/png",
                  ]} // 임시 - 참여 상점 썸네일
                  state={item.progressState}
                  storeCategory={"협업 요청 유저 상점 카테고리"} // 임시
                  storename={"협업 요청 유저 상점 이름"} // 임시
                  region={"협업 요청 유저 지역"} // 임시
                  collaborationType={item.agreementsType.value}
                  title={item.title}
                  description={item.contentHtml}
                  liked={true}
                  participant={item.participantCount}
                  onLikeToggle={() => {}}
                  onButtonClick={() => {
                    router.push(`/collaborations/${item.id}/apply`);
                  }}
                  onCardClick={() => {
                    router.push(`/collaborations/${item.id}`);
                  }}
                />
                {/* 조건부 렌더링: 마지막 아이템이 아닐 때만 hr 렌더링 */}
                {index < data.length - 1 && (
                  <div className="flex h-auto flex-col items-start justify-center self-stretch px-4">
                    {" "}
                    {/* px-4는 16px 패딩 */}
                    {/* "line" 요소 역할의 div */}
                    <div className="h-px w-full flex-shrink-0 bg-[#E7E7E7]">
                      {/* 내용 없음. 이 div 자체가 선.*/}
                    </div>
                  </div>
                )}
              </React.Fragment>
            ) : null
          )}
        </div>

        <div ref={triggerRef} className="h-10 flex justify-center items-center">
          {isLoading && <p>불러오는 중...</p>}
        </div>
      </div>
      <div className="absolute bottom-24 right-4 z-30">
        <FabButton onClick={() => router.push("/collaborations/new")} />
      </div>
    </div>
  );
}
