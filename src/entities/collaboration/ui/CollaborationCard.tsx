import {
  Thumbnail,
  Tag,
  FavoriteButton,
  Button,
  ParticipantAvatars,
  DraggableContainer,
} from "@/shared";
import { AGREEMENTS_PROGRESS_STATE } from "../types";
import { AGREEMENTS_PROGRESS_STATE_META } from "../constants";
import Image from "next/image";
import Default_Thumb from "@images/collaboration_thumb.png";

interface ICollaborationCardProps {
  storeThumbnailUrls: string[];
  participantThumbnailUrls: (string | null | undefined)[];
  storeCategory?: string[];
  storename: string;
  region: string;
  collaborationType: string;
  title: string;
  description: string;
  liked: boolean;
  participant: number;
  state: AGREEMENTS_PROGRESS_STATE;
  review?: string[];
  onLikeToggle: () => void;
  onButtonClick: () => void;
  onCardClick: () => void;
}

export default function CollaborationCard({
  storeThumbnailUrls,
  participantThumbnailUrls,
  state,
  storeCategory,
  storename,
  region,
  collaborationType,
  title,
  description,
  liked,
  participant,
  review,
  onLikeToggle,
  onButtonClick,
  onCardClick,
}: ICollaborationCardProps) {
  let buttonVariant: "primary" | "secondary" | "outline" = "primary";
  let buttonText = "신청하기";
  let isButtonDisabled: boolean = false;
  let showReviewSection: boolean = false;

  const extractDistrict = (address: string): string => {
    // "서울 성동구 성수이로 112,1층" -> "성동구"
    const match = address.match(/([가-힣]+구)/);
    return match ? match[1] : address;
  };

  switch (state) {
    case "REOPENED":
    case "RECRUITING":
      buttonVariant = "primary";
      buttonText = "신청하기";
      break;

    case "STARTING":
      buttonVariant = "primary";
      buttonText = "이미 진행중인 소상팩이에요";
      isButtonDisabled = true;
      break;

    case "COMPLETED":
      buttonVariant = "secondary";
      buttonText = "다시 오픈하길 원해요";
      showReviewSection = true;
      break;

    default:
      buttonVariant = "secondary";
      buttonText = "상태 확인 불가";
      break;
  }

  return (
    <div
      className="w-full min-h-[24rem] flex flex-col  bg-white gap-5 pt-4 px-4 pb-6"
      onClick={onCardClick}
    >
      <div className="flex flex-col items-start gap-3 self-stretch flex-grow">
        {/* 썸네일 이미지 영역 */}
        <div className="flex items-start gap-2 overflow-x-scroll scrollbar-hidden w-full min-w-0 ">
          {storeThumbnailUrls.length > 0 ? (
            <DraggableContainer className="w-full flex items-start gap-2 cursor-pointer">
              {storeThumbnailUrls.map((url, index) => (
                <div
                  key={`${url}-${index}`}
                  className="flex-shrink-0 w-32 h-32 "
                >
                  <Thumbnail
                    src={url}
                    alt={storename || `Store Thumbnail ${index + 1}`}
                    fullWidth
                    aspectRatio="1/1"
                  />
                </div>
              ))}
            </DraggableContainer>
          ) : (
            <div className="flex-shrink-0 w-32 h-32 ">
              <Image
                src={Default_Thumb}
                alt="기본 소상팩 썸네일"
                width={128}
                height={128}
                style={{ objectFit: "cover" }}
              />
            </div>
          )}
        </div>

        <div className="flex flex-col items-start gap-2 self-stretch w-full">
          {/* 태그 영역 */}
          <div className="flex items-center gap-2.5 self-stretch">
            <div className="flex gap-1 flex-wrap mb-2">
              <Tag
                variant="default"
                color={AGREEMENTS_PROGRESS_STATE_META[state].color}
              >
                {AGREEMENTS_PROGRESS_STATE_META[state].label}
              </Tag>
              <Tag variant="default" color="red">
                {collaborationType}
              </Tag>
            </div>
          </div>

          {/* 컨텐츠 영역 */}
          <div className="flex flex-col  w-full">
            <div className="flex flex-col gap-0.5 self-stretch w-full">
              <div className="flex items-center justify-between mb-[0.125rem] w-full">
                <h2 className="text-title font-bold text-gray-900 tracking-tight">
                  {title}
                </h2>
                <FavoriteButton
                  isSelected={liked}
                  onToggle={(e) => {
                    e.stopPropagation();
                    onLikeToggle();
                  }}
                />
              </div>
              <div
                className="text-callout text-gray-500"
                dangerouslySetInnerHTML={{ __html: description }}
              ></div>
            </div>

            {/* 주최 상점 정보 */}
            <div className="flex flex-col items-start gap-1 self-stretch mt-[0.75rem]">
              <div className="flex gap-0.5 flex-wrap mb-1">
                <span className="text-callout text-gray-700">
                  {[extractDistrict(region), storeCategory]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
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
        <div className="flex justify-center items-center gap-2.5 self-stretch  p-4 border border-gray-200 rounded-lg bg-gray-50">
          <p className=" text-gray-500 text-callout">{review}</p>
        </div>
      )}
      {/* 신청하기 버튼 */}
      <Button
        variant={buttonVariant}
        size="lg"
        onClick={(e) => {
          e.stopPropagation();
          onButtonClick();
        }}
        isDisabled={isButtonDisabled}
      >
        {buttonText}
      </Button>
    </div>
  );
}
