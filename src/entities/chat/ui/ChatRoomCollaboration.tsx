import { AGREEMENTS_PROGRESS_STATE } from "@/entities/collaboration";
import { Tag } from "@/shared";
import { AGREEMENTS_PROGRESS_STATE_META } from "@/entities/collaboration/constants";

interface IChatRoomCollaborationProps {
  title: string;
  description: string;
  collaborationType?: string[];
  state: AGREEMENTS_PROGRESS_STATE;
}

export default function ChatRoomCollaboration({
  title,
  description,
  collaborationType,
  state,
}: IChatRoomCollaborationProps) {
  return (
    <div className="w-full min-h-[24rem] flex flex-col bg-white gap-5 pt-4 px-4 pb-6">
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
        <div className="flex flex-col w-full">
          <div className="flex flex-col gap-0.5 self-stretch w-full">
            <div className="flex items-center justify-between mb-[0.125rem] w-full">
              <h2 className="text-title font-bold text-gray-900 tracking-tight">
                {title}
              </h2>
            </div>
            <p className="text-callout text-gray-500">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
