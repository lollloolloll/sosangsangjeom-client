import {
  GetNaverSearchItem,
  GetNaverSearchParams,
  GetOnboardingsData,
  GetOnboardingsParams,
  GetTermsData,
  PutInitialUserRequest,
} from "../types";
import { ApiResponse, PaginatedApiResponse } from "@/shared";
import api from "@/shared/api";

/**
 * [PUT] /users/initial
 * (소셜 게스트 전용) 초기 정보 업데이트
 */
export const putInitialUser = async (
  payload: PutInitialUserRequest
): Promise<ApiResponse<null>> => {
  const response = await api.put<ApiResponse<null>>("/users/initial", payload);
  return response.data;
};

/**
 * [GET] /naver-search/local
 * 네이버 장소 검색
 */
export const getNaverSearch = async (
  params: GetNaverSearchParams
): Promise<ApiResponse<GetNaverSearchItem>> => {
  const response = await api.get<ApiResponse<GetNaverSearchItem>>(
    "/naver-search/local",
    {
      params,
    }
  );
  console.log(response.data);
  return response.data;
};

/**
 * [GET] /terms
 * 약관 조회
 */
export const getTerms = async (): Promise<ApiResponse<GetTermsData[]>> => {
  const response = await api.get<ApiResponse<GetTermsData[]>>("/terms");
  console.log(response);
  return response.data;
};

/**
 * [GET] /onboardings
 * 온보딩 목록조회
 */
export const getOnboardings = async (
  params: GetOnboardingsParams
): Promise<PaginatedApiResponse<GetOnboardingsData[]>> => {
  const response = await api.get<PaginatedApiResponse<GetOnboardingsData[]>>(
    "/onboardings",
    {
      params,
    }
  );
  console.log(response);
  return response.data;
};
