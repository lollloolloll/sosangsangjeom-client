import {
  Agreement,
  AgreementsParticipant,
  AgreementsReview,
  GetStoreAgreementsData,
} from "../collaboration";
import { GroupStore } from "../group-stores";
import { User, UserData } from "../user/types";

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
  isBaged: boolean;
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt: string | null; // 삭제일
  groupStoreId: number | null;
  groupStore?: GroupStore | null; // 골목형상점가

  user: UserData[]; // 유저

  infoStoreCategory: InfoStoreCategory[]; // 상점 카테고리 묙룍
  infoStoreType: InfoStoreType[]; //  상점 타입 목록

  agreements: Agreement[]; // 협업 요청
  agreementsParticipant: AgreementsParticipant[]; // 협업 참여자

  storeLike: StoreLike[]; // 상점 좋아요
  agreementsReviewWrite: AgreementsReview[]; // 협업 리뷰
  agreementsReviewTarget: AgreementsReview[]; // 협업 리뷰
}

// 상점 타입
export interface InfoStoreType {
  id: number; // 상점 카테고리 아이디
  value: string; // 상점 카테고리 값
  createdAt: string; // 생성일
  categories: InfoStoreCategory[]; // 상점 카테고리
}

// 상점 카테고리
export interface InfoStoreCategory {
  id: number; // 상점 카테고리 아이디
  value: string; // 상점 카테고리 값
  storeTypeId: number; // 상점 타입 아이디
  storeType: InfoStoreType; // 상점 타입
  createdAt: string; // 생성일
}

// 상점 좋아요
export interface StoreLike {
  id: number; // 상점 좋아요 아이디
  storeId: number; // 상점 아이디
  userId: number; // 유저 아이디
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
  search?: string; // 검색어 (상점명, 주소)
  latitude?: number; // 위도
  longitude?: number; // 경도
  sort?:
    | "CREATED_AT:DESC"
    | "CREATED_AT:ASC"
    | "RECOMMEND:DESC"
    | "POPULARITY:DESC"; // 정렬
  storeTypeId?: number; // 상점 타입 ID
  groupStoreId?: number; //상점가 ID
}
export type GetStoreData = Omit<
  Pick<
    Store,
    | "id"
    | "name"
    | "address"
    | "thumbnail"
    | "latitude"
    | "longitude"
    | "state"
    | "isBaged"
    | "infoStoreCategory"
    | "infoStoreType"
    | "agreements"
    | "groupStore"
  >,
  "agreements"
> & {
  agreements: GetStoreAgreementsData[];
};

/**
 * [GET] /stores/{id}
 * 상점 단일 조회
 */
export interface GetStoreUniqueParams {
  id: number; // 상점 ID
}
export type StoreDetail = Pick<
  Store,
  | "id"
  | "name"
  | "address"
  | "thumbnail"
  | "phone"
  | "images"
  | "homepageLink"
  | "instagramLink"
  | "naverBlogLink"
  | "naverPlaceLink"
  | "etcLinks"
  | "businessHours"
  | "content"
  | "infoStoreCategory"
  | "infoStoreType"
  | "latitude"
  | "longitude"
  | "groupStore"
>;
export interface GetStoreUniqueData extends StoreDetail {
  _count: {
    storeLike: number;
  };
}

/**
 * [GET] /stores/initial/search
 * 상점 검색
 */
export interface GetStoreSearchParams {
  storeName: string; // 상점명
  address: string; // 상점 주소
}

/**
 * [GET] /stores/recommend
 * 상점 추천 목록 조회
 */
export interface GetStorRecommendParams {
  page: number; // 요청할 페이지 (최소 1)
  take: number; // 요청할 데이터 수 (최소 1 | 최대 100)  address?: string; // 주소
  latitude?: number; // 위도
  longitude?: number; // 경도
  sort?:
    | "CREATED_AT:DESC"
    | "CREATED_AT:ASC"
    | "RECOMMEND:DESC"
    | "POPULARITY:DESC"; // 정렬
}

/**
 * [POST] /store-likes
 * 상점 좋아요 생성
 */
export interface PostStoreLikesRequest {
  storeId: number; // 상점 아이디
}

export interface PostStoreLikesData {
  id: number;
}

/**
 * [GET] /store-likes
 * 상점 좋아요 목록 조회
 */
export interface GetStoreLikesParams {
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC"; // 정렬
}

export interface GetStoreLikesData {
  storeId: number;
}

/**
 * [PUT] /stores/{id}
 * 상점 수정
 */
export interface UpdateStoreRequest {
  name?: string;
  address?: string;
  phone?: string;
  thumbnail?: string;
  businessHours?: string | null; // Allow null for businessHours
  homepageLink?: string;
  naverPlaceLink?: string;
  naverBlogLink?: string;
  etcLinks?: string[];
  content?: string;
  infoStoreTypeIds?: number[]; // Add this for store type updates
}
