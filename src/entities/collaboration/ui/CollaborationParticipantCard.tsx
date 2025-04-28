import DecreaseIcon from "@icons/participant_decrease.svg";
import IncreaseIcon from "@icons/participant_increase.svg";

import { IconButton, Thumbnail } from "@/shared";

interface CollaborationParticipantCardProps {
  title: string;
  description: string;
  thumbnailUrl: string;

  isCount?: boolean;
  count?: number;
  max?: number;
  onIncrease?: () => void;
  onDecrease?: () => void;
}

export default function CollaborationParticipantCard({
  title,
  description,
  thumbnailUrl,
  isCount,
  count,
  max,
  onIncrease,
  onDecrease,
}: CollaborationParticipantCardProps) {
  let canDecrease = false;
  let canIncrease = false;

  if (isCount && count && max) {
    canDecrease = count > 1;
    canIncrease = count < max;
  }

  return (
    <div className="w-full rounded-lg bg-white">
      <Thumbnail
        src={thumbnailUrl}
        alt="협업 인원 선택"
        fullWidth
        aspectRatio="16/9"
      />
      <div className="flex flex-row justify-between items-center pl-4 pt-4 mb-[0.125rem]">
        <p className="text-headline font-bold text-gray-900 mb-1">{title}</p>

        {isCount && (
          <div className="flex items-center justify-center">
            <IconButton
              icon={DecreaseIcon}
              isDisabled={!canDecrease}
              onClick={onDecrease}
            />
            <span className="text-Chateau-Green-400 text-headline px-[0.6875rem]">
              {count}
            </span>
            <IconButton
              icon={IncreaseIcon}
              isDisabled={!canIncrease}
              onClick={onIncrease}
            />
          </div>
        )}
      </div>

      <p className="px-4 pb-4 text-callout text-gray-700">{description}</p>
    </div>
  );
}
