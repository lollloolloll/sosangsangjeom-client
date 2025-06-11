"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface ChatMessage {
  id: string;
  content: string;
  sender: string;
  timestamp: Date;
}

export default function ChatRoom() {
  const params = useParams();
  const chatId = params.chatId as string;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    // Simulate loading messages
    setMessages([
      { id: "1", content: "안녕하세요!", sender: "User1", timestamp: new Date() },
      { id: "2", content: "반갑습니다!", sender: "User2", timestamp: new Date() },
    ]);
    console.log("채팅방 ID:", chatId);
  }, [chatId]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      content: newMessage,
      sender: "Me", // Assuming "Me" as the sender for new messages
      timestamp: new Date(),
    };
    setMessages((prevMessages) => [...prevMessages, newMsg]);
    setNewMessage("");
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((message) => (
          <div key={message.id} className="mb-4">
            <div className="font-bold">{message.sender}</div>
            <div>{message.content}</div>
            <div className="text-sm text-gray-500">
              {message.timestamp.toLocaleString()}
            </div>
          </div>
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
    </div>
  );
}
