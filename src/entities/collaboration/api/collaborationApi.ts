import { mockGetAgreements } from "@/mocks/collaborationMock";
import {
  GetAgreementsParams,
  GetAgreementsResponse,
  GetAgreementsUniqueData,
  GetAgreementsUniqueParams,
  PostAgreementsRequest,
  PostAgreementsResponse,
} from "../types";
import api from "@/shared/api";
import { ApiResponse } from "@/shared";

/**
 * [GET] /info/agreements-category
 * 협업 카테고리(메타데이터) 조회
 */
export const infoAgreementsCategory = async () => {
  const response = await api.get("/info/agreements-category");
  return response.data;
};

/**
 * [GET] /info/agreements-type
 * 협업 타입(메타데이터) 조회
 */
export const infoAgreementsType = async () => {
  const response = await api.get("/info/agreements-type");
  return response.data;
};

/**
 * [POST] /agreements
 * 협업 요청 생성
 */
export const postAgreements = async (
  payload: PostAgreementsRequest
): Promise<PostAgreementsResponse> => {
  const response = await api.post<PostAgreementsResponse>(
    "/agreements",
    payload
  );
  return response.data;
};

/**
 * 협약 요청 목록 조회
 * GET: /agreements-requests
 */
export const getAgreementRequests = async (
  params: GetAgreementsParams
): Promise<GetAgreementsResponse> => {
  // const response = await axios.get<GetAgreementsResponse>(
  //   "/agreements-requests",
  //   {
  //     params,
  //   }
  // );
  // return response.data;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockGetAgreements(params));
    }, 300);
  });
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
