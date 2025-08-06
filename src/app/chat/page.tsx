// "use client";

// import Header from "@/widgets/header/ui/Header";
// import { ChatRoomItem, useInfiniteChatRoomRequests } from "@/entities/chat";
// import { ChatType } from "@/entities/chat/types";
// import { TabList, Button } from "@/shared/";
// import { useState, useMemo } from "react";
// import { useRouter } from "next/navigation";

export default function ChatPage() {
  // const [selectedChatType, setSelectedChatType] = useState<ChatType>(
  //   ChatType.PERSONAL
  // );
  // const {
  //   data: pages,
  //   isLoading,
  //   isFetched,
  //   triggerRef,
  //   scrollContainerRef,
  // } = useInfiniteChatRoomRequests();
  // const filteredChatRooms = useMemo(() => {
  //   if (!pages) return [];
  //   return pages.filter((room) => room.type === selectedChatType);
  // }, [pages, selectedChatType]);
  // const router = useRouter();
  // const isInitialLoading = isLoading && !isFetched;
  // const isFetchingNextPage = isLoading && pages?.length > 0;
  // const renderChatList = () => {
  //   if (filteredChatRooms.length === 0) {
  //     return (
  //       <div className="h-full flex flex-col justify-center items-center bg-white">
  //         <div className="flex flex-col items-center gap-8 text-center">
  //           <div>
  //             <p className="text-body text-gray-700">생성된 채팅방이 없어요</p>
  //             <p className="text-subheadline text-gray-500 mt-1">
  //               {`관심있는 ${
  //                 selectedChatType === ChatType.PERSONAL ? "상점" : "협업"
  //               }에 연락해 보세요`}
  //             </p>
  //           </div>
  //           <Button
  //             variant="secondary"
  //             size="lg"
  //             onClick={() => {
  //               const path =
  //                 selectedChatType === ChatType.PERSONAL
  //                   ? "/store"
  //                   : "/collaborations";
  //               router.push(path);
  //             }}
  //           >
  //             {`${
  //               selectedChatType === ChatType.PERSONAL ? "상점" : "협업"
  //             } 보러가기`}
  //           </Button>
  //         </div>
  //       </div>
  //     );
  //   }
  //   return filteredChatRooms.map((room) => (
  //     <ChatRoomItem
  //       key={room.id}
  //       thumbnailUrl={room.chatMember[0]?.userProfileImage || undefined}
  //       chatRoomName={room.title}
  //       lastMessage={room.chatMessage[0]?.content || ""}
  //       lastMessageTime={
  //         room.chatMessage[0]?.createdAt
  //           ? new Date(room.chatMessage[0].createdAt).toLocaleDateString(
  //               "ko-KR",
  //               {
  //                 month: "long",
  //                 day: "numeric",
  //               }
  //             )
  //           : ""
  //       }
  //       unreadMessageCount={room.unreadMessageCount}
  //       onClick={() => {
  //         router.push(`/chat/${room.id}`);
  //       }}
  //     />
  //   ));
  // };
  // return (
  //   <div className="h-screen flex flex-col bg-gray-200">
  //     <div className="bg-white">
  //       <Header
  //         variant="chat"
  //         onBackClick={() => router.back()}
  //         onSearchClick={() => {}}
  //         className="px-2"
  //       />
  //       <TabList
  //         tabs={["개인", "협업"]}
  //         selected={selectedChatType === ChatType.PERSONAL ? 0 : 1}
  //         onChange={(index) => {
  //           setSelectedChatType(
  //             index === 0 ? ChatType.PERSONAL : ChatType.GROUP
  //           );
  //         }}
  //       />
  //     </div>
  //     <div ref={scrollContainerRef} className="flex-1 overflow-y-auto">
  //       {isInitialLoading && (
  //         <div className="h-full flex justify-center items-center">
  //           <p>채팅방 목록을 불러오는 중...</p>
  //         </div>
  //       )}
  //       {isFetched && renderChatList()}
  //       <div ref={triggerRef} className="h-10 w-full" />
  //       {isFetchingNextPage && (
  //         <div className="flex justify-center items-center p-4">
  //           <p>더 불러오는 중...</p>
  //         </div>
  //       )}
  //     </div>
  //   </div>
  // );
}
