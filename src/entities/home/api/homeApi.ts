import { GetBannersData, GetBannersParams } from "../types";
import { PaginatedApiResponse } from "@/shared";
import api from "@/shared/api";

/**
 * [GET] /banners
 * 배너 목록 조회
 */
export const getBannersRequests = async (
  params: GetBannersParams
): Promise<PaginatedApiResponse<GetBannersData[]>> => {
  const response = await api.get<PaginatedApiResponse<GetBannersData[]>>(
    "/banners",
    {
      params,
    }
  );
  console.log(response.data);
  return response.data;
};
