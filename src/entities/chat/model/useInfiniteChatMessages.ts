import { useInfiniteScroll } from "@/shared";
import { ChatMessage } from "../types";

interface GetChatMessagesData {
  items: ChatMessage[];
  totalPage: number;
}

export const useInfiniteChatMessages = (chatRoomId: string) => {
  const { data, isLoading, triggerRef, scrollContainerRef } =
    useInfiniteScroll<GetChatMessagesData>({
      fetchFn: async (page, take) => {
        // TODO: 실제 API 연동 시 이 부분을 수정해야 합니다
        const response = await fetch(
          `/api/chat/${chatRoomId}/messages?page=${page}&take=${take}`
        );
        const data = await response.json();

        return {
          items: data.messages ?? [],
          totalPage: data.totalPage,
        };
      },
    });

  return {
    messages: data?.flatMap((item) => item.items) ?? [],
    isLoading,
    triggerRef,
    scrollContainerRef,
  };
};
