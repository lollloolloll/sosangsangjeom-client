/* ============================================================================
 * ENUM TYPES (enum 정의)
 * ============================================================================
 */

export enum BANNER_STATE {
  ENABLED = "ENABLED", // 활성화
  DISABLED = "DISABLED", // 비활성화
}

export enum BANNER_TYPE {
  AGREEMENTS = "AGREEMENTS", // 소상팩
  STORE = "STORE", // 상점
  POST = "POST", // 게시물
  OUTTER = "OUTTER", // 외부 이동
}

export enum BANNER_POSITION {
  HOME_MAIN = "HOME_MAIN",
  HOME_BOTTOM = "HOME_BOTTOM",
}

/* ============================================================================
 * API TYPES (요청/응답 DTO)
 * ============================================================================
 */

/**
 * [GET] /banners
 * 배너 목록 조회
 */
export interface GetBannersParams {
  page: number; // 요청할 페이지 (최소 1)
  take: number; // 요청할 데이터 수 (최소 1 | 최대 100)
  type?: BANNER_TYPE; // 배너 타입
  position?: BANNER_POSITION; // 배너 위치
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC"; // 정렬 기준
}
export interface GetBannersData {
  id: number; // 배너 아이디
  state: BANNER_STATE; // 상태
  type: BANNER_TYPE; // 타입
  position: BANNER_POSITION; // 배너 위치
  title: string; // 제목
  content: string; // 내용
  imageUrl: string | null; // 배너 이미지 url
  linkUrl: string | null; // 배너 클릭 시 링크 url
  postingStartDate: string; // 게시기간 시작일
  postingEndDate: string; // 게시기간 종료일
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
}
