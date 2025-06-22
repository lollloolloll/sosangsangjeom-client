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
  senderProfile?: string;
  lastMessage: string; // 마지막 메시지 내용
  lastMessageTime: string; // 마지막 메시지 시간 (ISO 8601 형식의 문자열)
  readMemberCount: number; // 읽지 않은 메시지 수
  isMine: boolean; //내 채팅 여부
}

export default function ChatRoomMessageItem({
  senderProfile,
  senderName,
  lastMessage,
  lastMessageTime,
  readMemberCount,
  isMine,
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

  return isMine ? (
    // ===================================
    //  isMine이 true일 때 (내 메시지)
    // ===================================
    <div className="py-4 flex justify-end">
      <div className="flex items-start gap-2 max-w-[80%] bg-gray-200">
        {/* 채팅 내용 */}
        <div className="flex-1 min-w-0">
          {/* 보낸 사람 이름 */}
          <div className="mb-1 text-right">
            <span className="font-bold text-callout text-gray-700">
              {senderName}
            </span>
          </div>
          {/* 메시지 버블과 시간 */}
          <div className="flex items-end justify-end">
            {/* 시간과 읽음 카운트 */}
            <div className="flex flex-col items-end mr-2 flex-shrink-0">
              {readMemberCount > 0 && (
                <p className="text-Chateau-Green-400 font-bold text-caption-1">
                  읽음 {readMemberCount > 99 ? "99+" : readMemberCount}
                </p>
              )}
              <span className="text-caption-1 text-gray-500">
                {formatTime(lastMessageTime)}
              </span>
            </div>
            {/* 메시지 버블 (초록 배경, 흰 폰트) */}
            <div className="rounded-lg  py-3 px-4 bg-Chateau-Green-400 text-white">
              <p className="text-callout break-words">{lastMessage}</p>
            </div>
          </div>
        </div>
        {/* 아바타 */}
        <div className="flex-shrink-0">
          {senderProfile ? (
            <Image
              src={senderProfile}
              alt={`${senderName} 썸네일`}
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover"
            />
          ) : (
            <Avatar type="user" size="chatSide" />
          )}
        </div>
      </div>
    </div>
  ) : (
    // ===================================
    //  isMine이 false일 때 (상대방 메시지)
    // ===================================

    <div className="py-4">
      <div className="flex items-start gap-2 max-w-[80%] bg-gray-200">
        {/* 썸네일 아바타 */}
        <div className="flex-shrink-0">
          {senderProfile ? (
            <Image
              src={senderProfile}
              alt={`${senderName} 썸네일`}
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover"
            />
          ) : (
            <Avatar type="user" size="chatSide" />
          )}
        </div>

        {/* 채팅 내용 */}
        <div className="flex-1 min-w-0">
          {/* 1. 보낸 사람 이름 */}
          <div className="mb-1">
            <span className="font-bold text-callout text-gray-700">
              {senderName}
            </span>
          </div>

          {/* 2. 메시지 버블과 오른쪽 정보를 감싸는 컨테이너 */}
          <div className="flex items-end">
            {/* 2-1. 메시지 버블 */}
            <div className="rounded-lg bg-white py-3 px-4 max-w-xs sm:max-w-sm md:max-w-md">
              {/* 실제 메시지 내용은 <p> 태그에 담습니다. */}
              <p className="text-callout text-gray-700 break-words">
                {lastMessage}
              </p>
            </div>

            {/* 2-2. 시간과 읽음 카운트를 세로로 묶는 컨테이너 */}
            <div className="flex flex-col items-start flex-shrink-0 ml-2">
              {/* 읽지 않은 메시지 카운트 */}
              {readMemberCount > 0 && (
                // 카운트는 하나의 정보 단위이므로 <p> 태그가 적합합니다.
                <p className="text-Chateau-Green-400 font-bold text-caption-1">
                  읽음 {readMemberCount > 99 ? "99+" : readMemberCount}
                </p>
              )}
              {/* 마지막 메시지 시간 */}
              {/* 시간 정보는 짧은 텍스트 조각이므로 <span> 태그가 적합합니다. */}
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
