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
  content,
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
          <div className="flex items-center gap-1">
            <span className="font-bold text-body text-gray-900 truncate">
              {title}
            </span>
            {/* 채팅 내역 있으면 */}
            {content && (
              <span className="ml-2 text-xs text-gray-500 truncate">
                {content}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <span
              className={`text-xs truncate ${
                isRead ? "text-gray-500" : "font-bold text-gray-900"
              }`}
            >
              {lastMessage}
            </span>
            <span className="text-xs text-gray-400 mb-1">
              {lastMessageTime}
            </span>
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
  );
}
