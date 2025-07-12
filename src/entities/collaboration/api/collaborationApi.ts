import { mockGetAgreements } from "@/mocks/collaborationMock";
import {
  GetAgreementsData,
  GetAgreementsParams,
  GetAgreementsUniqueData,
  GetAgreementsUniqueParams,
  GetAgreementTypesData,
  GetAgreementTypesParams,
  PostAgreementsData,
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
): Promise<PaginatedApiResponse<GetAgreementTypesData>> => {
  const response = await api.get<PaginatedApiResponse<GetAgreementTypesData>>(
    "/agreements-types",
    { params }
  );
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
  return response.data;
};

/**
 * [GET] /agreements
 * 협약 요청 목록 조회
 */
export const getAgreementRequests = async (
  params: GetAgreementsParams
): Promise<PaginatedApiResponse<GetAgreementsData>> => {
  const response = await api.get<PaginatedApiResponse<GetAgreementsData>>(
    "/agreements",
    {
      params,
    }
  );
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
  return response.data;
};
