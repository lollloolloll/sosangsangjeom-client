import {
  Store,
  GetStoreData,
  GetStoreParams,
  GetStoreSearchParams,
  GetStoreUniqueParams,
  GetStoreUniqueData,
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
): Promise<PaginatedApiResponse<GetStoreData[]>> => {
  const response = await api.get<PaginatedApiResponse<GetStoreData[]>>(
    "/stores",
    {
      params,
    }
  );
  console.log(response.data);
  return response.data;
};

/**
 * [GET] /stores/{id}
 * 상점 단일 조회
 */
export const getStoreUnique = async (
  params: GetStoreUniqueParams
): Promise<ApiResponse<GetStoreUniqueData>> => {
  const response = await api.get<ApiResponse<GetStoreUniqueData>>(
    `/stores/${params.id}`
  );
  console.log(response.data);
  return response.data;
};

/**
 * [GET] /stores/initial/search
 * 상점 검색
 */
export const getStoresSearch = async (
  params: GetStoreSearchParams
): Promise<ApiResponse<Store>> => {
  const response = await api.get<ApiResponse<Store>>("/stores/initial/search", {
    params,
  });
  console.log(response);
  return response.data;
};

/**
 * [GET] /stores/recommend
 * 상점 추천 목록 조회
 */
export const getStoresRecommend = async (
  params: GetStorRecommendParams
): Promise<PaginatedApiResponse<Store[]>> => {
  const response = await api.get<PaginatedApiResponse<Store[]>>(
    "/stores/recommend",
    {
      params,
    }
  );
  console.log(response.data);
  return response.data;
};
