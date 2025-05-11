// import axios from "axios";
import { PutInitialUserRequest } from "../types";
import { mockPutInitialUser } from "@/mocks/userMock";
import { BasicResponse } from "@/shared";

/**
 * (소셜 게스트 전용)초기 정보 업데이트
 * PUT: /users/initial
 */
export const putInitialUser = async (
  payload: PutInitialUserRequest
): Promise<BasicResponse> => {
  // const response = await axios.put<BasicResponse>("/users/initial", payload);
  // return response.data;

  return mockPutInitialUser(payload);
};
