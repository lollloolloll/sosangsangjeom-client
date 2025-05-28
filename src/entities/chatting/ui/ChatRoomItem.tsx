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
  let lastMessagePaddingRightClass = "pr-0";

  if (unreadMessageCount > 0) {
    // Badge 너비 (rem 단위)
    // count < 10: 1rem (w-4)
    // count >= 10 ("99+" 포함): 1.5rem (px-1 + "99+" 텍스트 약 1rem). 이 값은 실제 Badge 컴포넌트의 "99+" 상태 너비를 측정하여 조정해야 합니다.
    const badgeBaseWidthRem = unreadMessageCount < 10 ? 1.0 : 1.5; // 가정치, 실제 측정 필요
    const gapRem = 0.75; // 원하는 간격 (0.75rem)
    const totalPaddingRem = badgeBaseWidthRem + gapRem;

    if (totalPaddingRem <= 0) {
      lastMessagePaddingRightClass = "pr-0";
    } else {
      // totalPaddingRem을 0.25로 나누고 올림 처리하여 Tailwind CSS의 pr-X에서 X 값을 계산합니다.
      // 예: totalPaddingRem = 1.75rem -> 1.75 / 0.25 = 7 -> pr-7
      // 예: totalPaddingRem = 2.25rem -> 2.25 / 0.25 = 9 -> pr-9
      const paddingValue = Math.ceil(totalPaddingRem / 0.25);
      lastMessagePaddingRightClass = `pr-${paddingValue}`;
    }
  }

  return (
    <div className="flex flex-col items-start w-[22.5625rem] h-[5.75rem] py-2 gap-3 hover:bg-gray-100 cursor-pointer">
      <div className="flex py-3 px-4 items-start gap-3 self-stretch">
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
            <p className="text-callout text-gray-500 mb-1 shrink-0">
              {lastMessageTime}
            </p>
          </div>

          <div className="flex items-center min-h-[1.25rem] w-full relative">
            <p
              className={`text-body text-gray-700 truncate flex-1 min-w-0 ${lastMessagePaddingRightClass}`}
            >
              {lastMessage}
            </p>
            {unreadMessageCount > 0 && (
              <Badge
                type="number"
                count={unreadMessageCount}
                position="top-1 right-0"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
