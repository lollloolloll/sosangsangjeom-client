import { getNotificationsList } from "@/entities/notification/api/notificationApi";
import {
  GetNotificationData,
  NOTIFICATION_TAP_CATEGORY,
} from "@/entities/notification/types";
import { useInfiniteScroll } from "@/shared";
import { useState, useEffect, useCallback } from "react";

export interface NotificationFilters {
  tap: NOTIFICATION_TAP_CATEGORY;
  infoAlarmTypeId?: number;
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC";
}

export const useInfiniteNotificationsRequests = (
  filters: NotificationFilters,
  key: NOTIFICATION_TAP_CATEGORY // Add a key prop to trigger re-initialization
) => {
  const [data, setData] = useState<GetNotificationData[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetched, setIsFetched] = useState(false);
  const take = 10;

  // Reset state when the key changes
  useEffect(() => {
    setData([]);
    setPage(1);
    setHasMore(true);
    setIsFetched(false);
    setIsLoading(false); // Ensure loading is false on reset
  }, [key]);

  const loadMoreForScroll = useCallback(async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    try {
      const response = await getNotificationsList({
        ...filters,
        page: page,
        take,
      });
      const newItems = Array.isArray(response.data) ? response.data : [];
      setData((prev) => {
        const existingIds = new Set(prev.map((item) => item.id));
        const filteredNewItems = newItems.filter(
          (item) => !existingIds.has(item.id)
        );
        return [...prev, ...filteredNewItems];
      });
      setPage((p) => p + 1);
      setHasMore(page < response.meta.totalPage);
      if (!isFetched) setIsFetched(true); // Mark as fetched after first successful load
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    } finally {
      setIsLoading(false);
    }
  }, [filters, isLoading, hasMore, page, isFetched]);

  // Initial fetch when key changes or component mounts
  useEffect(() => {
    loadMoreForScroll();
  }, [key, loadMoreForScroll]); // Depend on key and loadMoreForScroll

  const { triggerRef, scrollContainerRef } = useInfiniteScroll({
    fetchFn: async () => {
      await loadMoreForScroll();
      return { items: [], totalPage: 0 };
    },
    initialPage: 1,
    take: take,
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
