import { GetUserResponse } from "../types";
import api from "@/shared/api";

/**
 * [GET] /users/own
 * 내 정보 조회
 */
export const getUsersOwn = async (): Promise<GetUserResponse> => {
  const response = await api.get<GetUserResponse>("/users/own", {
    requiresAuth: true,
  });
  return response.data;
};
