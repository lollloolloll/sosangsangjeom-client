/* ============================================================================
 * ENUM TYPES (enum 정의)
 * ============================================================================
 */
export enum NOTIFICATION_CATEGORY {
  NOTIFICATION = 'NOTIFICATION', // 공지
  HONEYTIP = 'HONEYTIP', // 꿀팁
  ACTIVE = 'ACTIVE', // 활동
}
/* ============================================================================
 * DOMAIN MODELS (임시)
 * ============================================================================
 */

export interface Notification {
  id: number; // 알림 아이디
  title: string; // 알림 제목
  body: string; // 알림 내용
  category: NOTIFICATION_CATEGORY; // 알림 카테고리
  isRead: boolean; // 읽음 여부
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일
}
/* ============================================================================
 * API TYPES (요청/응답 DTO)
 * ============================================================================
 */

/**
 * [GET] /info/agreements-category
 * 협업 카테고리 조회
 */
export interface getNotifications {
  data: Notification[];
  meta: {
    currentPage: number;
    currentTake: number;
    totalPage: number;
    totalCount: number;
  };
  resultCode: number;
  message: string;
}
