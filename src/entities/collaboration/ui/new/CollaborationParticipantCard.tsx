import Participant1 from "@images/collaboration_participant-1.png";
import Participant2 from "@images/collaboration_participant-2.png";
import DecreaseIcon from "@icons/participant_decrease.svg";
import IncreaseIcon from "@icons/participant_increase.svg";

import { IconButton } from "@/shared";
import Image from "next/image";

interface CollaborationParticipantCardProps {
  title: string;
  description: string;
  isSelected: boolean;
  onClick: () => void;

  isCount?: boolean;
  count?: number | null;
  max?: number;
  onIncrease?: () => void;
  onDecrease?: () => void;
}

export default function CollaborationParticipantCard({
  title,
  description,
  isSelected,
  onClick,
  isCount,
  count,
  max,
  onIncrease,
  onDecrease,
}: CollaborationParticipantCardProps) {
  const canDecrease =
    isCount && typeof count === "number" && typeof max === "number"
      ? count > 3
      : false;
  const canIncrease =
    isCount && typeof count === "number" && typeof max === "number"
      ? count < max
      : false;

  const icon = title === "1:1 소상팩" ? Participant1.src : Participant2.src;

  const borderStyles = isSelected ? "border-Chateau-Green-400" : "";

  return (
    <div
      className={`w-full rounded-lg bg-white border-[3px] ${borderStyles}`}
      onClick={onClick}
    >
      <div className="max-h-[7.31rem] overflow-hidden">
        <div className="min-w-[64px] min-h-[64px]">
          <Image
            src={icon}
            alt="소상팩 아이콘"
            width={326}
            height={117}
            className="object-contain mx-auto"
          />
        </div>
      </div>
      <div className="flex flex-row justify-between items-center pl-4 pt-4 mb-[0.125rem]">
        <p className="text-headline font-bold text-gray-900 mb-1">{title}</p>

        {isCount && (
          <div
            className="flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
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
