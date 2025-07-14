import { GetStoreData, GetStoreParams, getStores } from "@/entities/store";
import { useInfiniteScroll } from "@/shared";

// page, take는 내부에서 처리하므로 제외하고 나머지만 외부에서 받도록 정의
type StoreFilterParams = Omit<GetStoreParams, "page" | "take">;

/**
 * 상점 무한 스크롤 커스텀 훅
 */
export const useInfiniteStoreRequests = (filters?: StoreFilterParams) => {
  const { data, isLoading, isFetched, triggerRef, scrollContainerRef } =
    useInfiniteScroll<GetStoreData>({
      fetchFn: async (page, take) => {
        const response = await getStores({
          page,
          take,
          ...filters,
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
    isFetched,
    triggerRef,
    scrollContainerRef,
  };
};
