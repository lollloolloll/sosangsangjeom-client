// import axios from "axios";
import {
  mockGetCollaboration,
  mockGetCollaborationUniqueResponse,
} from "@/mocks/collaborationMock";
import {
  GetCollaborationRequest,
  GetCollaborationResponse,
  GetCollaborationUniqueResponse,
} from "../types";

/**
 * 협약 요청 목록 조회
 * GET: /agreements-requests
 */
export const getAgreementRequests = async (
  params: GetCollaborationRequest
): Promise<GetCollaborationResponse> => {
  // const response = await axios.get<GetCollaborationResponse>(
  //   "/agreements-requests",
  //   {
  //     params,
  //   }
  // );
  // return response.data;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockGetCollaboration(params));
    }, 300);
  });
};

/**
 * 협약 요청 단일 조회
 * GET: /agreements-requests/{id}
 */
export const getAgreementUniqueRequests = async (
  collaborationId: number
): Promise<GetCollaborationUniqueResponse> => {
  // const response = await axios.get<GetCollaborationUniqueResponse>(
  //   "/agreements-requests",
  //   {
  //     params,
  //   }
  // );
  // return response.data;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockGetCollaborationUniqueResponse(collaborationId));
    }, 300);
  });
};
