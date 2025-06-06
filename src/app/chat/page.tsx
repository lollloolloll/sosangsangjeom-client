"use client";

import Header from "@/widgets/header/ui/Header";
import { ChatRoomItem } from "@/entities/chat";
import { TabList } from "@/shared/";
import { useState, useMemo } from "react";
import { ChatType } from "@/entities/chat/types";
import { useInfiniteChatRequests } from "@/entities/chat/model/useInfiniteChatRooms";

export default function ChatPage() {
  const [selectedChatType, setSelectedChatType] = useState<ChatType | "ALL">(
    "ALL"
  );

  const {
    data: allChatRooms,
    isLoading,
    triggerRef,
    scrollContainerRef,
  } = useInfiniteChatRequests();

  const filteredChatRooms = useMemo(() => {
    if (!allChatRooms) return [];
    if (selectedChatType === "ALL") {
      return allChatRooms;
    }
    return allChatRooms.filter((room) => room.type === selectedChatType);
  }, [allChatRooms, selectedChatType]);

  return (
    <div
      className="min-h-screen flex flex-col bg-gray-200"
      ref={scrollContainerRef}
      style={{ overflowY: "auto" }}
    >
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
      {filteredChatRooms.length > 0 ? (
        filteredChatRooms.map((room) => (
          <ChatRoomItem
            key={room.id}
            thumbnailUrl={""} // Placeholder for thumbnail
            title={
              room.type === ChatType.PERSONAL ? "개인 채팅" : "그룹 채팅" // Simplified title logic
            }
            lastMessage={room.chatMessage[0]?.content || ""}
            lastMessageTime={
              room.chatMessage[0]?.createdAt
                ? new Date(room.chatMessage[0].createdAt).toLocaleTimeString(
                    [],
                    {
                      hour: "2-digit",
                      minute: "2-digit",
                    }
                  )
                : ""
            }
            unreadMessageCount={0} // Placeholder for unread count
          />
        ))
      ) : (
        <p className="text-center text-gray-500 mt-10">
          {isLoading
            ? "로딩 중..."
            : selectedChatType === "ALL"
            ? "채팅방이 없습니다"
            : `${selectedChatType} 타입의 채팅방이 없습니다`}
        </p>
      )}
      <div ref={triggerRef} className="h-10" /> {/* Infinite scroll trigger */}
    </div>
  );
}
