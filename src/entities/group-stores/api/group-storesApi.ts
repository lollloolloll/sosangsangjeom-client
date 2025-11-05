import { PaginatedApiResponse, ApiResponse } from "@/shared";
import api from "@/shared/api";
import {
  GetGroupStoreData,
  GetGroupStoreParmas,
  GetGroupStoreUniqueData,
  GetGroupStoreUniqueParams,
} from "../types";

/**
 * [GET] /group-stores
 * 골목형 상점가 목록 조회
 */
export const getGroupStoresRequests = async (
  params: GetGroupStoreParmas
): Promise<PaginatedApiResponse<GetGroupStoreData[]>> => {
  const response = await api.get<PaginatedApiResponse<GetGroupStoreData[]>>(
    "/group-stores",
    {
      params,
    }
  );
  console.log(response.data);
  return response.data;
};
/**
 * [GET] /group-stores/{id}
 * 골목형 상점가 단일 조회
 */
export const getGroupStoreUniqueRequests = async (
  params: GetGroupStoreUniqueParams
): Promise<ApiResponse<GetGroupStoreUniqueData>> => {
  const response = await api.get<ApiResponse<GetGroupStoreUniqueData>>(
    `/group-stores/${params.id}`
  );
  console.log(response.data);
  return response.data;
};
