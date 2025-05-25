import Thumbnail from "@/shared/ui/Thumbnail";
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
  isTyping,
}: IChatRoomItemProps) {
  return (
    <div className="flex items-center px-4 py-3 gap-3 hover:bg-gray-100 cursor-pointer">
      {/* 썸네일 */}
      <Thumbnail src={thumbnailUrl} alt={title} aspectRatio="1/1" />

      {/* 중앙 텍스트 */}
      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
        <div className="flex items-center gap-1">
          <span className="font-bold text-body text-gray-900 truncate">
            {title}
          </span>
          {/* 채팅 내역역 있으면 */}
          {content && (
            <span className="ml-2 text-xs text-gray-500 truncate">
              {content}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {isTyping ? (
            <span className="text-xs text-Chateau-Green-400 font-medium">
              입력 중...
            </span>
          ) : (
            <span
              className={`text-xs truncate ${
                isRead ? "text-gray-500" : "font-bold text-gray-900"
              }`}
            >
              {lastMessage}
            </span>
          )}
        </div>
      </div>

      {/* 오른쪽 정보 */}
      <div className="flex flex-col items-end min-w-[56px]">
        <span className="text-xs text-gray-400 mb-1">{lastMessageTime}</span>
        {unreadMessageCount > 0 && (
          <span className="bg-Wild-Watermelon-400 text-white text-xs rounded-full px-2 py-0.5 font-bold">
            {unreadMessageCount}
          </span>
        )}
      </div>
    </div>
  );
}
