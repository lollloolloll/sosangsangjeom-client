// constants.ts

import { NOTIFICATION_CATEGORY } from './types';

interface NotificationCategoryMeta {
  label: string;
}

// Record 유틸리티 타입을 사용하여 상수의 타입을 정확하게 정의합니다.
// Record<Key타입, Value타입>
export const NOTIFICATION_CATEGORY_META: Record<
  NOTIFICATION_CATEGORY,
  NotificationCategoryMeta
> = {
  // --- 각 Key는 NOTIFICATION_CATEGORY enum의 멤버여야 합니다. ---

  // value는 위에서 정의한 NotificationCategoryMeta 타입이어야 합니다.
  [NOTIFICATION_CATEGORY.ACTIVE]: { label: '활동🤝' },
  [NOTIFICATION_CATEGORY.HONEYTIP]: { label: '꿀팁💡' },
  [NOTIFICATION_CATEGORY.NOTIFICATION]: { label: '공지사항📢' },
};
