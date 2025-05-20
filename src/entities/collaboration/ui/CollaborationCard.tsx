import {
  Thumbnail,
  Tag,
  FavoriteButton,
  Button,
  ParticipantAvatars,
} from "@/shared";

type TagColor = "gray" | "green" | "red";

const tagColorMap: { [key: string]: TagColor } = {
  모집중: "green",
  공동할인: "red",
  신규: "green",
};
type CollaborationState = "PENDING" | "WATCHING" | "STARTING" | "END" | "ACTIVE" | "DISABLED";

interface ICollaborationCardProps {
  storeThumbnailUrls?: string[];
  participantThumbnailUrls?: string[];
  tag?: string[];
  category?: string[];
  storename?: string;
  region: string;
  title: string;
  description: string;
  liked: boolean;
  participant: number;
  state:CollaborationState;
  onLikeToggle: () => void;
  onButtonClick: () => void;
}

export default function CollaborationCard({
  storeThumbnailUrls = [],
  participantThumbnailUrls = [],
  tag = [],
  state,
  category = [],
  storename = "",
  region,
  title,
  description,
  liked,
  participant,
  onLikeToggle,
  onButtonClick,
}: ICollaborationCardProps) {
  let buttonVariant: "primary" | "secondary" | "outline"="primary";

  let buttonText="신청하기";

  let isButtonDisabled: boolean = false;

  let showReviewSection: boolean = false;

  switch(state){
    case "PENDING":
    case "ACTIVE":
      buttonVariant="primary";
      buttonText="신청하기";
    break;
    case "STARTING":
    case "WATCHING":
      buttonVariant="primary";
      buttonText="이미 진행중인 협업이에요";
      isButtonDisabled=true;

      break;
    case "END":
    case "DISABLED":
      buttonVariant="secondary";
      buttonText="다시 오픈하길 원해요";
      showReviewSection=true;
      break;
    default:
      buttonVariant="secondary";
      buttonText="상태 확인 불가";
      break;
  }

  return (
<div className="w-[360px] min-h-[384px] flex flex-col  bg-white gap-5 pt-4 pr-4 pb-6 pl-4">  {/* 속성이 fix로 되어있기 때문에 px로 주었습니다 */}
  <div className="flex flex-col items-start gap-3 self-stretch">
      {/* 썸네일 이미지 영역 */}
      <div className="flex items-start gap-2 overflow-y-scroll scrollbar-hidden w-full min-w-0 ">
        {storeThumbnailUrls.map((url, index) => (
          <div key={`${url}-${index}`} className="flex-shrink-0 w-32 max-h-28">
            <Thumbnail
              src={url}
              alt={storename || `Store Thumbnail ${index + 1}`} 
              fullWidth
              aspectRatio="1/1"
            />
          </div>
        ))}
      </div>

    <div className="flex flex-col items-start gap-2 self-stretch w-full">
      {/* 태그 영역 */}
      <div className="flex items-center gap-2.5 self-stretch">
      <div className="flex gap-1 flex-wrap mb-2">
        {tag.map((tagName, index) => {
          // 매핑 객체에서 색상 조회, 없으면 기본값 'gray' 사용
          const color = tagColorMap[tagName] || "gray";

          return (
            <Tag key={index} variant="default" color={color}>
              {tagName}
            </Tag>
          );
        })}
      </div>
      </div>


      {/* 컨텐츠 영역 */}
      <div className="flex flex-col mb-5 w-full">
        <div className="flex flex-col gap-0.5 self-stretch w-full">
          <div className="flex items-center justify-between mb-[0.125rem] w-full">
          <h2 className="text-title-l font-bold text-gray-900 tracking-tight">
            {title}
          </h2>
          <FavoriteButton isSelected={liked} onToggle={onLikeToggle} />
          </div>
        <p className="text-callout text-gray-500 mb-3">{description}</p>
        </div>

        {/* 카테고리 영역 - category */}
      <div className="flex flex-col items-start gap-1 self-stretch">
        <div className="flex gap-0.5 flex-wrap  mb-1">
          <span className="text-callout text-gray-700">{region + " ·"}</span>
          {category.map((catName, index) => (
            <span  
            className="text-callout text-gray-700"
            key={index}>
              {catName}
              {index < category.length - 1 ? " ·" : ""}{" "}
            </span>
          ))}
        </div>

        {/* 참여자 정보 영역 */}
        <ParticipantAvatars
          thumbnailUrls={participantThumbnailUrls}
          totalCount={participant}
        />
      </div>
      </div>
     </div>
    </div>
    

      {/* --- 리뷰 섹션 추가 --- */}
      {showReviewSection && (
        <div className="my-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">협업 리뷰</h3>
          <p className="text-sm text-gray-600 text-callout">
            아직 작성된 리뷰가 없습니다. 이 협업에 대한 경험을 공유해주세요!
          </p>
         
        </div>
      )}
      {/* -------------------- */}
      {/* 신청하기 버튼 */}
      <Button 
        variant={buttonVariant} 
        size="lg"
        onClick={onButtonClick}
        isDisabled={isButtonDisabled}
        >
        {buttonText}
      </Button>
    </div>
  );
}
