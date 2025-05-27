import { Thumbnail, Badge } from "@/shared";

interface IChatRoomItemProps {
  thumbnailUrl: string;
  title: string;
  content: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadMessageCount: number;
  isRead: boolean;
  isTyping: boolean;
}

export default function ChatRoomItem({
  thumbnailUrl,
  title,
  lastMessage,
  lastMessageTime,
  unreadMessageCount,
  isRead,
}: IChatRoomItemProps) {
  return (
    <div className="flex flex-col items-start w-[22.5625rem] h-[5.75rem]  py-2 gap-3 hover:bg-gray-100 cursor-pointer">
      <div className="flex py-3 py-4 items-start gap-3 self-stretch">
        {/* 썸네일 */}
        <Thumbnail src={thumbnailUrl} alt={title} aspectRatio="1/1" />

        {/* 컨텐츠 영역 */}
        <div className="flex-1 min-w-0 flex flex-col gap-0.5">
          <div className="flex items-center gap-1 justify-between">
            <span className="font-bold text-body text-gray-900 truncate">
              {title}
            </span>
            <p className="text-xs text-gray-400 mb-1 shrink-0">
              {lastMessageTime}
            </p>
          </div>
          <div className="flex items-center gap-1 min-h-[1.25rem] justify-between">
            <p
              className={`text-xs truncate ${
                isRead ? "text-gray-500" : "font-bold text-gray-900"
              }`}
              style={{ maxWidth: "calc(100% - 2.5rem)" }}
            >
              {lastMessage}
            </p>
            <div className="flex items-center min-w-[1.5rem] justify-end relative">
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
