'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/widgets/header/ui/Header';
import {
  ChatRoomMessageItem,
  ChatRoomCollaboration,
  ChatRoom,
  ChatRoomSidebar,
  useInfiniteChatMessages,
  GetChatMessageData,
} from '@/entities/chat/';
import { mockPostChatMessages, mockGetChatRoomDetail } from '@/mocks/chatMock';
import { usersMock } from '@/mocks';

export default function ChatRoomPage() {
  const params = useParams();
  const router = useRouter();
  const chatId = params.chatId as string;
  const [newMessage, setNewMessage] = useState('');
  const [chatRoomData, setChatRoomData] = useState<ChatRoom | null>(null);
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  const currentUserId = 1;

  const { messages, isLoading, triggerRef, scrollContainerRef } =
    useInfiniteChatMessages(chatId);

  useEffect(() => {
    const response = mockGetChatRoomDetail(parseInt(chatId));
    if (response.resultCode === 200000 && response.data) {
      setChatRoomData(response.data as ChatRoom);
    }
  }, [chatId]);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const newMsgContent = newMessage;
    setNewMessage('');

    const request = {
      chatRoomId: parseInt(chatId),
      senderId: currentUserId,
      content: newMsgContent,
      imageUrl: undefined,
    };

    const response = mockPostChatMessages(request);

    if (response.resultCode === 200000) {
      // TODO: 메시지 추가 로직 수정 필요
      console.log('메시지 전송 성공');
    } else {
      console.error('메시지 전송 실패:', response.message);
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
        title={chatRoomData?.title || '채팅방'}
        onBackClick={handleBackClick}
        onHamburgerClick={handleHamburgerClick}
        className={'bg-white border-b border-gray-200 px-2'}
      />
      <div>
        {chatRoomData?.agreements && (
          <ChatRoomCollaboration
            id={chatRoomData.agreements.id}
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
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4">
        {messages
          ?.slice()
          .reverse()
          .map((message: GetChatMessageData) => {
            const senderUser = usersMock.find(
              (user) => user.id === message.senderId
            );
            return (
              <ChatRoomMessageItem
                key={message.id}
                senderProfile={senderUser?.profileImageUrl || undefined}
                senderName={senderUser?.name || '알 수 없음'}
                lastMessage={message.content}
                lastMessageTime={message.createdAt}
                isMine={message.senderId === currentUserId}
                readMemberCount={message.readMemberCount}
              />
            );
          })}
        {isLoading && <div className="text-center py-4">로딩 중...</div>}
        <div ref={triggerRef} className="h-10" />
      </div>

      <div className="border-t p-4 ">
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
            className="bg-Chateau-Green-400 text-white px-4 py-2 rounded-lg"
          >
            전송
          </button>
        </div>
      </div>
      <ChatRoomSidebar
        isOpen={isSideBarOpen}
        onClose={handleCloseSideBar}
        chatRoomTitle={chatRoomData?.title || '채팅방'}
        participantCount={chatRoomData?.chatMember?.length || 0}
        participantProfileImages={
          chatRoomData?.chatMember?.map((member) => {
            const user = usersMock.find((u) => u.id === member.userId);
            return user?.profileImageUrl || '';
          }) || []
        }
        participantNames={
          chatRoomData?.chatMember?.map((member) => {
            const user = usersMock.find((u) => u.id === member.userId);
            return user?.name || `참가자 ${member.userId}`;
          }) || []
        }
        participantList={
          chatRoomData?.chatMember?.map((member) => {
            const user = usersMock.find((u) => u.id === member.userId);
            return {
              userId: member.userId,
              name: user?.name || `참가자 ${member.userId}`,
              profileImageUrl: user?.profileImageUrl || undefined,
            };
          }) || []
        }
        currentUserId={currentUserId}
      />
    </div>
  );
}
