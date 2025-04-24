import Thumbnail from "@/shared/ui/Thumbnail";
import Tag from "@/shared/ui/Tag";
import FavoriteButton from "@/shared/ui/button/FavoriteButton";
import  Button  from "@/shared/ui/button/Button";
interface IProjectCardProps {
  store_thumbnailUrls?: string[];
  participant_thumbnailUrls?: string[];
  tag?:string[];
  category?: string[];

  storename: string;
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
        {tag.map((tagName,index)=>(
          <Tag 
          key={index}
          variant="default"
          color="green" 
          >{tagName}</Tag>
        
        ))}

      </div>

      {/* 컨텐츠 영역 */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-medium text-gray-900 font-bold">{storename}</h3>
          <FavoriteButton isSelected={liked} onToggle={onLikeToggle} />
        </div>
        <p className="text-base text-gray-900">{title}</p>
        <p className="text-sm text-gray-600">{description}</p>
      {/* 카테고리 영역 - category */}
        <div className="flex gap-1 flex-wrap text-sm text-gray-600">
        {category.map((catName,index)=>(
          <span key={index}>{catName}{index<category.length-1?'·':''} </span>
        ))}
        </div>
      {/* 참여자 정보 영역 -participant_thumbnailUrls */}
      <div className="flex items-center gap-1 text-sm text-gray-600">
          {participant_thumbnailUrls.length > 0 && ( // 참여자 썸네일이 있을 때만 렌더링
            <div className="flex -space-x-2 mr-1"> {/* 썸네일 겹치게 표시 */}
              {participant_thumbnailUrls.slice(0, 3).map((url, index) => ( // 최대 3개만 표시 (예시)
                <Thumbnail
                  key={`participant-thumb-${index}`}
                  src={url}
                  alt={`참여자 ${index + 1}`}
                  width={24} // 작은 크기로 표시
                  height={24}
                />
              ))}
            </div>
          )}
          <span>{participant}명 참여중</span>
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

