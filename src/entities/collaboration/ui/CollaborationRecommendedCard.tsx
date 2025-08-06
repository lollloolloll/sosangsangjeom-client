import { ParticipantAvatars, Thumbnail } from "@/shared";

interface ICollaborationRecommendedCardProps {
  thumbnail?: string;
  title: string;
  requestStoreAddress: string;
  requestStoreCategory: string;
  participantThumbnailUrls: string[];
  participantCount: number;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export default function CollaborationRecommendedCard({
  thumbnail,
  title,
  requestStoreAddress,
  requestStoreCategory,
  participantThumbnailUrls,
  participantCount,
  onClick,
}: ICollaborationRecommendedCardProps) {
  return (
    <button
      className="min-w-40 max-w-40 flex flex-col items-start gap-1 py-2"
      onClick={onClick}
    >
      <Thumbnail
        src={thumbnail || undefined}
        alt={`${title}`}
        fullWidth
        aspectRatio="16/9"
      />
      <div className="flex flex-col justify-start items-start gap-[0.125rem]">
        <p className="w-full text-left text-body font-bold text-gray-900">
          {title}
        </p>
        <p className="w-full text-left text-callout text-gray-700">
          {[requestStoreAddress, requestStoreCategory]
            .filter(Boolean)
            .join("·")}
        </p>
      </div>
      <ParticipantAvatars
        thumbnailUrls={participantThumbnailUrls}
        totalCount={participantCount}
      />
    </button>
  );
}
