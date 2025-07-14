import {
  AgreementsParticipant,
  AgreementsReview,
} from "../collaboration/types";
import { User } from "../user/types";

/* ============================================================================
 * ENUM TYPES (enum 정의)
 * ============================================================================
 */

export enum STORE_STATE {
  ENABLED, // 활성화
  DISABLED, // 비활성화
}

export enum STORE_BUSINESS_TYPE {
  SMALL_BUSINESS, // 소상공인
  FRANCHISE, // 프랜차이즈
  SELF_EMPLOYED, // 자영업
}

/* ============================================================================
 * DOMAIN MODELS (Prisma 모델 기반 인터페이스)
 * ============================================================================
 */

// 상점
export interface Store {
  id: number; // 게시물 아이디
  storeId?: number | undefined; // 상점 고유 아아디
  crawlerUrl?: string | undefined; // 크롤링 URL
  name: string; // 상점명
  businessType: STORE_BUSINESS_TYPE; // 비지니스 타입
  address: string; // 주소
  phone?: string | undefined; // 전화번호
  thumbnail?: string | undefined; // 썸네일 url
  businessHours?: string | undefined; // 운영 시간
  homepageLink?: string | undefined; // 홈페이지 링크
  instagramLink?: string | undefined; // 인스타그램 링크
  naverBlogLink?: string | undefined; // 네이버 블로그 링크
  naverPlaceLink?: string | undefined; // 네이버 플레이스 링크
  etcLinks: string[]; // 기타 링크
  images: string[]; // 이미지 url
  content: string; // 소개
  reviewImages: string[]; // 리뷰 이미지
  merchantNumber?: string | undefined; // 사업자 번호
  latitude?: number | undefined; // 위도
  longitude?: number | undefined; // 경도
  state: STORE_STATE; // 상태 여부
  isBaged: boolean; // 배지 여부
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | undefined; // 삭제일

  user: User[]; // 유저

  infoStoreCategory: InfoStoreCategory[]; // 카테고리 목록
  infoStoreType: InfoStoreType[]; // 타입 목록

  AgreementsParticipant: AgreementsParticipant[]; // 협업 참여자

  storeSummary: StoreSummary[]; // 상점 요약 정보
  storeLike: StoreLike[]; // 상점 좋아요
  agreementsReview: AgreementsReview[]; // 협업 리뷰
}

// 상점 타입
export interface InfoStoreType {
  id: number; // 상점 카테고리 아이디
  value: string; // 상점 카테고리 값
  createdAt: string; // 생성일
  categories: InfoStoreCategory[]; // 상점 카테고리
  Store: Store[]; // 상점
}

// 상점 카테고리
export interface InfoStoreCategory {
  id: number; // 상점 카테고리 아이디
  value: string; // 상점 카테고리 값

  storeTypeId: number; // 상점 타입 아이디
  storeType: InfoStoreType; // 상점 타입
  stores: Store[]; // 상점

  createdAt: string; // 생성일
}

// 상점 요약 타입
export interface InfoStoreSummaryType {
  id: number; // 상점 요약 타입 아이디
  value: string; // 상점 요약 타입 값
  createdAt: string; // 생성일
  storeSummary: StoreSummary[]; // 상점 요약
  storeSummaryCategory: InfoStoreSummaryCategory[]; // 상점 요약 카테고리
}

// 상점 요약 카테고리
export interface InfoStoreSummaryCategory {
  id: number; // 상점 요약 카테고리 아이디
  value: string; // 상점 요약 카테고리 값
  storeSummaryTypeId: number; // 상점 요약 카테고리 타입 아이디
  storeSummaryType: InfoStoreSummaryType; // 상점 요약 카테고리 타입

  createdAt: string; // 생성일
  StoreSummary: StoreSummary[]; // 상점 요약 정보
}

// 상점 요약 정보
export interface StoreSummary {
  id: number; // 상점 요약 정보 아이디
  value: string; // 상점 요약 정보 값

  storeId: number; // 상점 아이디
  storeSummaryTypeId: number; // 상점 요약 정보 타입 아이디
  storeSummaryCategoryId: number; // 상점 요약 정보 카테고리 아이디

  store: Store; // 상점 정보
  storeSummaryCategory: InfoStoreSummaryCategory; // 상점 요약 정보 카테고리
  storeSummaryType: InfoStoreSummaryType; // 상점 요약 정보 타입

  createdAt: string; // 생성일
  updatedAt: string; // 수정일
}

// 상점 좋아요
export interface StoreLike {
  id: number; // 상점 좋아요 아이디
  storeId: number; // 상점 아이디
  userId: number; // 유저 아이디

  store: Store; // 상점
  user: User; // 유저

  createdAt: string; // 생성일
}

/* ============================================================================
 * API TYPES (요청/응답 DTO)
 * ============================================================================
 */

/**
 * [GET] /stores
 * 상점 목록 조회
 */
export interface GetStoreParams {
  page: number; // 요청할 페이지 (최소 1)
  take: number; // 요청할 데이터 수 (최소 1 | 최대 100)
  name?: string; // 상점명
  address?: string; // 주소
  latitude?: number; // 위도
  longitude?: number; // 경도
  sort?:
    | "CREATED_AT:DESC"
    | "CREATED_AT:ASC"
    | "RECOMMEND:DESC"
    | "POPULARITY:DESC"; // 정렬
  storeTypeId?: number; // 상점 타입 ID
}
export interface GetStoreData {
  id: number; // 게시물 아이디
  storeId: number | null; // 상점 고유 아아디
  crawlerUrl: string | null; // 크롤링 URL
  name: string; // 상점명
  businessType: STORE_BUSINESS_TYPE; // 비지니스 타입
  address: string | null; // 주소
  phone: string | null; // 전화번호
  thumbnail: string | null; // 썸네일 url
  businessHours: string | null; // 영업시간
  homepageLink: string | null; // 홈페이지 링크
  instagramLink: string | null; // 인스타그램 링크
  naverBlogLink: string | null; // 네이버 블로그 링크
  naverPlaceLink: string | null; // 네이버 플레이스 링크
  etcLinks: string[] | null; // 기타 링크들
  images: string[]; // 이미지 url
  content: string | null; // 소개
  reviewImages: string[]; // 리뷰 이미지
  merchantNumber: string | null; // 사업자 번호
  latitude: number | null; // 위도
  longitude: number | null; // 경도
  state: STORE_STATE; // 상태 여부
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt: string | null; // 삭제일
}

/**
 * [GET] /stores/{id}
 * 상점 단일 조회
 */
export interface GetStoreUniqueParams {
  id: number;
}
export interface GetStoreUniqueResponse {
  data: Store;
  resultCode: number;
  message: string;
}

/**
 * [GET] /stores/initial/search
 * 상점 검색
 */
export interface GetStoreSearchParams {
  storeName: string; // 상점명
  address: string; // 상점 주소
}
export interface GetStoreSearchData {
  id: number; // 게시물 아이디
  storeId?: number | null; // 상점 공유 아이디
  crawlerUrl?: string | null; // 크롤링 URL
  name: string; // 상점명
  businessType: STORE_BUSINESS_TYPE; // 비즈니스 타입
  address: string; // 주소
  phone?: string | null; // 전화번호
  thumbnail?: string | null; // 썸네일 URL
  businessHours?: string | null; // 영업시간
  homepageLink?: string | null; // 홈페이지 링크
  instagramLink?: string | null; // 인스타그램 링크
  naverPlaceLink?: string | null; // 네이버 플레이스 링크
  naverBlogLink?: string | null; // 네이버 블로그 링크
  etcLinks?: string[] | null; // 기타 링크들
  images: string[]; // 이미지 URL
  content?: string | null; // 소개
  reviewImages: string[]; // 리뷰 이미지
  merchantNumber?: string | null; // 사업자 번호
  latitude?: number | null; // 위도
  longitude?: number | null; // 경도
  state: STORE_STATE; // 상태 여부
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일
}
export interface GetStoreSearchResponse {
  resultCode: number; // 반환 코드
  message: string; // 결과 메시지
  data: GetStoreSearchData;
}
