// import { GetChatRoomsData, getChatRooms } from "@/entities/chat";
// import { useInfiniteScroll } from "@/shared";

// export const useInfiniteChatRoomRequests = (chatRoomId?: number) => {
//   const { data, isLoading, triggerRef, isFetched, scrollContainerRef } =
//     useInfiniteScroll<GetChatRoomsData>({
//       fetchFn: async (page, take) => {
//         const response = await getChatRooms({
//           page,
//           take,
//           sort: "CREATED_AT:DESC",
//           chatRoomId: chatRoomId,
//         });
//         return {
//           items: response.data ?? [],
//           totalPage: response.meta.totalPage,
//         };
//       },
//     });

//   return {
//     data,
//     isLoading,
//     isFetched,
//     triggerRef,
//     scrollContainerRef,
//   };
// };
