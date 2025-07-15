import {
  Thumbnail,
  Tag,
  FavoriteButton,
  Button,
  ParticipantAvatars,
} from "@/shared";
import { AGREEMENTS_PROGRESS_STATE } from "../types";
import { AGREEMENTS_PROGRESS_STATE_META } from "../constants";
import Image from "next/image";
import Default_Thumb from "@images/collaboration_thumb.png";

interface ICollaborationCardProps {
  storeThumbnailUrls?: string[];
  participantThumbnailUrls?: string[];
  category?: string[];
  storename?: string;
  region?: string;
  collaborationType?: string[];
  title: string;
  description: string;
  liked: boolean;
  participant: number;
  state: AGREEMENTS_PROGRESS_STATE;
  onLikeToggle: () => void;
  onButtonClick: () => void;
  onCardClick: () => void;
}

export default function CollaborationCard({
  storeThumbnailUrls = [],
  participantThumbnailUrls = [],
  state,
  category = [],
  storename = "",
  region,
  collaborationType,
  title,
  description,
  liked,
  participant,
  onLikeToggle,
  onButtonClick,
  onCardClick,
}: ICollaborationCardProps) {
  let buttonVariant: "primary" | "secondary" | "outline" = "primary";
  let buttonText = "신청하기";
  let isButtonDisabled: boolean = false;
  let showReviewSection: boolean = false;

  switch (state) {
    case "REOPENED":
    case "RECRUITING":
      buttonVariant = "primary";
      buttonText = "신청하기";
      break;

    case "STARTING":
      buttonVariant = "primary";
      buttonText = "이미 진행중인 협업이에요";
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
            storeThumbnailUrls.map((url, index) => (
              <div key={`${url}-${index}`} className="flex-shrink-0 w-32 h-32 ">
                <Thumbnail
                  src={url}
                  alt={storename || `Store Thumbnail ${index + 1}`}
                  fullWidth
                  aspectRatio="1/1"
                />
              </div>
            ))
          ) : (
            <div className="flex-shrink-0 w-32 h-32 ">
              <Image
                src={Default_Thumb}
                alt="기본 협업 썸네일"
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
              {collaborationType?.map((item, index) => (
                <Tag key={index} variant="default" color="red">
                  {item}
                </Tag>
              ))}
            </div>
          </div>

          {/* 컨텐츠 영역 */}
          <div className="flex flex-col  w-full">
            <div className="flex flex-col gap-0.5 self-stretch w-full">
              <div className="flex items-center justify-between mb-[0.125rem] w-full">
                <h2 className="text-title font-bold text-gray-900 tracking-tight">
                  {title}
                </h2>
                <FavoriteButton isSelected={liked} onToggle={onLikeToggle} />
              </div>
              <p className="text-callout text-gray-500">{description}</p>
            </div>

            {/* 카테고리 영역 - category */}
            <div className="flex flex-col items-start gap-1 self-stretch mt-[0.75rem]">
              <div className="flex gap-0.5 flex-wrap  mb-1">
                <span className="text-callout text-gray-700">
                  {region + " ·"}
                </span>
                {category.map((catName, index) => (
                  <span className="text-callout text-gray-700" key={index}>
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
        <div className="flex justify-center items-center gap-2.5 self-stretch  p-4 border border-gray-200 rounded-lg bg-gray-50">
          <p className=" text-gray-500 text-callout">
            와인과 디저트의 환상적인 저화를 경험할 수 있는 특별한 기회였습니다.
            많은 고객분들이 만족하셨고, 다음 협업도 기대됩니다
          </p>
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
