"use client";

import Collaboration from "@icons/gnb/collaboration.svg";
import Alert from "@icons/gnb/alert.svg";
import Profile from "@icons/gnb/profile.svg";
import { useInfiniteCollaborationRequests } from "@/entities/collaboration";
import ProjectCard from "@/entities/collaboration/ui/CollaborationCard";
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
        <div className="grid grid-cols-1 gap-6"> {/* 카드 사이 간격 */}
          {data.map((item) => ( 
            <ProjectCard // ProjectCard 컴포넌트 사용 (주석에서 CollaborationCard라고 하셨지만, 실제 컴포넌트 이름 사용)
              key={item.id} // React 리스트 렌더링 시 필수적인 고유 key

              // 이미지 관련
              storeThumbnailUrls={item.images} // 목데이터의 images 배열 사용
              participantThumbnailUrls={item.participantThumbnailUrls} // 목데이터의 participantThumbnailUrls 사용

              // 태그 및 카테고리
              tag={item.tag} 
              category={[item.serviceType]} 

              // 텍스트 정보
              storename={item.storename} 
              region={item.region}       
              title={item.title}         
              description={item.content} 

              // 상태 및 상호작용
              liked={false} 
              participant={item.participantCount} // 목데이터의 participantCount 사용
              onLikeToggle={() => {}} // 페이지의 핸들러 함수와 연결 (id 전달)
            />
          ))}
        </div>

        {/* 무한 스크롤 트리거 & 로딩 표시 */}
        <div ref={triggerRef} className="h-10 flex justify-center items-center">
          {isLoading && <p>불러오는 중...</p>}
        </div>
    </div>
    </div>
  );
}
