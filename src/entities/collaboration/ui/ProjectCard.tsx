import Thumbnail from "@/shared/ui/Thumbnail";
import Tag from "@/shared/ui/Tag";
import FavoriteButton from "@/shared/ui/button/FavoriteButton";
import  Button  from "@/shared/ui/button/Button";
import Image from "next/image";

type TagColor="gray"|"green"|"red";

const tagColorMap:{[key:string]:TagColor}={
  "모집중":"green",
  "공동할인":"red",
  "신규":"green",
};
interface IProjectCardProps {
  store_thumbnailUrls?: string[];
  participant_thumbnailUrls?: string[];
  tag?:string[];
  category?: string[];
  storename?: string;
  title: string;
  description: string;
  liked: boolean;
  participant: number;
  onLikeToggle: () => void;
}

export default function ProjectCard({
  store_thumbnailUrls=[],
  participant_thumbnailUrls=[],
  tag=[],
  category=[],
  storename,
  title,
  description,
  liked,
  participant,
  onLikeToggle
}: IProjectCardProps) {
  return (
    <div className="w-full flex flex-col gap-5 p-4 pb-6">
      {/* 썸네일 이미지 영역 */}
      <div className="flex gap-2">
       {store_thumbnailUrls.map((url, index)=>(
        <Thumbnail
        key={index}
        src={url}
        alt={storename}
        width={80}
        height={80}
        />
       ))
      }
       
      </div>

      {/* 태그 영역 */}
      <div className="flex gap-1 flex-wrap">
        {tag.map((tagName, index) => {
          // 매핑 객체에서 색상 조회, 없으면 기본값 'gray' 사용
          const color = tagColorMap[tagName] || "gray";

          return (
            <Tag
              key={index} // 태그 이름 포함하여 좀 더 고유하게 (선택적)
              variant="default" // variant도 동적으로 바꿀 수 있음
              color={color} // 동적으로 색상 설정
            >
              {tagName}
            </Tag>
          );
        })}
      </div>

      {/* 컨텐츠 영역 */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">{title}</h2>

          <FavoriteButton isSelected={liked} onToggle={onLikeToggle} />
        </div>
        <p className="text-sm text-gray-600">{description}</p>
      {/* 카테고리 영역 - category */}
        <div className="flex gap-1 flex-wrap text-sm text-gray-600">
        {category.map((catName,index)=>(
          <span key={index}>{catName}{index<category.length-1?'·':''} </span>
        ))}
        </div>
     {/* 참여자 정보 영역 - participant_thumbnailUrls (Tailwind 직접 사용) */}
     <div className="flex items-center gap-1 text-sm text-gray-600">
          {participant_thumbnailUrls.length > 0 && (
            <div className="flex -space-x-2 mr-1">
              {participant_thumbnailUrls.slice(0, 3).map((url, index) => (
                // --- Tailwind CSS를 직접 사용하여 img 태그 스타일링 ---
                <Image
                  key={`participant-thumb-${index}`}
                  src={url}
                  alt={`참여자 ${index + 1}`}
                  // Tailwind 클래스로 크기, 모양, 테두리 등 스타일 지정
                  className="w-6 h-6 rounded-full object-cover border-2 border-white"
                  // 이미지 로딩 실패 시 대체 스타일 (간단 예시: 배경색 + 숨김)
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.classList.add('bg-gray-300'); // 배경색 추가
                    target.src = ''; // 빈 src로 두거나 대체 이미지 경로 설정
                    // 혹은 완전히 숨기려면 target.style.display = 'none';
                  }}
                />
              ))}
              {/* 참여자가 3명 초과일 경우 +N 표시 (선택사항) */}
              {participant_thumbnailUrls.length > 3 && (
                <div
                  // Tailwind 클래스로 스타일 지정
                  className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-semibold text-gray-600 z-10"
                >
                  +{participant_thumbnailUrls.length - 3}
                </div>
              )}
            </div>
          )}
          <span>+{participant}명</span>
        </div>
      </div>

      {/* 신청하기 버튼 */}
     
      <Button
        variant="primary" // 기본 버튼 스타일을 primary로 설정
        size="lg" // lg 크기로 설정
        onClick={() => { /* 버튼 클릭 시 동작 */ }}
        className="w-full py-4 text-lg font-medium text-center bg-green-50 text-white rounded-lg"
      >
        신청하기
      </Button>

      
    </div>
  );
}

