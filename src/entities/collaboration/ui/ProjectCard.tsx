import Thumbnail from "@/shared/ui/Thumbnail";
import Tag from "@/shared/ui/Tag";
import FavoriteButton from "@/shared/ui/button/FavoriteButton";
import  Button  from "@/shared/ui/button/Button";
interface ProjectCardProps {
  store_thumbnailUrl?: string;
  participant_thumbnailUrl?: string;
  storename: string;
  title: string;
  description: string;
  category: string;
  liked: boolean;
  participant: number;
  onLikeToggle: () => void;
}

export default function ProjectCard({
  store_thumbnailUrl,
  participant_thumbnailUrl,
  storename,
  title,
  description,
  category,
  liked,
  participant,
  onLikeToggle
}: ProjectCardProps) {
  return (
    <div className="w-full flex flex-col gap-5 p-4 pb-6">
      {/* 썸네일 이미지 영역 */}
      <div className="flex gap-2">
        <Thumbnail src={store_thumbnailUrl} alt={storename} width={80} height={80} />
        <Thumbnail src={participant_thumbnailUrl} alt="참여 상점" width={80} height={80} />
      </div>

      {/* 태그 영역 */}
      <div className="flex gap-1">
        <Tag variant="default" color="green">모집중</Tag>
        <Tag variant="default" color="red">공동할인</Tag>
      </div>

      {/* 컨텐츠 영역 */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-medium text-gray-900 font-bold">{storename}</h3>
          <FavoriteButton isSelected={liked} onToggle={onLikeToggle} />
        </div>
        <p className="text-base text-gray-900">{title}</p>
        <p className="text-sm text-gray-600">{description}</p>
        <p className="text-sm text-gray-600">
          {category} · {participant}명 참여중
        </p>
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

