// "use client";

// import { useEffect, useState, useRef } from "react";
// import { useParams, useRouter } from "next/navigation";
// import SendButton from "@icons/36/sendButton.svg";
// import Header from "@/widgets/header/ui/Header";
// import {
//   ChatRoomMessageItem,
//   ChatRoomCollaboration,
//   ChatRoom,
//   ChatRoomSidebar,
//   useInfiniteChatMessages,
//   GetChatMessageData,
// } from "@/entities/chat/";
// import { mockPostChatMessages, mockGetChatRoomDetail } from "@/mocks/chatMock";
// import { usersMock } from "@/mocks";

export default function ChatRoomPage() {
  // const params = useParams();
  // const router = useRouter();
  // const chatId = params.chatId as string;
  // const [newMessage, setNewMessage] = useState("");
  // const [chatRoomData, setChatRoomData] = useState<ChatRoom | null>(null);
  // const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  // const currentUserId = 1;
  // const { messages, isLoading, triggerRef, scrollContainerRef } =
  //   useInfiniteChatMessages(chatId);
  // useEffect(() => {
  //   const response = mockGetChatRoomDetail(parseInt(chatId));
  //   if (response.resultCode === 200000 && response.data) {
  //     setChatRoomData(response.data as ChatRoom);
  //   }
  // }, [chatId]);
  // const handleBackClick = () => {
  //   router.back();
  // };
  // const handleHamburgerClick = () => {
  //   setIsSideBarOpen(true);
  // };
  // const handleCloseSideBar = () => {
  //   setIsSideBarOpen(false);
  // };
  // const textareaRef = useRef<HTMLTextAreaElement>(null);
  // const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
  //   const textarea = textareaRef.current;
  //   if (textarea) {
  //     textarea.style.height = "auto";
  //     textarea.style.height = textarea.scrollHeight + "px";
  //   }
  //   setNewMessage(e.currentTarget.value);
  // };
  // const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
  //   if (e.key === "Enter" && e.ctrlKey) {
  //     e.preventDefault();
  //     handleSendMessage();
  //   }
  // };
  // const handleSendMessage = async () => {
  //   if (!newMessage.trim()) return;
  //   const newMsgContent = newMessage;
  //   setNewMessage("");
  //   if (textareaRef.current) {
  //     textareaRef.current.style.height = "auto";
  //   }
  //   const request = {
  //     chatRoomId: parseInt(chatId),
  //     senderId: currentUserId,
  //     content: newMsgContent,
  //     imageUrl: undefined,
  //   };
  //   const response = mockPostChatMessages(request);
  //   if (response.resultCode === 200000) {
  //     // TODO: 메시지 추가 로직 수정 필요
  //     console.log("메시지 전송 성공");
  //   } else {
  //     console.error("메시지 전송 실패:", response.message);
  //   }
  // };
  // return (
  //   <div className="flex flex-col h-screen bg-gray-200">
  //     <Header
  //       variant="chatDetail"
  //       title={chatRoomData?.title || "채팅방"}
  //       onBackClick={handleBackClick}
  //       onHamburgerClick={handleHamburgerClick}
  //       className={"bg-white border-b border-gray-200 px-2"}
  //     />
  //     <div>
  //       {chatRoomData?.agreements && (
  //         <ChatRoomCollaboration
  //           id={chatRoomData.agreements.id}
  //           title={chatRoomData.agreements.title}
  //           description={chatRoomData.agreements.contentHtml}
  //           collaborationType={
  //             [
  //               chatRoomData.agreements.agreementsType?.value,
  //               chatRoomData.agreements.agreementsCategory?.value,
  //             ].filter(Boolean) as string[]
  //           }
  //           state={chatRoomData.agreements.progressState}
  //         />
  //       )}
  //     </div>
  //     <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4">
  //       {messages
  //         ?.slice()
  //         .reverse()
  //         .map((message: GetChatMessageData) => {
  //           const senderUser = usersMock.find(
  //             (user) => user.id === message.senderId
  //           );
  //           return (
  //             <ChatRoomMessageItem
  //               key={message.id}
  //               senderProfile={senderUser?.profileImageUrl || undefined}
  //               senderName={senderUser?.name || "알 수 없음"}
  //               lastMessage={message.content}
  //               lastMessageTime={message.createdAt}
  //               isMine={message.senderId === currentUserId}
  //               readMemberCount={message.readMemberCount}
  //             />
  //           );
  //         })}
  //       {isLoading && <div className="text-center py-4">로딩 중...</div>}
  //       <div ref={triggerRef} className="h-10" />
  //     </div>
  //     <div className="border-t p-4 ">
  //       <div className="flex items-end gap-2">
  //         <textarea
  //           ref={textareaRef}
  //           value={newMessage}
  //           onInput={handleInput}
  //           onKeyDown={handleKeyDown}
  //           className="flex-1 border rounded-lg px-4 py-2 resize-none min-h-10 max-h-32 overflow-y-auto"
  //           placeholder="메시지를 입력하세요..."
  //           rows={1}
  //         />
  //         <button
  //           type="button"
  //           onClick={newMessage ? handleSendMessage : undefined}
  //           disabled={!newMessage}
  //           className={`w-10.5 h-10.5 rounded-full flex items-center justify-center transition
  //   ${
  //     newMessage
  //       ? "bg-Chateau-Green-400 cursor-pointer opacity-100"
  //       : "bg-gray-200 cursor-default opacity-40"
  //   }
  // `}
  //         >
  //           <SendButton width={42} height={42} />
  //         </button>
  //       </div>
  //     </div>
  //     <ChatRoomSidebar
  //       isOpen={isSideBarOpen}
  //       onClose={handleCloseSideBar}
  //       chatRoomTitle={chatRoomData?.title || "채팅방"}
  //       participantCount={chatRoomData?.chatMember?.length || 0}
  //       participantProfileImages={
  //         chatRoomData?.chatMember?.map((member) => {
  //           const user = usersMock.find((u) => u.id === member.userId);
  //           return user?.profileImageUrl || "";
  //           return user?.profileImageUrl || "";
  //         }) || []
  //       }
  //       participantNames={
  //         chatRoomData?.chatMember?.map((member) => {
  //           const user = usersMock.find((u) => u.id === member.userId);
  //           return user?.name || `참가자 ${member.userId}`;
  //         }) || []
  //       }
  //       participantList={
  //         chatRoomData?.chatMember?.map((member) => {
  //           const user = usersMock.find((u) => u.id === member.userId);
  //           return {
  //             userId: member.userId,
  //             name: user?.name || `참가자 ${member.userId}`,
  //             profileImageUrl: user?.profileImageUrl || undefined,
  //           };
  //         }) || []
  //       }
  //       currentUserId={currentUserId}
  //     />
  //   </div>
  // );
}
