"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Header from "@/widgets/header/ui/Header";
import {
  ChatRoomMessageItem,
  ChatRoomCollaboration,
  ChatMessage as EntityChatMessage,
  ChatRoom as EntityChatRoom,
  ChatRoomSidebar,
} from "@/entities/chat/";
import {
  mockPostChatMessages,
  chatMessagesMock,
  chatRoomsMock,
} from "@/mocks/chatMock";
import { usersMock } from "@/mocks";

interface ChatMessage {
  id: string;
  content: string;
  sender: string;
  timestamp: string;
  isMine: boolean;
  senderName: string;
  thumbnailUrl?: string; // Add thumbnailUrl for ChatRoomMessageItem
}

export default function ChatRoom() {
  const params = useParams();
  const router = useRouter();
  const chatId = params.chatId as string;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [chatRoomData, setChatRoomData] = useState<EntityChatRoom | null>(null);
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  const currentUserId = 1; // Assuming current user ID is 1 for mock data

  useEffect(() => {
    // Fetch chat room data
    const foundChatRoom = chatRoomsMock.find(
      (room) => room.id === parseInt(chatId)
    );
    setChatRoomData(foundChatRoom || null);

    // Fetch messages for the current chat room
    const roomMessages: EntityChatMessage[] = chatMessagesMock.filter(
      (msg) => msg.chatRoomId === parseInt(chatId)
    );

    const formattedMessages: ChatMessage[] = roomMessages.map((msg) => {
      const senderUser = usersMock.find((user) => user.id === msg.senderId);
      return {
        id: msg.id.toString(),
        content: msg.content || "", // Ensure content is string
        sender: senderUser?.name || "알 수 없음",
        timestamp: msg.createdAt,
        isMine: msg.senderId === currentUserId,
        senderName: senderUser?.name || "알 수 없음",
        thumbnailUrl: senderUser?.profileImageUrl || undefined,
      };
    });

    setMessages(formattedMessages);
    console.log("채팅방 ID:", chatId);
  }, [chatId]);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const newMsgContent = newMessage;
    setNewMessage("");

    // Simulate sending message via mock API
    const request = {
      chatRoomId: parseInt(chatId),
      senderId: currentUserId,
      content: newMsgContent,
      imageUrl: undefined, // Change null to undefined
    };

    const response = mockPostChatMessages(request);

    if (response.resultCode === 999999) {
      const senderUser = usersMock.find((user) => user.id === currentUserId);
      const newDisplayMsg: ChatMessage = {
        id: response.data.id.toString(),
        content: newMsgContent,
        sender: senderUser?.name || "나",
        timestamp: new Date().toISOString(),
        isMine: true,
        senderName: senderUser?.name || "나",
        thumbnailUrl: senderUser?.profileImageUrl || undefined,
      };
      setMessages((prevMessages) => [...prevMessages, newDisplayMsg]);
    } else {
      console.error("메시지 전송 실패:", response.message);
      // Optionally, revert newMessage or show an error to the user
    }
  };

  const handleBackClick = () => {
    router.back();
  };

  const handleHamburgerClick = () => {
    setIsSideBarOpen(true);
  };
  const handleCloseSideBar = () => {
    setIsSideBarOpen(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-200">
      <Header
        variant="chatDetail"
        title={chatRoomData?.title || "채팅방"}
        onBackClick={handleBackClick}
        onHamburgerClick={handleHamburgerClick}
        className={"bg-white border-b border-gray-200"}
      />
      <div>
        {chatRoomData?.agreements && (
          <ChatRoomCollaboration
            title={chatRoomData.agreements.title}
            description={chatRoomData.agreements.contentHtml}
            collaborationType={
              [
                chatRoomData.agreements.infoAgreementsType?.value,
                chatRoomData.agreements.infoAgreementsCategory?.value,
              ].filter(Boolean) as string[]
            }
            state={chatRoomData.agreements.progressState}
          />
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((message) => (
          <ChatRoomMessageItem
            key={message.id}
            senderProfile={(() => {
              const sender = usersMock.find((u) => u.name === message.sender);
              return sender?.profileImageUrl || undefined;
            })()}
            senderName={message.senderName}
            lastMessage={message.content}
            lastMessageTime={message.timestamp}
            isMine={message.isMine}
            readMemberCount={0} // Assuming no unread count for simplicity in this example
          />
        ))}
      </div>

      <div className="border-t p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1 border rounded-lg px-4 py-2"
            placeholder="메시지를 입력하세요..."
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            전송
          </button>
        </div>
      </div>
      <ChatRoomSidebar
        isOpen={isSideBarOpen}
        onClose={handleCloseSideBar}
        chatRoomTitle={chatRoomData?.title || "채팅방"}
        participantCount={chatRoomData?.chatMember?.length || 0}
        participantProfileImages={
          chatRoomData?.chatMember
            ?.map((member) => {
              const user = usersMock.find((u) => u.id === member.userId);
              return user?.profileImageUrl;
            })
            .filter(Boolean) as string[]
        }
        participantNames={
          chatRoomData?.chatMember
            ?.map((member) => {
              const user = usersMock.find((u) => u.id === member.userId);
              return user?.name;
            })
            .filter(Boolean) as string[]
        }
      />
    </div>
  );
}
