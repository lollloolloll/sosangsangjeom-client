import { Notification, NOTIFICATION_CATEGORY, getNotifications } from "@/entities/notification/types";

const notificationCategories = Object.values(
  NOTIFICATION_CATEGORY
) as NOTIFICATION_CATEGORY[];

export const notificationsMock: Notification[] = Array.from(
  { length: 100 },
  (_, i) => {
    const now = new Date();
    const createdAt = new Date(
      now.getTime() - 1000 * 60 * 60 * 24 * (i % 10) // Last 10 days
    ).toISOString();

    return {
      id: i + 1,
      title: `알림 제목 ${i + 1}`,
      body: `이것은 ${i + 1}번째 알림의 내용입니다.`,
      category: notificationCategories[i % notificationCategories.length],
      isRead: i % 3 === 0 ? false : true, // Roughly 1/3 unread
      createdAt,
      updatedAt: createdAt,
      deletedAt: null,
    };
  }
);

export const mockGetNotifications = ({
  page,
  take,
}: {
  page: number;
  take: number;
}): getNotifications => {
  const start = (page - 1) * take;
  const end = start + take;
  const paginated = notificationsMock.slice(start, end);

  return {
    data: paginated,
    meta: {
      currentPage: page,
      currentTake: take,
      totalPage: Math.ceil(notificationsMock.length / take),
      totalCount: notificationsMock.length,
    },
    resultCode: 999999,
    message: "알림 목록 조회 성공",
  };
};
