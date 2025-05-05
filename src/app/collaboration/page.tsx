"use client";

import Collaboration from "@icons/gnb/collaboration.svg";
import Alert from "@icons/gnb/alert.svg";
import Profile from "@icons/gnb/profile.svg";
import { useInfiniteCollaborationRequests } from "@/entities/collaboration";
import ProjectCard from "@/entities/collaboration/ui/CollaborationCard";
import React from "react";
export default function CollaborationPage() {
  const{data,isLoading,triggerRef,scrollContainerRef}=
  useInfiniteCollaborationRequests();
  return (
    <div className="flex flex-col h-screen"> {/* div 사용 및 높이 지정 */}
    <nav className="flex w-full h-[3.5rem] pl-4 pr-2 justify-between items-center shrink-0">
      <div className="left-content flex items-center">
        <Collaboration className="text-green-600 mr-1" />
        <p className="w-[8.9375rem]    /* 143px */
           h-[2rem]           /* 32px */
           text-[1.25rem]     /* 20px */
           leading-[2rem]     /* 32px */
           font-bold
           text-center
           align-middle
           tracking-[-0.01875rem] /* -0.3px */
           font-[NPS_font]
           [font-variant-numeric:lining-nums_proportional-nums]
           text-Chateau-Green-400"
           >우리동네 협업</p>
      </div>
      
      {/* 임시로 만든 아이콘... */}
      <div className="right-content flex items-center gap-2">
        <Alert className="text-red-600 w-6 h-6" />
        <Profile className="text-blue-600 w-6 h-6" />
      </div>
    </nav>

   {/* 메인 컨텐츠 영역 (스크롤 가능) */}
   <div
        ref={scrollContainerRef} // 스크롤 컨테이너 ref 연결
        className="flex-grow overflow-y-auto p-4" // 남은 공간 채우고 스크롤 적용
      >
        {/* 프로젝트 카드 목록 */}
        <div className="grid grid-cols-1"> {/* gap-6 제거 또는 조절 고려 */}
          {data.map((item, index) => ( // .map 콜백 시작 (괄호 열림)
            // 1. React.Fragment 로 <ProjectCard>와 조건부 <hr>를 "하나로" 묶어줍니다.
            // 2. key prop은 가장 바깥쪽 요소인 Fragment 에 적용합니다.
            <React.Fragment key={item.id}>
              <ProjectCard
                // key prop은 여기서 제거!
                storeThumbnailUrls={item.images}
                participantThumbnailUrls={item.participantThumbnailUrls}
                tag={item.tag}
                category={[item.serviceType]}
                storename={item.storename}
                region={item.region}
                title={item.title}
                description={item.content}
                liked={false}
                participant={item.participantCount}
                onLikeToggle={() => {}}
              />
              {/* 조건부 렌더링: 마지막 아이템이 아닐 때만 hr 렌더링 */}
              {index < data.length - 1 && (
                <hr className="my-6 border-t border-[#9B9B9B]" />
              )}
            </React.Fragment> // <--- Fragment가 여기서 끝나면서 하나의 단위가 됨
          ))} {/* .map 콜백 끝 (괄호 닫힘) */}
        </div>
        <div ref={triggerRef} className="h-10 flex justify-center items-center">
          {isLoading && <p>불러오는 중...</p>}
        </div>
        <hr/>
    </div>
    </div>
  );
}
