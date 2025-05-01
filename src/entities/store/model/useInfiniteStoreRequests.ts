import { GetStoreData, getStores } from "@/entities/store";
import { useInfiniteScroll } from "@/shared";

export const useInfiniteStoreRequests = (name?: string) => {
  const { data, isLoading, isFetched, triggerRef, scrollContainerRef } =
    useInfiniteScroll<GetStoreData>({
      fetchFn: async (page, take) => {
        const response = await getStores({
          name,
          page,
          take,
        });

        return {
          items: response.data,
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
