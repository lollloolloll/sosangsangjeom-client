import { NOTIFICATION_TAP_CATEGORY } from "./types";

interface NotificationCategoryMeta {
  label: string;
}

export const NOTIFICATION_CATEGORY_META: Record<
  NOTIFICATION_TAP_CATEGORY,
  NotificationCategoryMeta
> = {
  [NOTIFICATION_TAP_CATEGORY.ALL]: { label: "전체📋" },
  [NOTIFICATION_TAP_CATEGORY.ACTIVITY]: { label: "활동🤝" },
  [NOTIFICATION_TAP_CATEGORY.TIP]: { label: "꿀팁💡" },
  [NOTIFICATION_TAP_CATEGORY.NOTIFICATION]: { label: "공지사항📢" },
};
