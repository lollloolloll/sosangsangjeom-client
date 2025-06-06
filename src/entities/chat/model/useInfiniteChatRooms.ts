import { GetChatRoomsData, getChatRooms } from "@/entities/chat";
import { useInfiniteScroll } from "@/shared";

export const useInfiniteChatRequests = () => {
  const { data, isLoading, triggerRef, scrollContainerRef } =
    useInfiniteScroll<GetChatRoomsData>({
      fetchFn: async (page, take) => {
        const response = await getChatRooms({
          page,
          take,
          sort: "CREATED_AT:DESC",
        });
        return {
          items: response.data ?? [],
          totalPage: response.meta.totalPage,
        };
      },
    });

  return {
    data,
    isLoading,
    triggerRef,
    scrollContainerRef,
  };
};
