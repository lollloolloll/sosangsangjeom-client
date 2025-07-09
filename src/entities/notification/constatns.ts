import { NOTIFICATION_CATEGORY } from './types';

interface NotificationCategoryMeta {
  label: string;
}

export const NOTIFICATION_CATEGORY_META: Record<
  NOTIFICATION_CATEGORY,
  NotificationCategoryMeta
> = {
  [NOTIFICATION_CATEGORY.ACTIVE]: { label: '활동🤝' },
  [NOTIFICATION_CATEGORY.HONEYTIP]: { label: '꿀팁💡' },
  [NOTIFICATION_CATEGORY.NOTIFICATION]: { label: '공지사항📢' },
};
