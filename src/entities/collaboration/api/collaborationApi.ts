import {
  GetAgreementsData,
  GetAgreementsParams,
  GetAgreementsRecommendData,
  GetAgreementsRecommendParams,
  GetAgreementsReviewsData,
  GetAgreementsReviewsKeywordData,
  GetAgreementsReviewsKeywordParams,
  GetAgreementsReviewsParams,
  GetAgreementsStoreParams,
  GetAgreementsUniqueData,
  GetAgreementsUniqueParams,
  GetAgreementTypesData,
  GetAgreementTypesParams,
  PostAgreementsData,
  PostAgreementsParticipantsData,
  PostAgreementsParticipantsRequest,
  PostAgreementsRequest,
} from "../types";
import api from "@/shared/api";
import { ApiResponse, PaginatedApiResponse } from "@/shared";

/**
 * [GET] /agreements-types
 * 협업 타입 목록 조회
 */
export const getAgreementTypesRequests = async (
  params: GetAgreementTypesParams
): Promise<PaginatedApiResponse<GetAgreementTypesData[]>> => {
  const response = await api.get<PaginatedApiResponse<GetAgreementTypesData[]>>(
    "/agreements-types",
    { params }
  );
  console.log(response.data);
  return response.data;
};

/**
 * [POST] /agreements
 * 협업 요청 생성
 */
export const postAgreements = async (
  payload: PostAgreementsRequest
): Promise<ApiResponse<PostAgreementsData>> => {
  const response = await api.post<ApiResponse<PostAgreementsData>>(
    "/agreements",
    payload
  );
  console.log(response.data);
  return response.data;
};

/**
 * [GET] /agreements
 * 협약 요청 목록 조회
 */
export const getAgreementRequests = async (
  params: GetAgreementsParams
): Promise<PaginatedApiResponse<GetAgreementsData[]>> => {
  const response = await api.get<PaginatedApiResponse<GetAgreementsData[]>>(
    "/agreements",
    {
      params,
    }
  );
  console.log(response.data);
  return response.data;
};

/**
 * [GET] /agreements/{id}
 * 협업 요청 단일 조회
 */
export const getAgreementUniqueRequests = async (
  params: GetAgreementsUniqueParams
): Promise<ApiResponse<GetAgreementsUniqueData>> => {
  const response = await api.get<ApiResponse<GetAgreementsUniqueData>>(
    `/agreements/${params.id}`
  );
  console.log(response.data);
  return response.data;
};

/**
 * [GET] /agreements/recommend
 * 협업 요청 추천 목록 조회
 */
export const getAgreementsRecommendRequests = async (
  params: GetAgreementsRecommendParams
): Promise<PaginatedApiResponse<GetAgreementsRecommendData[]>> => {
  const response = await api.get<
    PaginatedApiResponse<GetAgreementsRecommendData[]>
  >("/agreements/recommend", {
    params,
  });
  console.log(response.data);
  return response.data;
};

/**
 * [GET] /agreements/store/detail/{storeId}
 * 협업 요청 상점 상세에서 조회
 */
export const getAgreementsStoreRequests = async (
  params: GetAgreementsStoreParams
): Promise<ApiResponse<GetAgreementsUniqueData[]>> => {
  const response = await api.get<ApiResponse<GetAgreementsUniqueData[]>>(
    `/agreements/store/detail/${params.storeId}`,
    {
      params,
    }
  );
  console.log(response.data);
  return response.data;
};

/**
 * [GET] /agreements-reviews
 * 협업 리뷰 목록 조회
 */
export const getAgreementsReviewsRequests = async (
  params: GetAgreementsReviewsParams
): Promise<PaginatedApiResponse<GetAgreementsReviewsData[]>> => {
  const response = await api.get<
    PaginatedApiResponse<GetAgreementsReviewsData[]>
  >("/agreements-reviews", {
    params,
  });
  console.log(response.data);
  return response.data;
};

/**
 * [GET] /agreements-reviews/{id}
 * 협업 리뷰 후기 키워드 집계
 */
export const getAgreementsReviewsKeywordRequests = async (
  params: GetAgreementsReviewsKeywordParams
): Promise<ApiResponse<GetAgreementsReviewsKeywordData>> => {
  const response = await api.get<ApiResponse<GetAgreementsReviewsKeywordData>>(
    `/agreements-reviews/${params.targetId}`,
    {
      params,
    }
  );
  console.log(response.data);
  return response.data;
};

/**
 * [POST] /agreements-participants
 * 협업 참여자 생성
 */
export const postAgreementsParticipants = async (
  payload: PostAgreementsParticipantsRequest
): Promise<ApiResponse<PostAgreementsParticipantsData>> => {
  const response = await api.post<ApiResponse<PostAgreementsParticipantsData>>(
    "/agreements-participants",
    payload
  );
  console.log(response.data);
  return response.data;
};
