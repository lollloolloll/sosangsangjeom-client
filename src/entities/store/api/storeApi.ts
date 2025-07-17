import {
  StoreData,
  GetStoreParams,
  GetStoreSearchParams,
  GetStoreUniqueParams,
  StoreUniqueData,
  GetStorRecommendParams,
} from "../types";
import api from "@/shared/api";
import { ApiResponse, PaginatedApiResponse } from "@/shared";

/**
 * [GET] /stores
 * 상점 목록 조회
 */
export const getStores = async (
  params: GetStoreParams
): Promise<PaginatedApiResponse<StoreData[]>> => {
  const response = await api.get<PaginatedApiResponse<StoreData[]>>("/stores", {
    params,
  });
  return response.data;
};

/**
 * [GET] /stores/{id}
 * 상점 단일 조회
 */
export const getStoreUnique = async (
  params: GetStoreUniqueParams
): Promise<ApiResponse<StoreUniqueData>> => {
  const response = await api.get<ApiResponse<StoreUniqueData>>(
    `/stores/${params.id}`
  );
  return response.data;
};

/**
 * [GET] /stores/initial/search
 * 상점 검색
 */
export const getStoresSearch = async (
  params: GetStoreSearchParams
): Promise<ApiResponse<StoreData>> => {
  const response = await api.get<ApiResponse<StoreData>>(
    "/stores/initial/search",
    {
      params,
    }
  );
  console.log(response);
  return response.data;
};

/**
 * [GET] /stores/recommend
 * 상점 추천 목록 조회
 */
export const getStoresRecommend = async (
  params: GetStorRecommendParams
): Promise<PaginatedApiResponse<StoreData[]>> => {
  const response = await api.get<PaginatedApiResponse<StoreData[]>>(
    "/stores/recommend",
    {
      params,
    }
  );
  return response.data;
};
