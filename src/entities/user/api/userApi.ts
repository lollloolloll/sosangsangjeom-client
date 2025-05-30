// import axios from "axios";

import { mockGetUserResponse } from "@/mocks/userMock";
import { GetUserResponse } from "../types";

/**
 * 내 정보 조회
 * /users/own
 */
export const getUsersOwn = async (): Promise<GetUserResponse> => {
  // const response = await axios.get<GetUserResponse>("/users/own");
  // return response.data;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockGetUserResponse());
    }, 300);
  });
};
