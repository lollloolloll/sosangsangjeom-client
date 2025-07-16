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
      className="flex flex-col gap-3 min-w-40 max-w-40 bg-white cursor-pointer"
      onClick={onClick}
    >
      <Thumbnail
        src={thumbnailUrl}
        alt={title}
        fullWidth
        className="w-40 h-40"
      />

      <div className="relative flex flex-col p-2 gap-1 bg-black/50">
        <p className="text-body text-gray-100">{title}</p>
        <div className="flex flex-row gap-[0.125rem]">
          <User className="text-gray-100" />
          <p className="text-callout text-gray-100">{participantCount}명</p>
        </div>
      </div>
    </div>
  );
}
