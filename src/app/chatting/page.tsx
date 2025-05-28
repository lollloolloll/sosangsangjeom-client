"use client";

import ChatRoomItem from "@/entities/chatting/ui/ChatRoomItem";

export default function ChattingPage() {
  // 예시 데이터
  const chatRooms = [
    {
      thumbnailUrl: "/images/user1.png",
      title: "책방 오후",
      lastMessage: "케이크와 꽃다발 세트 가격 논의 필요가가가가",
      lastMessageTime: "5월 9일",
      unreadMessageCount: 15,
    },
    {
      thumbnailUrl: "/images/user2.png",
      title: "책방 오후",
      lastMessage: "케이크와 꽃다발 세트 가격 논의 필요가가가가",
      lastMessageTime: "5월 9일일",
      unreadMessageCount: 100,
    },
    {
      thumbnailUrl: "/images/user3.png",
      title: "책방 오후",
      lastMessage: "케이크와 꽃다발 세트 가격 논의 필요가가가가가",
      lastMessageTime: "5월 9일일",
      unreadMessageCount: 1,
    },
  ];
  return (
    <div className="flex flex-col gap-2 p-4">
      {chatRooms.map((room, idx) => (
        <ChatRoomItem key={idx} {...room} />
      ))}
    </div>
  );
}
