// import axios from "axios";
import { mockGetStores, mockGetStoresUnique } from "@/mocks/storeMock";
import {
  GetStoreParams,
  GetStoreResponse,
  GetStoreUniqueParams,
  GetStoreUniqueResponse,
} from "../types";

/**
 * 상점 목록 조회
 * /stores
 */
export const getStores = async (
  params: GetStoreParams
): Promise<GetStoreResponse> => {
  // const response = await axios.get<GetStoreResponse>("/stores", { params });
  // return response.data;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockGetStores(params));
    }, 300);
  });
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
