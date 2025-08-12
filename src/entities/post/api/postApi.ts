import { ApiResponse, PaginatedApiResponse } from "@/shared";
import {
  GetPostsData,
  GetPostsParams,
  GetPostsUniqueData,
  GetPostsUniqueParams,
} from "../types";
import api from "@/shared/api";

/**
 * [GET] /posts
 * 게시글 목록 조회
 */
export const getPostsRequests = async (
  params: GetPostsParams
): Promise<PaginatedApiResponse<GetPostsData[]>> => {
  const response = await api.get<PaginatedApiResponse<GetPostsData[]>>(
    "/posts",
    { params }
  );
  console.log(response.data);
  return response.data;
};

/**
 * [GET] /posts/{id}
 * 게시글 단일 조회
 */
export const getPostsUniqueRequest = async (
  params: GetPostsUniqueParams
): Promise<ApiResponse<GetPostsUniqueData>> => {
  const response = await api.get<ApiResponse<GetPostsUniqueData>>(
    `/posts/${params.id}`
  );
  console.log("응답데이터===", response.data);
  return response.data;
};
