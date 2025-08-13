/* ============================================================================
 * ENUM TYPES (enum 정의)
 * ============================================================================
 */
export enum NOTIFICATION_TAP_CATEGORY {
  ALL = "ALL", //전체
  NOTICE = "NOTICE", // 공지
  TIP = "TIP", // 꿀팁
  ACTIVITY = "ACTIVITY", // 활동
}
/* ============================================================================
 * DOMAIN MODELS (임시)
 * ============================================================================
 */

//알림 카테고리
export interface NotificationCategory {
  id: number; // 알림 카테고리 아이디
  value: string; // 알림 카테고리 값
  alertTypeId: number; // 알림 타입 아이디
}
//알림 타입
export interface NotificationType {
  id: number; // 알림 타입 아이디
  value: string; // 알림 타입 값
}
//알림 공통
export interface Notification {
  id: number; // 알림 아이디
  title: string; // 알림 제목
  body: string; // 알림 내용
  category: NotificationCategory; // 알림 카테고리
  type: NotificationType; // 알림 타입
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
 * [GET] /alarms
 * 알림 조회
 */
export interface GetNotificationParams {
  page: number;
  take: number;
  infoAlarmTypeId?: number;
  sort?: string;
}
export interface GetNotificationData {
  id: number; // 알림 아이디
  title: string; //알림 제목
  description: string; //알림 내용
  postId: number; //게시물 아이디
  isRead: boolean; //읽음 여부
  createdAt: string; //생성일
  updatedAt: string; //수정일
  deletedAt?: string | null; //삭제일
  userId: number; //유저 아이디
  infoAlarmTypeId: number; //알람 타입 아이디
  infoAlarmCategoryId: number; //알람 카테고리 아이디
  agreementId?: number;
  infoAlarmType?: NotificationType;
  infoAlarmCategory?: NotificationCategory;
}
