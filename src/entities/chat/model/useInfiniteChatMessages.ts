// import { useInfiniteScroll } from "@/shared";
// import { GetChatMessageData } from "../types";
// import { mockGetChatRoomMessages } from "@/mocks/chatMock";

// export const useInfiniteChatMessages = (chatRoomId: string) => {
//   const { data, isLoading, triggerRef, scrollContainerRef } =
//     useInfiniteScroll<GetChatMessageData>({
//       fetchFn: async (page, take) => {
//         const response = mockGetChatRoomMessages(
//           parseInt(chatRoomId),
//           page,
//           take
//         );

//         return {
//           items: response.data,
//           totalPage: response.meta.totalPage,
//         };
//       },
//     });

//   return {
//     messages: data,
//     isLoading,
//     triggerRef,
//     scrollContainerRef,
//   };
// };
