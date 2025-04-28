import {
  getAgreementRequests,
  GetCollaborationResponseData,
} from "@/entities/collaboration";
import { useInfiniteScroll } from "@/shared";

export const useInfiniteCollaborationRequests = (keyword?: string) => {
  const { data, isLoading, triggerRef, scrollContainerRef } =
    useInfiniteScroll<GetCollaborationResponseData>({
      fetchFn: async (page, take) => {
        const response = await getAgreementRequests({
          keyword,
          page,
          take,
          sort: "CREATED_AT:DESC",
        });

        return {
          items: response.data,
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
