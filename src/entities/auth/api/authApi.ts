import {
  GetNaverSearchParams,
  GetNaverSearchResponse,
  GetTermsResponse,
  PutInitialUserRequest,
} from "../types";
import { BasicResponse } from "@/shared";
import api from "@/shared/api";

/**
 * [PUT] /users/initial
 * (소셜 게스트 전용) 초기 정보 업데이트
 */
export const putInitialUser = async (
  payload: PutInitialUserRequest
): Promise<BasicResponse> => {
  const response = await api.put<BasicResponse>("/users/initial", payload);
  return response.data;
};

/**
 * [GET] /naver-search/local
 * 네이버 장소 검색
 */
export const getNaverSearch = async (
  params: GetNaverSearchParams
): Promise<GetNaverSearchResponse> => {
  const response = await api.get<GetNaverSearchResponse>(
    "/naver-search/local",
    {
      params,
    }
  );
  console.log(response);
  return response.data;
};

/**
 * [GET] /terms
 * 약관 조회
 */
export const getTerms = async (): Promise<GetTermsResponse> => {
  const response = await api.get<GetTermsResponse>("/terms");
  console.log(response);
  return response.data;
};
