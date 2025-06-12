import { Badge, Avatar } from "@/shared";
import Image from "next/image";

interface IChatRoomItemProps {
  thumbnailUrl?: string;
  chatRoomName: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadMessageCount: number;
  onClick: () => void;
}
export default function ChatRoomItem({
  thumbnailUrl,
  chatRoomName,
  lastMessage,
  lastMessageTime,
  unreadMessageCount,
  onClick,
}: IChatRoomItemProps) {
  let lastMessagePaddingRightClass: string;

  if (unreadMessageCount === 0) {
    // 안 읽은 메시지가 없으면 패딩 불필요 (또는 기본값)
    lastMessagePaddingRightClass = "pr-0"; // 혹은 "pr-3"을 기본으로 하고 싶다면 여기서도 pr-3
  } else if (unreadMessageCount >= 100) {
    // count가 100 이상이면 (Badge가 "99+"로 커짐)
    lastMessagePaddingRightClass = "pr-7";
  } else {
    // count가 1~99 사이이면
    lastMessagePaddingRightClass = "pr-5";
  }

  return (
    <div
      className="flex flex-col items-start w-full h-[5.75rem] py-2 gap-3  border-b border-gray-300 bg-white"
      onClick={onClick}
    >
      <div className="flex py-3 px-4 items-start gap-3 self-stretch">
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={chatRoomName}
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
            <span className="text-headline text-gray-900 truncate font-bold">
              {chatRoomName}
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
