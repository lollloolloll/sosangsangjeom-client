import { GetStoreData, getStores } from "@/entities/store";
import { useInfiniteScroll } from "@/shared";

export const useInfiniteStoreRequests = (name?: string) => {
  const { data, isLoading, triggerRef, scrollContainerRef } =
    useInfiniteScroll<GetStoreData>({
      fetchFn: async (page, take) => {
        const response = await getStores({
          name,
          page,
          take,
        });

        return {
          items: response.data,
          totalPage: 1,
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
