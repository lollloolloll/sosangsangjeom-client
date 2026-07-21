/* ============================================================================
 * ENUM TYPES (enum 정의)
 * ============================================================================
 */
export enum GROUP_BLOG_STATE {
  ENABLED = "활성화",
  DISABLED = "비활성화",
}

/* ============================================================================
 * DOMAIN MODELS (Prisma 모델 기반 인터페이스)
 * ============================================================================
 */

/**
 * 상점가 인터페이스
 */
export interface GroupStore {
  id: number; //상점가 아이디
  name: string; //상점가 이름
  description?: string | null; //상점가 설명명
  paths: number[]; //상점가 좌표표
  markerLatitude: number; //마커위도
  markerLongitude: number; //마커경도
  phone?: string | null; //상점가 전화번호
  email?: string | null; //상점가 이메일
  address?: string | null; //상점가 주소
  thumbnail?: string | null; //상점가 썸네일
  images: string[]; //상점가 이미지
  homepageLink?: string | null; //상점가 홈페이지
  instagramLink?: string | null; //상점가 인스타
  naverBlogLink?: string | null; //상점가 블로그
  naverPlaceLink?: string | null; //상점가 네이버플 레이스
  scale?: number | null; //상점가 규모
  storeCount?: number | null; //상점가 점포 수
  state: GROUP_BLOG_STATE; //상점가 블로그 상태
  adminId?: number | null; //상점가 관리지 아이디
<<<<<<< HEAD
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; //삭제일
=======
  createdAt: Date; // 생성일
  updatedAt: Date; // 수정일
  deletedAt?: Date | null; //삭제일
>>>>>>> dc755880ee325fe64a97b7a98cb2c18a649a3690
}

/* ============================================================================
 * API TYPES (요청/응답 DTO)
 * ============================================================================
 */

/**
 * [GET] /group-stores
 * 골목형 상점가 목록 조회
 */
export interface GetGroupStoreParmas {
  page: number; // 요청할 페이지 (최소 1)
  take: number; // 요청할 데이터 수 (최소 1 | 최대 100)
  markerLatitude?: number; //마커 위도
  markerLongitude?: number; //마커 경도
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC"; //정렬 기준
  search?: string;
}
export interface GetGroupStoreData {
  id: number;
  name: string;
  description: string | null;
  paths: number[];
  markerLatitude: number;
  markerLongitude: number;
  phone: string | null;
  email: string | null;
  address: string | null;
  thumbnail: string | null;
  images: string[];
  homepageLink: string | null;
  instagramLink: string | null;
  naverBlogLink: string | null;
  naverPlaceLink: string | null;
  scale: number | null;
  storeCount: number | null;
  state: GROUP_BLOG_STATE;
  adminId: number | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  memberStores?: string[]; // memberStores 속성 추가
}
/**
 * [GET] /group-stores/{id}
 * 골목형 상점가 단일 조회
 */
export interface GetGroupStoreUniqueParams {
  id: number;
}
export type GetGroupStoreUniqueData = GetGroupStoreData;
