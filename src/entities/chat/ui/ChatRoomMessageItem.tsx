import Avatar from "@/shared/ui/Avatar";
import { format, parseISO } from "date-fns";
import { ko } from "date-fns/locale";
import Image from "next/image";

/**
 * ChatRoomItem 컴포넌트의 Props 타입
 * - 채팅 목록의 각 항목을 렌더링하기 위한 데이터
 */
interface IChatRoomItemProps {
  thumbnailUrl?: string; // 채팅방 썸네일 이미지 URL
  senderName: string; // 마지막 메시지 보낸 사람 이름
  lastMessage: string; // 마지막 메시지 내용
  lastMessageTime: string; // 마지막 메시지 시간 (ISO 8601 형식의 문자열)
  readMemberCount: number; // 읽지 않은 메시지 수
}

export default function ChatRoomMessageItem({
  thumbnailUrl,
  senderName,
  lastMessage,
  lastMessageTime,
  readMemberCount,
}: IChatRoomItemProps) {
  // 마지막 메시지 시간을 '오후 10:23' 형식으로 포맷팅하는 함수
  const formatTime = (timeStr: string) => {
    if (!timeStr) return "";
    try {
      const date = parseISO(timeStr);
      return format(date, "a h:mm", { locale: ko });
    } catch (error) {
      console.error("Invalid time format or processing error:", timeStr, error);
      return timeStr; // 포맷팅 실패 시 원본 반환
    }
  };
  const isMine = true; //

  return isMine ? (
    // ===================================
    //  isMine이 true일 때 (내 메시지)
    // ===================================
    <div className="p-4 flex justify-end">
      <div className="flex items-start gap-2 max-w-[80%] flex-row-reverse">
        {/* 아바타 */}
        <div className="flex-shrink-0">
          {thumbnailUrl ? (
            <Image
              src={thumbnailUrl}
              alt={`${senderName} 썸네일`}
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover"
            />
          ) : (
            <Avatar type="user" size="lg" />
          )}
        </div>
        {/* 채팅 내용 */}
        <div className="flex-1 min-w-0 text-right">
          {/* 메시지 버블과 시간 */}
          <div className="flex items-end flex-row-reverse">
            {/* 메시지 버블 (초록 배경, 흰색 폰트) */}
            <div className="rounded-lg p-2 shadow-sm bg-green-500 text-white">
              <p className="text-callout break-words">{lastMessage}</p>
            </div>
            {/* 시간과 읽음 카운트 */}
            <div className="flex flex-col items-end mr-2 flex-shrink-0">
              {readMemberCount > 0 && (
                <p className="text-green-400 font-bold text-caption-1">
                  읽음 {readMemberCount > 99 ? "99+" : readMemberCount}
                </p>
              )}
              <span className="text-caption-1 text-gray-500">
                {formatTime(lastMessageTime)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    // ===================================
    //  isMine이 false일 때 (상대방 메시지)
    // ===================================
    <div className="p-4 flex justify-start">
      <div className="flex items-start gap-2 max-w-[80%]">
        {/* 아바타 */}
        <div className="flex-shrink-0">
          {thumbnailUrl ? (
            <Image
              src={thumbnailUrl}
              alt={`${senderName} 썸네일`}
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover"
            />
          ) : (
            <Avatar type="user" size="lg" />
          )}
        </div>
        {/* 채팅 내용 */}
        <div className="flex-1 min-w-0">
          {/* 보낸 사람 이름 */}
          <div className="mb-1">
            <span className="font-bold text-callout text-gray-700">
              {senderName}
            </span>
          </div>
          {/* 메시지 버블과 시간 */}
          <div className="flex items-end">
            {/* 메시지 버블 (흰 배경, 검정 폰트) */}
            <div className="rounded-lg p-2 shadow-sm bg-white text-gray-700">
              <p className="text-callout break-words">{lastMessage}</p>
            </div>
            {/* 시간과 읽음 카운트 */}
            <div className="flex flex-col items-start ml-2 flex-shrink-0">
              {readMemberCount > 0 && (
                <p className="text-green-400 font-bold text-caption-1">
                  읽음 {readMemberCount > 99 ? "99+" : readMemberCount}
                </p>
              )}
              <span className="text-caption-1 text-gray-500">
                {formatTime(lastMessageTime)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
