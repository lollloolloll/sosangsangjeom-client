"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Header from "@/widgets/header/ui/Header";//widgets폴더는 index.ts폴더가 없음
import ChipList from "@/widgets/chipList/ui/ChipList";//widgets폴더는 index.ts폴더가 없음
import {
  CollaborationCard,
  useInfiniteCollaborationRequests,
} from "@/entities/collaboration";
import { FabButton, TabList } from "@/shared";


export default function CollaborationPage() {
  const router = useRouter();
  const { data, isLoading, triggerRef, scrollContainerRef } = useInfiniteCollaborationRequests();

    const[selectedTab,setSelectedTab]=useState("전체");

    // const stateToTabMap: { [key: string]: string[] } = {
    //   "전체": ["PENDING", "WATCHING", "STARTING", "END", "ACTIVE", "DISABLED"], // 모든 상태
    //   "모집중": ["PENDING", "ACTIVE"], // "PENDING" 또는 "ACTIVE"를 모집중으로 간주 (예시)
    //   "진행중": ["WATCHING", "STARTING"],    // 예시
    //   "완료": ["END","DISABLED"],                   
    // };
    type CollaborationState = "PENDING" | "WATCHING" | "STARTING" | "END" | "ACTIVE" | "DISABLED";

  return (
    
<div className="flex flex-col h-screen">
      <div className="px-4 flex items-center space-x-2">
        <Header
        variant="default"
        title="우리동네 협업"
        onSearchClick={()=>{}}
        onChatClick={()=>{}}
        />
      </div>
      <TabList
        tabs={["전체","모집중","진행중","완료"]}
        onChange={(index)=>setSelectedTab(["전체","모집중","진행중","완료"][index])}
      />
<div className="flex flex-col gap-4 p-4">
  <p className="text-title-l font-bold text-gray-900">
    {selectedTab}
    <span> 협업</span>
  </p>
  <div className="flex justify-between items-start gap-2"> 
          <div className="flex-1 min-w-0"> 
            <ChipList
              chipList={["공동할인", "공동매장", "공동체험"]}
              onChipClick={(chip) => console.log(chip)}
            />
          </div>
          <div className="ml-auto flex-shrink-0"> 
            <ChipList  //chiplist 드롭다운 레이아웃 개선 필요(클릭 이벤트 정상 작동 css수정 필요요) 
              dropdown={["최신순", "인기순"]}
              chipList={[]}
              onChipClick={() => {}}
              onDropdownItemClick={(dropdownItem) => console.log(dropdownItem)}
            />
          </div>
        </div>
</div>

      {/* 메인 컨텐츠 영역 (스크롤 가능) */}
      <div
        ref={scrollContainerRef} // 스크롤 컨테이너 ref 연결
        className="relative flex-grow overflow-y-auto p-4" // 남은 공간 채우고 스크롤 적용
      >
        {/* 프로젝트 카드 목록 */}
        <div className="grid grid-cols-1">
          {" "}
          {/* gap-6 제거 또는 조절 고려 */}
          {data.map(
            (
              item,
              index // .map 콜백 시작 (괄호 열림)
            ) => (
              // 1. React.Fragment 로 <ProjectCard>와 조건부 <hr>를 "하나로" 묶어줍니다.
              // 2. key prop은 가장 바깥쪽 요소인 Fragment 에 적용합니다.
              <React.Fragment key={item.id}>
                <CollaborationCard
                  // key prop은 여기서 제거!
                  storeThumbnailUrls={item.images}
                  participantThumbnailUrls={item.participantThumbnailUrls}
                  tag={item.tag}
                  state={item.state as CollaborationState}
                  category={[item.serviceType]}
                  storename={item.storename}
                  region={item.region}
                  title={item.title}
                  description={item.content}
                  liked={false}
                  participant={item.participantCount}
                  onLikeToggle={() => {}}
                  onButtonClick={() => {}}
                />
                {/* 조건부 렌더링: 마지막 아이템이 아닐 때만 hr 렌더링 */}
                {index < data.length - 1 && (
                    <div className="my-6 flex h-auto flex-col items-start justify-center self-stretch px-4"> {/* px-4는 16px 패딩 */}
                   
                    {/* "line" 요소 역할의 div */}
                    <div
                      className="h-px w-[328.164px] flex-shrink-0 bg-[#E7E7E7]"
                    >
                      {/* 내용 없음. 이 div 자체가 선.
                          전체 레이아웃 fix에 따라 px로 지정함함
                       */}
                    </div>
                  </div>
                )}
              </React.Fragment> // <--- Fragment가 여기서 끝나면서 하나의 단위가 됨
            )
          )}{" "}
          {/* .map 콜백 끝 (괄호 닫힘) */}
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
