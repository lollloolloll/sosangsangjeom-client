import { mockGetNotifications } from "@/mocks/notificationMock";
import { getNotifications } from "../types";

/**
 * 알림 목록 조회
 * GET: /notifications
 */
export const getNotificationsList = async ({
  page,
  take,
}: {
  page: number;
  take: number;
}): Promise<getNotifications> => {
  // const response = await api.get<getNotifications>("/notifications", {
  //   params: { page, take },
  // });
  // return response.data;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockGetNotifications({ page, take }));
    }, 300);
  });
};
