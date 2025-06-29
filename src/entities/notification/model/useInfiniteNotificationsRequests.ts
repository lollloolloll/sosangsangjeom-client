import { getNotificationsList } from "@/entities/notification/api/notificationApi";
import { Notification } from "@/entities/notification/types";
import { useInfiniteScroll } from "@/shared";

export const useInfiniteNotificationsRequests = () => {
  const { data, isLoading, isFetched, triggerRef, scrollContainerRef } =
    useInfiniteScroll<Notification>({
      fetchFn: async (page, take) => {
        const response = await getNotificationsList({
          page,
          take,
        });

        return {
          items: response.data ?? [],
          totalPage: response.meta.totalPage,
        };
      },
    });

  const isEmpty = isFetched && data.length === 0;

  return {
    data,
    isLoading,
    isEmpty,
    triggerRef,
    scrollContainerRef,
  };
};
