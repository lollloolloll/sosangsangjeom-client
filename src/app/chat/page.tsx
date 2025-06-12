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

  return (
    <div className="h-screen flex flex-col bg-gray-200">
      <div className="bg-white">
        <Header
          variant="chat"
          onBackClick={() => {}}
          onSearchClick={() => {}}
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
              chatRoomName={
                room.type === ChatType.PERSONAL ? "개인 채팅" : "그룹 채팅"
              }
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
          <p className="text-center text-gray-500 mt-10">
            {isLoading
              ? "로딩 중..."
              : `${selectedChatType} 타입의 채팅방이 없습니다`}
          </p>
        )}
        <div ref={triggerRef} className="h-10" />
        {/* Infinite scroll trigger */}
      </div>
    </div>
  );
}
