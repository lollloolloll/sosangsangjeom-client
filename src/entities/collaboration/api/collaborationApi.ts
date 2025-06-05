// import axios from "axios";
import {
  mockGetAgreements,
  mockGetAgreementsUnique,
} from "@/mocks/collaborationMock";
import {
  GetAgreementsParams,
  GetAgreementsResponse,
  GetAgreementsUniqueParams,
  GetAgreementsUniqueResponse,
} from "../types";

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
 * 협약 요청 단일 조회
 * GET: /agreements-requests/{id}
 */
export const getAgreementUniqueRequests = async (
  collaborationId: GetAgreementsUniqueParams
): Promise<GetAgreementsUniqueResponse> => {
  // const response = await axios.get<GetAgreementsUniqueResponse>(
  //   "/agreements-requests",
  //   {
  //     params,
  //   }
  // );
  // return response.data;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockGetAgreementsUnique(collaborationId));
    }, 300);
  });
};
