import { ParticipantAvatars, Tag, Thumbnail } from "@/shared";
import { AGREEMENTS_PROGRESS_STATE } from "@/entities/collaboration";

interface IGroupCollaborationListItem {
  thumbnailUrl?: string;
  title: string;
  category: string | null;
  progressState: AGREEMENTS_PROGRESS_STATE;
  participantThumbnailUrls: string[];
  participantCount: number;
  onClick: () => void;
}

export default function GroupCollaborationListItem({
  thumbnailUrl,
  title,
  category,
  progressState,
  participantThumbnailUrls,
  participantCount,
  onClick,
}: IGroupCollaborationListItem) {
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
      className="flex items-center gap-4 px-4 pt-4 pb-5 border-b border-gray-300 bg-white cursor-pointer w-[360px]"
      onClick={onClick}
    >
      <Thumbnail
        src={thumbnailUrl}
        alt={title}
        aspectRatio="1/1"
        className="w-20 h-20"
      />

      <div className="flex flex-col gap-0.5 w-[240px]">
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
        <p className="text-base font-normal text-gray-900">{title}</p>

        <ParticipantAvatars
          thumbnailUrls={participantThumbnailUrls}
          totalCount={participantCount}
        />
      </div>
    </div>
  );
}
