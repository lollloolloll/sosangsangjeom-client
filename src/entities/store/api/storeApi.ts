import {
  Store,
  GetStoreData,
  GetStoreParams,
  GetStoreSearchParams,
  GetStoreUniqueParams,
  GetStoreUniqueData,
  GetStorRecommendParams,
  PostStoreLikesData,
  PostStoreLikesRequest,
  GetStoreLikesData,
  GetStoreLikesParams,
  InfoStoreType, // Import InfoStoreType
  UpdateStoreRequest, // Import UpdateStoreRequest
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

/**
 * [POST] /store-likes
 * 상점 좋아요 생성
 */
export const postStoreLikes = async (
  payload: PostStoreLikesRequest
): Promise<ApiResponse<PostStoreLikesData>> => {
  const response = await api.post<ApiResponse<PostStoreLikesData>>(
    "/store-likes",
    payload
  );
  console.log(response.data);
  return response.data;
};


/**
 * [GET] /store-likes
 * 상점 좋아요 목록 조회
 */
export const getStoreLikes = async (
  params?: GetStoreLikesParams
): Promise<ApiResponse<GetStoreLikesData[]>> => {
  const response = await api.get<ApiResponse<GetStoreLikesData[]>>(
    "/store-likes",

    {
      params,
      requiresAuth: true,
    }
  );
  console.log(response.data);
  return response.data;
};
/*
 *[GET] /info/store-type
 *상점 타입 메타데이터 조회
 */
export const getInfoStoreType = async (): Promise<ApiResponse<InfoStoreType[]>> => {
  const response = await api.get<ApiResponse<InfoStoreType[]>>("/info/store-type");
  console.log(response.data);
  return response.data;
};

/**
 * [PUT] /stores/{id}
 * 상점 수정
 */
export const updateStore = async (
  id: number,
  payload: UpdateStoreRequest
): Promise<ApiResponse<null>> => {
  const response = await api.put<ApiResponse<null>>(`/stores/${id}`, payload, {
    requiresAuth: true,
  });
  console.log(response.data);
  return response.data;
};
