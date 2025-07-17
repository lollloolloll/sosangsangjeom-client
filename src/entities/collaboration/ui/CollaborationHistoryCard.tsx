import User from "@icons/16/user.svg";
import { Thumbnail } from "@/shared";

interface ICollaborationHistoryCardProps {
  thumbnailUrl?: string | null;
  title: string;
  participantCount: number;
  onClick: () => void;
}

export default function CollaborationHistoryCard({
  thumbnailUrl,
  title,
  participantCount,
  onClick,
}: ICollaborationHistoryCardProps) {
  return (
    <div
      className="relative flex flex-col gap-3 min-w-40 max-w-40 bg-white cursor-pointer rounded-[0.25rem]"
      onClick={onClick}
    >
      {/* Thumbnail 아래 깔림 */}
      <Thumbnail
        src={thumbnailUrl}
        alt={title}
        fullWidth
        className="w-40 h-40 object-cover"
      />

      {/* Thumbnail 위에 겹쳐짐 */}
      <div className="absolute bottom-0 left-0 w-full flex flex-col p-2 gap-1 bg-black/50 z-10 rounded-b-[0.25rem]">
        <p className="text-body text-gray-100">{title}</p>
        <div className="flex flex-row gap-[0.125rem] items-center">
          <User className="text-gray-100" />
          <p className="text-callout text-gray-100">{participantCount}명</p>
        </div>
      </div>
    </div>
  );
}
