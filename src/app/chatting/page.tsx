"use client";

import ChatRoomItem from "@/entities/chatting/ui/ChatRoomItem";

export default function ChattingPage() {
  // 예시 데이터
  const chatRooms = [
    {
      thumbnailUrl: "https://placehold.co/100x100/png",
      title: "책방 오후",
      lastMessage: "케이크와 꽃다발 세트 가격 논의 필요가",
      lastMessageTime: "5월 9일",
      unreadMessageCount: 15,
    },
    {
      thumbnailUrl: "https://placehold.co/100x100/png",
      title: "책방 오후",
      lastMessage: "케이크와 꽃다발 세트 가격 논의 필요가",
      lastMessageTime: "5월 9일",
      unreadMessageCount: 100,
    },
    {
      thumbnailUrl: "https://placehold.co/100x100/png",
      title: "책방 오후",
      lastMessage: "케이크와 꽃다발 세트 가격 논의 필요가",
      lastMessageTime: "5월 9일",
      unreadMessageCount: 1,
    },
  ];
  return (
    <div className="min-h-screen flex flex-col  bg-gray-200">
      {chatRooms.length > 0 ? (
        chatRooms.map((room, idx) => <ChatRoomItem key={idx} {...room} />)
      ) : (
        <div className="text-center text-gray-500 mt-10">채팅방이 없습니다</div>
      )}
    </div>
  );
}
