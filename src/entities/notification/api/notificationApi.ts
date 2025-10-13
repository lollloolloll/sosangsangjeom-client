import api from "@/shared/api";
import { GetNotificationParams, GetNotificationData } from "../types";
import { PaginatedApiResponse } from "@/shared";

/**
 * 알림 목록 조회
 * GET: /notifications
 */
export const getNotificationsList = async (
  params: GetNotificationParams
): Promise<PaginatedApiResponse<GetNotificationData[]>> => {
  const response = await api.get<PaginatedApiResponse<GetNotificationData[]>>(
    "/alarms",
    {
      params,
    }
  );
  console.log("/alrams 데이터===", response.data);
  return response.data;
};
