import { USER_JOIN_TYPE } from "../user";

/* ============================================================================
 * ENUM TYPES (enum 정의)
 * ============================================================================
 */

export enum TERMS_TYPE {
  PRIVACY_POLICY = "PRIVACY_POLICY", // 개인정보처리방침
  TERMS_OF_USE = "TERMS_OF_USE", // 이용약관
  LOCATION_BASED_SERVICE = "LOCATION_BASED_SERVICE", // 위치기반서비스이용약관
  ELECTRONIC_FINANCIAL_TRANSACTIONS = "ELECTRONIC_FINANCIAL_TRANSACTIONS", //전자금융거래약관
}

export enum TERMS_STATE {
  ENABLED, // 활성화
  DISABLED, // 비활성화
}

/**
 * [PUT] /users/initial
 * (소셜 게스트 전용) 초기 정보 업데이트
 */
export interface PutInitialUserRequest {
  name: string | null; // 담당자 명
  phoneNumber: string | null; // 전화번호
  address: string | null; // 상점 주소
  storeName: string | null; // 상점 이름
  joinType: USER_JOIN_TYPE | null; // 가입 타입
  storeId?: number | null; // 상점 아이디
}

/**
 * [GET] /naver-search/local
 * 네이버 장소 검색
 */
export interface GetNaverSearchParams {
  search: string; // 검색어
}
export interface GetNaverSearchData {
  title: string; // 제목
  link: string; // 링크
  category: string; // 카테고리
  description: string | null; // 설명
  telephone: string | null; // 전화번호
  address: string | null; // 주소
  roadAddress: string | null; // 도로명 주소
  mapx: string; // 지도 X 좌표
  mapy: string; // 지도 Y 좌표
  isCollected: boolean; // 수집 여부
  storeId?: number | null; // 상점 ID
}
export interface GetNaverSearchItem {
  lastBuildDate: string; // 검색 결과 생성 날짜
  total: number; // 검색 결과 총 개수
  start: number; // 검색 시작 위치
  display: number; // 검색된 항목 수
  items: GetNaverSearchData[];
}

/**
 * [GET] /terms
 * 약관 조회
 */
export interface GetTermsData {
  id: number; // 약관 아이디
  state: TERMS_STATE; // 약관 상태
  type: TERMS_TYPE; // 약관 타입
  url: string | null; // 약관 내용 (HTML URL)
  content: string | null; // 약관 내용
  version: string; // 약관 버전
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
}

/**
 * [GET] /onboardings
 * 온보딩 목록조회
 */
export interface GetOnboardingsParams {
  page: number; // 요청할 페이지 (최소 1)
  take: number; // 요청할 데이터 수 (최소 1 | 최대 100)
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC"; // 정렬 기준
}

export interface GetOnboardingsData {
  id: number;
  state: TERMS_STATE;
  title: string;
  description: string;
  iconUrl: string;
  createdAt: string;
}
