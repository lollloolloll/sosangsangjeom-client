import {
  getAgreementRequests,
  GetAgreementsData,
} from "@/entities/collaboration";
import { useInfiniteScroll } from "@/shared";

export const useInfiniteCollaborationRequests = (keyword?: string) => {
  const { data, isLoading, isFetched, triggerRef, scrollContainerRef } =
    useInfiniteScroll<GetAgreementsData>({
      fetchFn: async (page, take) => {
        const response = await getAgreementRequests({
          search: keyword,
          page,
          take,
          sort: "CREATED_AT:DESC",
        });

        return {
          items: Array.isArray(response.data) ? response.data : [],
          totalPage: response.meta.totalPage,
        };
      },
    });

  return {
    data,
    isLoading,
    isFetched,
    triggerRef,
    scrollContainerRef,
  };
};
