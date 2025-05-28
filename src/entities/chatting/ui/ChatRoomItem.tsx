import { Badge, Avatar } from "@/shared";
import Image from "next/image";

interface IChatRoomItemProps {
  thumbnailUrl: string;
  title: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadMessageCount: number;
}

export default function ChatRoomItem({
  thumbnailUrl,
  title,
  lastMessage,
  lastMessageTime,
  unreadMessageCount,
}: IChatRoomItemProps) {
  return (
    <div className="flex flex-col items-start w-[22.5625rem] h-[5.75rem]  py-2 gap-3 hover:bg-gray-100 cursor-pointer">
      <div className="flex py-3 py-4 items-start gap-3 self-stretch">
        {/* 썸네일 */}
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={title}
            width={48}
            height={48}
            className="rounded-full"
          />
        ) : (
          <Avatar type="user" size="md" />
        )}

        {/* 컨텐츠 영역 */}
        <div className="flex-1 min-w-0 flex flex-col gap-0.5">
          <div className="flex items-center gap-1 justify-between">
            <span
              className="text-headline text-gray-900 truncate"
              style={{ fontWeight: 700 }}
            >
              {title}
            </span>
            <p className="text-xs text-gray-400 mb-1 shrink-0">
              {lastMessageTime}
            </p>
          </div>
          <div className="flex items-center gap-1 min-h-[1.25rem] justify-between">
            <div className="relative flex-1 min-w-0">
              <p
                className="text-xs truncate w-full pr-3"
                style={{ maxWidth: "100%" }}
              >
                {lastMessage}
              </p>
              {unreadMessageCount > 0 && (
                <Badge
                  type="number"
                  count={unreadMessageCount}
                  position="top-0 right-0"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
