"use client";

import Header from "@/widgets/header/ui/Header";
import { ChatRoomItem, useInfiniteChatRoomRequests } from "@/entities/chat";
import { ChatType } from "@/entities/chat/types"; //순환참조 방지
import { TabList } from "@/shared/";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

export default function ChatPage() {
  const [selectedChatType, setSelectedChatType] = useState<ChatType>(
    ChatType.PERSONAL
  );

  const {
    data: allChatRooms,
    isLoading,
    triggerRef,
    scrollContainerRef,
  } = useInfiniteChatRoomRequests();

  const filteredChatRooms = useMemo(() => {
    if (!allChatRooms) return [];
    return allChatRooms.filter((room) => room.type === selectedChatType);
  }, [allChatRooms, selectedChatType]);

  const router = useRouter();
  console.log("allChatRooms===" + allChatRooms);
  console.log("filteredChatData ==" + filteredChatRooms);

  return (
    <div className="h-screen flex flex-col bg-gray-200">
      <div className="bg-white">
        <Header
          variant="chat"
          onBackClick={() => {}}
          onSearchClick={() => {}}
          className="px-2"
        />
        <TabList
          tabs={["개인", "협업"]}
          onChange={(index) => {
            if (index === 0) {
              setSelectedChatType(ChatType.PERSONAL);
            } else if (index === 1) {
              setSelectedChatType(ChatType.GROUP);
            }
          }}
        />
      </div>
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto">
        {filteredChatRooms.length > 0 ? (
          filteredChatRooms.map((room) => (
            <ChatRoomItem
              key={room.id}
              thumbnailUrl={room.chatMember[0]?.userProfileImage || undefined}
              chatRoomName={room.title}
              lastMessage={room.chatMessage[0]?.content || ""}
              lastMessageTime={
                room.chatMessage[0]?.createdAt
                  ? (() => {
                      const date = new Date(room.chatMessage[0].createdAt);
                      const month = date.getMonth() + 1;
                      const day = date.getDate();
                      return `${month}월 ${day}일`;
                    })()
                  : ""
              }
              unreadMessageCount={room.unreadMessageCount} // Placeholder for unread count
              onClick={() => {
                router.push(`/chat/${room.id}`);
              }}
            />
          ))
        ) : (
          // [수정] 채팅방이 없을 때의 로직
          <div className="h-full flex flex-col justify-center items-center bg-white">
            {isLoading ? (
              <p>로딩 중...</p>
            ) : (
              <div className="flex flex-col items-center gap-8 text-center">
                {/* 메시지 텍스트 */}
                <div>
                  <p className="text-callout text-gray-700">
                    생성된 채팅방이 없어요
                  </p>
                  <p className="text-subheadline text-gray-500 mt-1">
                    {`관심있는 ${
                      selectedChatType === ChatType.PERSONAL ? "상점" : "협업"
                    }에 연락해 보세요`}
                  </p>
                </div>

                {/* "보러가기" 버튼 */}
                <div className="border border-green-400 rounded-lg px-6 py-2 cursor-pointer">
                  <span className="text-green-400 font-semibold">
                    {`${
                      selectedChatType === ChatType.PERSONAL ? "개인" : "협업"
                    } 보러가기`}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
        <div ref={triggerRef} className="h-10" />
        {/* Infinite scroll trigger */}
      </div>
    </div>
  );
}
