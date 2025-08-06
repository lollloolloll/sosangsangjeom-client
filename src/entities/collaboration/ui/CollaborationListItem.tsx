import { ParticipantAvatars, Tag, Thumbnail } from "@/shared";
import { AGREEMENTS_PROGRESS_STATE } from "../types";

interface ICollaborationListItem {
  thumbnailUrl?: string;
  title: string;
  category: string | null;
  progressState: AGREEMENTS_PROGRESS_STATE;
  participantThumbnailUrls: string[];
  participantCount: number;
  onClick: () => void;
}

export default function CollaborationListItem({
  thumbnailUrl,
  title,
  category,
  progressState,
  participantThumbnailUrls,
  participantCount,
  onClick,
}: ICollaborationListItem) {
  let progress = "";
  switch (progressState) {
    case "RECRUITING":
      progress = "모집중";
      break;
    case "STARTING":
      progress = "진행중";
      break;
    case "COMPLETED":
      progress = "완료";
      break;
    default:
      progress = "";
  }
  return (
    <div
      className="w-full flex items-center gap-4 px-4 pt-4 pb-5 border-b border-gray-300 bg-white cursor-pointer"
      onClick={onClick}
    >
      <Thumbnail
        src={thumbnailUrl}
        alt={title}
        aspectRatio="1/1"
        className="w-[4.5rem] h-[4.5rem]"
      />

      <div className="w-full flex flex-col gap-[0.125rem]">
        <div className="flex gap-1">
          <Tag variant="default" color="green">
            {progress}
          </Tag>
          {category && (
            <Tag variant="default" color="red">
              {category}
            </Tag>
          )}
        </div>
        <p className="text-body font-bold text-gray-900">{title}</p>

        <ParticipantAvatars
          thumbnailUrls={participantThumbnailUrls}
          totalCount={participantCount}
        />
      </div>
    </div>
  );
}
