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
  filters: NotificationFilters
) => {
  const [data, setData] = useState<GetNotificationData[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetched, setIsFetched] = useState(false);
  const take = 10;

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
      setData((prev) => [...prev, ...newItems]);
      setPage((p) => p + 1);
      setHasMore(page < response.meta.totalPage);
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    } finally {
      setIsLoading(false);
    }
  }, [filters, isLoading, hasMore, page]);

  useEffect(() => {
    const fetchForNewTab = async () => {
      setData([]);
      setPage(1);
      setHasMore(true);
      setIsFetched(false);
      setIsLoading(true);
      try {
        const response = await getNotificationsList({
          ...filters,
          page: 1,
          take,
        });
        const newItems = Array.isArray(response.data) ? response.data : [];
        setData(newItems);
        setPage(2);
        setHasMore(1 < response.meta.totalPage);
        setIsFetched(true);
      } catch (error) {
        console.error("Failed to fetch notifications", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchForNewTab();
  }, [filters.tap]);

  const { triggerRef, scrollContainerRef } = useInfiniteScroll({
    fetchFn: async () => {
      await loadMoreForScroll();
      return { items: [], totalPage: 0 }; // Dummy return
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
