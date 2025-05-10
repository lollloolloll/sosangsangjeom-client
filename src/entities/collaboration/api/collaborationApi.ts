// import axios from "axios";
import { mockGetCollaboration } from "@/mocks/collaborationMock";
import { GetCollaborationRequest, GetCollaborationResponse } from "../types";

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
