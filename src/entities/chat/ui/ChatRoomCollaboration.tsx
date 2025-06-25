import {
  AGREEMENTS_PROGRESS_STATE,
  AGREEMENTS_PROGRESS_STATE_META,
} from "@/entities/collaboration";
import { IconButton, Tag } from "@/shared";
import ArrowIcon from "@icons/24/arrow.svg";
import { useRouter } from "next/navigation";

interface IChatRoomCollaborationProps {
  id: number;
  title: string;
  description: string;
  collaborationType?: string[];
  state: AGREEMENTS_PROGRESS_STATE;
}

export default function ChatRoomCollaboration({
  id,
  title,
  description,
  collaborationType,
  state,
}: IChatRoomCollaborationProps) {
  const router = useRouter();

  const handleBackClick = () => {
    router.push(`/collaborations/${id}`);
  };

  return (
    <div className="w-full bg-white pl-4 pr-2 py-4 border-t border-t-gray-300">
      <div className="flex items-center gap-3 w-full">
        <div className="flex-1 min-w-0 gap-2">
          {/* 태그 영역 */}
          <div className="flex items-center gap-1 flex-shrink-0 mb-2">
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

          {/* 제목 및 설명 */}
          <div>
            <h2 className="text-title font-bold text-gray-900 mb-1">{title}</h2>
            <p className="text-body text-gray-700">{description}</p>
          </div>
        </div>

        {/* 
          화살표 버튼
        */}
        <div className="flex-shrink-0">
          <IconButton icon={ArrowIcon} onClick={handleBackClick} />
        </div>
      </div>
    </div>
  );
}
