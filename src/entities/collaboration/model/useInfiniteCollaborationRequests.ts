import {
  getAgreementRequests,
  GetAgreementsData,
  GetAgreementsParams,
} from "@/entities/collaboration";
import { useInfiniteScroll } from "@/shared";

export interface CollaborationFilters {
  progressState?: GetAgreementsParams["progressState"];
  agreementsTypeId?: number;
  sort?: GetAgreementsParams["sort"];
  search?: string;
}

export const useInfiniteCollaborationRequests = (
  filters: CollaborationFilters
) => {
  const { data, isLoading, isFetched, triggerRef, scrollContainerRef } =
    useInfiniteScroll<GetAgreementsData>({
      fetchFn: async (page, take) => {
        const response = await getAgreementRequests({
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

  return {
    data,
    isLoading,
    isFetched,
    triggerRef,
    scrollContainerRef,
  };
};
