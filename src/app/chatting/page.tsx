"use client";

import ChatRoomItem from "@/entities/chatting/ui/ChatRoomItem";

export default function ChattingPage() {
  // 예시 데이터
  const chatRooms = [
    {
      thumbnailUrl: "/images/user1.png",
      title: "홍길동",
      content: "채팅방 설명1",
      lastMessage: "안녕하세요!",
      lastMessageTime: "오후 2:30",
      unreadMessageCount: 2,
      isRead: false,
      isTyping: false,
    },
    {
      thumbnailUrl: "/images/user2.png",
      title: "김철수",
      content: "채팅방 설명2",
      lastMessage: "내일 봐요~",
      lastMessageTime: "오전 11:10",
      unreadMessageCount: 0,
      isRead: true,
      isTyping: false,
    },
    {
      thumbnailUrl: "/images/user3.png",
      title: "단체채팅방",
      content: "채팅방 설명3",
      lastMessage: "사진을 보냈습니다.",
      lastMessageTime: "어제",
      unreadMessageCount: 5,
      isRead: false,
      isTyping: false,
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
