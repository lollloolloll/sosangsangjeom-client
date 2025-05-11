// import axios from "axios";
import {
  mockGetStoreResponse,
  mockGetStoreUniqueResponse,
} from "@/mocks/storeMock";
import {
  GetStoreRequest,
  GetStoreResponse,
  GetStoreUniqueResponse,
} from "../types";

/**
 * 상점 목록 조회
 * /stores
 */
export const getStores = async (
  params: GetStoreRequest
): Promise<GetStoreResponse> => {
  // const response = await axios.get<GetStoreResponse>("/stores", { params });
  // return response.data;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockGetStoreResponse(params));
    }, 300);
  });
};

/**
 * 상점 단일 조회
 * /stores/{id}
 */
export const getStoreUnique = async (
  storeId: number
): Promise<GetStoreUniqueResponse> => {
  // const response = await axios.get<GetStoreUniqueResponse>(`/stores/${storeId}`);
  // return response.data;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockGetStoreUniqueResponse(storeId));
    }, 300);
  });
};
