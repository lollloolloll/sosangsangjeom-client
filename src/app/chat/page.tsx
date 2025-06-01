"use client";

import Header from "@/widgets/header/ui/Header";
import { ChatRoomItem } from "@/entities/chat";
import { TabList } from "@/shared/";
export default function ChatPage() {
  // 예시 데이터 (mockData 참고)
  const chatRooms = Array.from({ length: 5 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i); // 최근 날짜처럼 보이게 조정
    const month = date.getMonth() + 1;
    const day = date.getDate();

    return {
      thumbnailUrl: `https://placehold.co/100x100/png?text=User${i + 1}`,
      title: `대화방 ${i + 1}`,
      lastMessage: `이것은 ${i + 1}번째 대화의 마지막 메시지입니다.`, // chatMessage.content 참고
      lastMessageTime: `${month}월 ${day}일`, // chatMessage.createdAt 참고하여 형식 변경
      unreadMessageCount: Math.floor(Math.random() * 20), // 예시, chatMock에 없음
    };
  });
  return (
    <div className="min-h-screen flex flex-col  bg-gray-200">
      <div className="bg-white">
        <Header
          variant="chat"
          onBackClick={() => {}}
          onSearchClick={() => {}}
        />
        <TabList tabs={["개인", "협업"]} />
      </div>
      {chatRooms.length > 0 ? (
        chatRooms.map((room, idx) => <ChatRoomItem key={idx} {...room} />)
      ) : (
        <p className="text-center text-gray-500 mt-10">채팅방이 없습니다</p>
      )}
    </div>
  );
}
