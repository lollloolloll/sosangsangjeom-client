import { getNotificationsList } from "@/entities/notification/api/notificationApi";
import {
  GetNotificationData,
  NOTIFICATION_TAP_CATEGORY,
} from "@/entities/notification/types";
import { useInfiniteScroll } from "@/shared";

export interface NotificationFilters {
  tap: NOTIFICATION_TAP_CATEGORY;
  infoAlarmTypeId?: number;
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC";
}

export const useInfiniteNotificationsRequests = (
  filters: NotificationFilters
) => {
  const { data, isLoading, isFetched, triggerRef, scrollContainerRef } =
    useInfiniteScroll<GetNotificationData>({
      fetchFn: async (page, take) => {
        const response = await getNotificationsList({
          ...filters,
          page,
          take,
        });

        return {
          items: Array.isArray(response.data) ? response.data : [],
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
