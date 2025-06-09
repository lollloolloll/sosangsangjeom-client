import Avatar from "@/shared/ui/Avatar";
import Badge from "@/shared/ui/Badge";
import { formatDistanceToNow, parseISO } from "date-fns";
import { ko } from "date-fns/locale";
import Image from "next/image";

/**
 * ChatRoomItem 컴포넌트의 Props 타입
 * - 채팅 목록의 각 항목을 렌더링하기 위한 데이터
 */
interface IChatRoomItemProps {
  thumbnailUrl?: string; // 채팅방 썸네일 이미지 URL
  chatRoomName: string; // 채팅방 이름 (혹은 상대방 이름)
  lastMessage: string; // 마지막 메시지 내용
  lastMessageTime: string; // 마지막 메시지 시간 (ISO 8601 형식의 문자열)
  unreadMessageCount: number; // 읽지 않은 메시지 수
  onClick?: () => void; // 항목 클릭 시 실행될 함수
}

export default function ChatRoomMemberItem({
  thumbnailUrl,
  chatRoomName,
  lastMessage,
  lastMessageTime,
  unreadMessageCount,
  onClick,
}: IChatRoomItemProps) {
  // 마지막 메시지 시간을 'n분 전', '어제' 등으로 포맷팅하는 함수
  const formatTime = (timeStr: string) => {
    if (!timeStr) return "";
    try {
      const date = parseISO(timeStr);
      return formatDistanceToNow(date, { addSuffix: true, locale: ko });
    } catch (error) {
      console.error("Invalid time format or processing error:", timeStr, error);
      return timeStr; // 포맷팅 실패 시 원본 반환
    }
  };

  return (
    <div
      className="flex items-center p-4 space-x-4 bg-white hover:bg-gray-50 cursor-pointer border-b border-gray-200"
      onClick={onClick}
    >
      {/* 썸네일 아바타 */}
      {thumbnailUrl ? (
        <Image
          src={thumbnailUrl}
          alt={`${chatRoomName} 썸네일`}
          width={48}
          height={48}
          className="rounded-full"
        />
      ) : (
        <Avatar type="user" size="lg" />
      )}

      {/* 채팅방 정보 (이름, 마지막 메시지) */}
      <div className="flex-1 min-w-0">
        <p className="text-md font-semibold text-gray-900 truncate">
          {chatRoomName}
        </p>
        <p className="text-sm text-gray-500 truncate">{lastMessage}</p>
      </div>

      {/* 시간 및 안 읽은 메시지 수 */}
      <div className="flex flex-col items-end space-y-1 text-xs text-gray-500">
        <span>{formatTime(lastMessageTime)}</span>
        {unreadMessageCount > 0 && (
          <Badge
            type="number"
            count={unreadMessageCount}
            position="top-1 right-0"
          ></Badge>
        )}
      </div>
    </div>
  );
}
