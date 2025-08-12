import { Store, StoreLike } from "../store/types";
import { Agreement, AgreementsLike } from "../collaboration/types";
import { ChatMessage, ChatMember } from "../chat/types";
import { Post, PostComment } from "../post/types";

/* ============================================================================
 * ENUM TYPES (enum 정의)
 * ============================================================================
 */

export enum USER_JOIN_TYPE {
  COLLECT = "COLLECT", // 연결(수집된 상점)
  COLLECT_REQUEST = "COLLECT_REQUEST", // 수집 요청(수집되지 않은 상점)
}

export enum USER_STATE {
  ENABLED, // 활성화
  DISABLED, // 비활성화
  PENDING, // 대기
}

export enum USER_ROLE {
  SOCIAL_GUEST = "SOCIAL_GUEST", // 소셜 게스트
  OWNER = "OWNER", // 일반 사용자
}

export enum USER_AUTH_TYPE {
  KAKAO, // 카카오
  NAVER, // 네이버
  GOOGLE, // 구글
  APPLE, // 애플
}

export enum USER_OS_TYPE {
  WEB, // 웹
  ANDROID, // 안드로이드
  IOS, // IOS
}

/* ============================================================================
 * DOMAIN MODELS (Prisma 모델 기반 인터페이스)
 * ============================================================================
 */

// 사용자
export interface User {
  id: number; // 유저 아이디
  oAuthId?: string | null; // 소셜 아이디
  name?: string | null; // 담당자 명
  phoneNumber?: string | null; // 전화번호(상점 주인 잔위여부 확인용)
  profileImageUrl?: string | null; // 프로필 이미지 url
  type?: USER_AUTH_TYPE | null; // 로그인 타입
  role: USER_ROLE; // 유저 권한
  address?: string | null; // 주소(수집 요청일 경우 확인 필수)
  storeName?: string | null; // 상점 이름(수집 요청일 경우 확인 필수)
  os?: USER_OS_TYPE | null; // 운영체제
  isAgreedTermsOfService?: boolean | null; // 개인정보수집 및 이용 동의 유무
  state: USER_STATE; // 상태 여부
  joinType?: USER_JOIN_TYPE | null; // 가입 타입
  lastLoginAt?: string | null; // 최근 로그인 일자
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일

  // tokens: TokenRecord[]; // 등록된 토큰
  posts: Post[]; // 작성한 게시물 목록
  postComments: PostComment[]; // 작성한 댓글 목록
  chatMessage: ChatMessage[]; // 작성한 메세지
  chatMember: ChatMember[]; // 채팅방

  store: Store[]; // 상점
  storeLike: StoreLike[]; // 상점 좋아요
  agreementsLike: AgreementsLike[]; // 협업 요청 좋아요
  agreements: Agreement[]; // 협업 요청
}

/* ============================================================================
 * API TYPES (요청/응답 DTO)
 * ============================================================================
 */

/**
 * [GET] /users/own
 * 내 정보 조회
 */
export interface GetUserData {
  id: number; // 유저 아이디
  oAuthId: string; // 소셜 아이디
  loginId: string; // 로그인 아이디
  name: string; // 담당자 명
  nickname: string; // 닉네임
  email: string; // 이메일
  phoneNumber: string; // 전화번호
  profileImageUrl: string; // 프로필 이미지 url
  type: USER_AUTH_TYPE; // 로그인 타입
  role: USER_ROLE; // 유저 권한
  os: USER_OS_TYPE; // 운영체제
  isAgreedTermsOfService: boolean; // 개인정보수집 및 이용 동의 유무
  store?: Pick<
    Store,
    | "id"
    | "name"
    | "address"
    | "phone"
    | "thumbnail"
    | "businessHours"
    | "homepageLink"
    | "instagramLink"
    | "naverBlogLink"
    | "naverPlaceLink"
    | "etcLinks"
    | "images"
    | "content"
    | "infoStoreCategory"
    | "infoStoreType"
    | "latitude"
    | "longitude"
  >[]; // 상점
  state: USER_STATE; // 상태 여부
  joinType: USER_JOIN_TYPE; // 가입 타입
  storeId: number; // 상점 아이디
  lastLoginAt: string; // 최근 로그인 일자
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일
}
export interface UserData {
  id: number; // 유저 아이디
  oAuthId: string; // 소셜 아이디
  name: string; // 담당자 명
  phoneNumber: string; // 전화번호
  profileImageUrl: string; // 프로필 이미지 url
  authType: USER_AUTH_TYPE; // 로그인 타입
  role: USER_ROLE; // 유저 권한
  address: string;
  storeName: string;
  os: USER_OS_TYPE; // 운영체제
  isAgreedTermsOfService: boolean; // 개인정보수집 및 이용 동의 유무
  state: USER_STATE; // 상태 여부
  joinType: USER_JOIN_TYPE; // 가입 타입
  lastLoginAt: string; // 최근 로그인 일자
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt: string | null; // 삭제일
}
export interface GetUserResponse {
  data: GetUserData;
  resultCode: number;
  message: string;
}
