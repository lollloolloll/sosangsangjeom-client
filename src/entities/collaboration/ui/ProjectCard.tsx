import Thumbnail from "@/shared/ui/Thumbnail";
import Tag from "@/shared/ui/Tag";
import FavoriteButton from "@/shared/ui/button/FavoriteButton";
import  Button  from "@/shared/ui/button/Button";
import { ParticipantAvatars } from "@/shared/ui/ParticipantAvatars";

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
     <div className="flex h-[160px] items-start gap-2 overflow-x-auto scrollbar-hide w-full min-w-0">
        {store_thumbnailUrls.map((url, index) => (
          // 각 썸네일 래퍼: 크기 지정, 둥근 모서리, overflow-hidden 추가
          <div
            key={`${url}-${index}`}
            className="flex-shrink-0 w-[160px] h-[160px] rounded-md overflow-hidden" // 크기 및 스타일 지정
          >
            <Thumbnail
              src={url}
              alt={storename || `Store Thumbnail ${index + 1}`}
              fullWidth={true} // fullWidth 사용
              aspectRatio="1/1" // 1:1 비율 지정
            />
          </div>
        ))}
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
        <div className="flex gap-1 flex-wrap text-sm text-gray-800">
        {category.map((catName,index)=>(
          <span key={index}>{catName}{index<category.length-1?'·':''} </span>
        ))}
        </div>
     {/* 참여자 정보 영역 - participant_thumbnailUrls (Tailwind 직접 사용) */}
     <ParticipantAvatars
  thumbnailUrls={participant_thumbnailUrls}
  totalCount={participant}
/>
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

