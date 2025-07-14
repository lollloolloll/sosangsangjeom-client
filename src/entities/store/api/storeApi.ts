import { mockGetStoresUnique } from "@/mocks/storeMock";
import {
  GetStoreData,
  GetStoreParams,
  GetStoreSearchParams,
  GetStoreSearchResponse,
  GetStoreUniqueParams,
  GetStoreUniqueResponse,
} from "../types";
import api from "@/shared/api";
import { PaginatedApiResponse } from "@/shared";

/**
 * [GET] /stores
 * 상점 목록 조회
 */
export const getStores = async (
  params: GetStoreParams
): Promise<PaginatedApiResponse<GetStoreData[]>> => {
  const response = await api.get<PaginatedApiResponse<GetStoreData[]>>(
    "/stores",
    { params }
  );
  return response.data;
};

/**
 * 상점 단일 조회
 * /stores/{id}
 */
export const getStoreUnique = async (
  storeId: GetStoreUniqueParams
): Promise<GetStoreUniqueResponse> => {
  // const response = await axios.get<GetStoreUniqueResponse>(`/stores/${storeId}`);
  // return response.data;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockGetStoresUnique(storeId));
    }, 300);
  });
};

/**
 * [GET] /stores/initial/search
 * 상점 검색
 */
export const getStoresSearch = async (
  params: GetStoreSearchParams
): Promise<GetStoreSearchResponse> => {
  const response = await api.get<GetStoreSearchResponse>(
    "/stores/initial/search",
    {
      params,
    }
  );
  console.log(response);
  return response.data;
};
