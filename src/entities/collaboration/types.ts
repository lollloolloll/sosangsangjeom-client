import { User } from "../user/types";
import { Store, GetStoreUniqueData } from "../store/types";

/* ============================================================================
 * ENUM TYPES (enum 정의)
 * ============================================================================
 */

export enum AGREEMENTS_PARTICIPANT_TYPE {
  PERSONAL = "PERSONAL", // 개인
  GROUP = "GROUP", // 그룹
}

export enum AGREEMENTS_PROGRESS_STATE {
  PENDING = "PENDING", // 대기
  RECRUITING = "RECRUITING", // 모집중
  STARTING = "STARTING", // 진행중
  COMPLETED = "COMPLETED", // 완료
  REOPENED = "REOPENED", // 재오픈
}

export enum AGREEMENTS_STATE {
  ACTIVE, // 활성화
  DISABLED, // 비활성화
}

// 협업 참여자 상태
export enum AgreementsParticipantState {
  WAITING = "WAITING", // 대기
  ACCEPT = "ACCEPT", // 수락
  CANCEL = "CANCEL", // 취소
}

/* ============================================================================
 * DOMAIN MODELS (Prisma 모델 기반 인터페이스)
 * ============================================================================
 */

// 협업 공통
export interface Agreement {
  id: number; // 협업 요청 아이디
  title: string; // 협업 요청 제목
  description: string; // 협업 설명
  contentHtml: string; // 콘텐츠 Html
  startDate: string; // 시작일
  endDate: string; // 종료일
  agreementsParticipantType: AGREEMENTS_PARTICIPANT_TYPE; // 협업 참여 인원 타입
  participantCount: number; // 참가 인원
  images: string[]; // 이미지
  progressState: AGREEMENTS_PROGRESS_STATE; // 협업 진행 상태
  state: AGREEMENTS_STATE; // 상태
  isAgreedService: boolean; // 이용 동의 유무
  agreementsTypeId: number; // 협업 타입 아이디
  agreementsCategoryId: number | null; // 협업 카테고리 아이디
  requestStoreId: number; // 협업 요청 상점 아이디

  infoAgreementsGoal: InfoAgreementsGoal[]; // 협업 목적
  agreementsParticipant: AgreementsParticipant[]; // 협업 요청 참여자

  agreementsReview: AgreementsReview[]; // 협업 리뷰

  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt: string | null; // 삭제일

  agreementsLike: AgreementsLike[]; // 좋아요
  agreementsCategory: AgreementCategory; // 협업 카테고리
  agreementsType: AgreementType; // 협업 타입
  requestStore: Store; // 협업 주최 상점
}

// 협업 카테고리
export interface AgreementCategory {
  id: number; // 협업 카테고리 아이디
  value: string; // 협업 카테고리 값
  agreementsTypeId: number; // 협업 타입 아이디
  createdAt: string; // 생성일
}
// 협업 타입
export interface AgreementType {
  id: number; // 협업 카테고리 아이디
  value: string; // 협업 카테고리 값
  description: string | null; // 협업 카테고리 설명
  iconUrl: string | null; // 협업 카테고리 아이콘 URL
  isMain: boolean; //메인 카테고리 여부
  mainTitle: string | null; // 메인 카테고리 제목
  mainTitleHighlightWord: string | null; // 메인 카테고리 제목 강조 단어
  createdAt: string; // 생성일
}

// 협업 목적
export interface InfoAgreementsGoal {
  id: number; // 협업 목적 아이디
  value: string; // 협업 목적 값
  highlightWord: string | null; // 협업 목적 강조 단어
  createdAt: string; // 생성일
}

// 협업 참여자
export interface AgreementsParticipant {
  id: number; // 협업 참여자 아이디
  questionAnswerValue: string | null; // 질문 답변 값
  state: AgreementsParticipantState; // 참여자 상태
  agreementsId: number; // 협업 아이디
  participantStoreId: number | null; // 참여 상점 아이디
  store: Store | null; // 참여 상점 정보
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt: string | null; // 삭제일
  participantStore: GetStoreUniqueData; // 협업 참여자 상점 정보
}

// 협업 리뷰 타입
export interface AgreementsReview {
  id: number; // 댓글 아이디
  value: string; // 협업 리뷰
  images: string[]; // 이미지 url
  score: number; // 별점
  agreementsId: number; // 협업 아이디
  writeStoreId: number; // 작성 상점 아이디
  targetStoreId: number;
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt: string | null; // 삭제일
  writeStore: GetStoreUniqueData; // 작성 상점 정보
  infoAgreementsReviewKeyword: {
    id: number;
    value: string;
    iconUrl?: string | null;
    createdAt?: string;
  }; // 협업 리뷰 키워드
}

// 협업 좋아요
export interface AgreementsLike {
  id: number; // 협업 좋아요 아이디
  agreementsId: number; // 협업 아이디
  userId: number; // 유저 아이디
  user: User; // 유저
  createdAt: string; // 생성일
}

/* ============================================================================
 * API TYPES (요청/응답 DTO)
 * ============================================================================
 */

/**
 * [GET] /info/agreements-goal
 * 협업 목적 목록 조회
 */
export type GetInfoAgreementsGoalParams = Record<string, never>;

export interface GetInfoAgreementsGoalData {
  id: number;
  value: string;
  highlightWord: string | null;
  createdAt: string;
}

/**
 * [GET] /agreements-types
 * 협업 타입 목록 조회
 */
export interface GetAgreementTypesParams {
  page: number; // 요청할 페이지 (최소 1)
  take: number; // 요청할 데이터 수 (최소 1 | 최대 100)
  isMain?: boolean; // 메인 카테고리 여부
  sort?: string; // 정렬 기준
  agreementsTake?: number;
}
export interface GetAgreementTypesData {
  id: number; // 협업 카테고리 아이디
  value: string; // 협업 카테고리 값
  description: string | null; // 협업 카테고리 설명
  iconUrl: string | null; // 협업 카테고리 아이콘 URL
  isMain: boolean; //메인 카테고리 여부
  mainTitle: string; // 메인 카테고리 제목
  mainTitleHighlightWord: string; // 메인 카테고리 제목 강조 단어
  createdAt: string; // 생성일
  categories?: AgreementCategory[];
}

/**
 * [POST] /agreements
 * 협업 요청 생성
 */
export interface PostAgreementsRequest {
  agreementsTypeId: number; // 협업 타입 아이디
  agreementsParticipantType: AGREEMENTS_PARTICIPANT_TYPE; // 협업 참여 인원 타입
  participantCount: number; // 참가 인원
  title: string; // 협업 요청 제목
  contentHtml: string; // 협업 설명
  description: string; // 콘텐츠 Html
  startDate: string; // 시작일
  endDate: string; // 종료일
  images?: string[]; // 이미지
  isAgreedService: boolean; // 이용 동의 유무
  infoAgreementsCategoryId: number | null; // 협업 카테고리 아이디
  requestStoreId: number | null; // 협업 요청 상점 아이디
}
export interface PostAgreementsData {
  id: number; // 협약 요청 아이디
}

/**
 * [GET] /agreements
 * 협약 요청 목록 조회
 */
export interface GetAgreementsParams {
  page: number; // 요청할 페이지 (최소 1)
  take: number; // 요청할 데이터 수 (최소 1 | 최대 100)
  agreementsCategoryId?: number; // 협업 카테고리 아이디
  agreementsTypeId?: number; // 협업 타입 아이디
  progressState?:
    | AGREEMENTS_PROGRESS_STATE.PENDING
    | AGREEMENTS_PROGRESS_STATE.RECRUITING
    | AGREEMENTS_PROGRESS_STATE.STARTING
    | AGREEMENTS_PROGRESS_STATE.COMPLETED
    | AGREEMENTS_PROGRESS_STATE.REOPENED; // 협업 진행 상태
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC"; // 정렬 기준
  requestStoreId?: number; // 협업 요청 상점 아이디
  search?: string; // 검색어
  groupStoreId?: number;
}
export type GetAgreementsData = Pick<
  Agreement,
  | "id"
  | "title"
  | "contentHtml"
  | "description"
  | "startDate"
  | "endDate"
  | "agreementsParticipantType"
  | "participantCount"
  | "images"
  | "progressState"
  | "state"
  | "isAgreedService"
  | "agreementsTypeId"
  | "agreementsCategoryId"
  | "requestStoreId"
  | "createdAt"
  | "updatedAt"
  | "deletedAt"
  | "agreementsParticipant"
  | "agreementsReview"
  | "infoAgreementsGoal"
  | "agreementsLike"
> & {
  agreementsCategory: Pick<AgreementCategory, "id" | "value">;
  agreementsType: Pick<AgreementType, "id" | "value" | "description">;
  requestStore: Pick<
    Store,
    | "id"
    | "name"
    | "thumbnail"
    | "infoStoreCategory"
    | "infoStoreType"
    | "address"
  >;
  agreementsReview: GetAgreementsReviewsData[];
};

/**
 * [GET] /agreements/{id}
 * 협업 요청 단일 조회
 */
export interface GetAgreementsUniqueParams {
  id: number;
}
export type GetAgreementsUniqueData = Pick<
  Agreement,
  | "id"
  | "title"
  | "description"
  | "contentHtml"
  | "images"
  | "progressState"
  | "infoAgreementsGoal"
  | "agreementsParticipant"
  | "agreementsReview"
  | "participantCount"
  | "requestStoreId"
  | "agreementsLike"
> & {
  agreementsType: Pick<AgreementType, "id" | "value" | "description">;
  agreementsCategory: Pick<AgreementCategory, "id" | "value">;
  requestStore: Pick<
    Store,
    | "id"
    | "name"
    | "thumbnail"
    | "address"
    | "latitude"
    | "longitude"
    | "phone"
    | "businessHours"
    | "homepageLink"
    | "instagramLink"
    | "naverBlogLink"
    | "naverPlaceLink"
    | "etcLinks"
    | "images"
    | "infoStoreCategory"
    | "infoStoreType"
  >;
};

/**
 * [GET] /agreements/recommend
 * 협업 요청 추천 목록 조회
 */
export interface GetAgreementsRecommendParams {
  page: number; // 요청할 페이지 (최소 1)
  take: number; // 요청할 데이터 수 (최소 1 | 최대 100)  address?: string; // 주소
  id: number; // 협업 요청 ID
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC"; // 정렬
}
export type GetAgreementsRecommendData = Pick<
  Agreement,
  "id" | "title" | "images" | "agreementsParticipant"
> & {
  agreementsType: Pick<AgreementType, "id" | "value">;
  agreementsCategory: Pick<AgreementCategory, "id" | "value">;
  requestStore: Pick<Store, "id">;
};

/**
 * [GET] /agreements/store/detail/{storeId}
 * 협업 요청 상점 상세에서 조회
 */
export interface GetAgreementsStoreParams {
  page: number; // 요청할 페이지 (최소 1)
  take: number; // 요청할 데이터 수 (최소 1 | 최대 100)  address?: string; // 주소
  storeId: number; // 협업 요청 상점 ID
  progressState:
    | AGREEMENTS_PROGRESS_STATE.PENDING
    | AGREEMENTS_PROGRESS_STATE.RECRUITING
    | AGREEMENTS_PROGRESS_STATE.STARTING
    | AGREEMENTS_PROGRESS_STATE.COMPLETED
    | AGREEMENTS_PROGRESS_STATE.REOPENED; // 협업 진행 상태
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC"; // 정렬
}

/**
 * [GET] /agreements-reviews
 * 협업 리뷰 목록 조회
 */
export interface GetAgreementsReviewsParams {
  page: number; // 요청할 페이지 (최소 1)
  take: number; // 요청할 데이터 수 (최소 1 | 최대 100)  address?: string; // 주소
  targetStoreId: number; // 대상 상점 ID
  sort?: "CREATED_AT:DESC" | "RECOMMEND:DESC" | "POPULARITY:DESC"; // 정렬
}
export interface GetAgreementsReviewsData {
  id: number;
  value: string;
  score: number;
  writeStore: {
    id: number;
    name: string;
    thumbnail: string | null;
  };
  infoAgreementsReviewKeyword: {
    id: number;
    value: string;
    iconUrl?: string | null;
    createdAt?: string;
  };
  createdAt: string;
  updatedAt?: string;
  deletedAt?: string | null;
}

/**
 * [GET] /agreements-reviews/{id}
 * 협업 리뷰 후기 키워드 집계
 */
export interface GetAgreementsReviewsKeywordParams {
  by: "targetStoreId" | "agreementsId"; // 협업 또는 상점 집계
  targetId: number; // 대상(협업, 상점) 아이디
}
export interface ReviewKeyword {
  id: number;
  value: string;
  iconUrl: string | null;
  createdAt: string;
}

export interface GroupedReviewKeyword {
  _avg: {
    score: number; // 평균 평점
  };
  infoAgreementsReviewKeywordId: number;
  targetStoreId: number;
  infoAgreementsReviewKeyword: ReviewKeyword;
}

export interface GetAgreementsReviewsKeywordData {
  groupedWithKeywords: GroupedReviewKeyword[];
  overall: {
    _avg: {
      score: number; // 전체 평균 평점
    };
  };
}

/**
 * [GET] /stores
 * 상점 목록 조회 - agreements
 */
export type GetStoreAgreementsData = Pick<Agreement, "id" | "title"> & {
  agreementsType: Pick<
    AgreementType,
    | "id"
    | "value"
    | "description"
    | "iconUrl"
    | "isMain"
    | "mainTitle"
    | "mainTitleHighlightWord"
    | "createdAt"
  >;
  agreementsCategory: Pick<
    AgreementCategory,
    "id" | "value" | "agreementsTypeId" | "createdAt"
  >;
  requestStore: Pick<Store, "id" | "address" | "isBaged">;
  _count: {
    agreementsLike: number;
  };
};

/**
 * [GET] /agreements/likes
 * 협업 좋아요 조회
 */
export interface GetAgreementsLikesParams {
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC";
}
export interface GetAgreementsLikesData {
  id: number[] | null; // 협업 좋아요 아이디
}

/**
 * [POST] /agreements/likes
 * 협업 좋아요 생성
 */
export interface PostAgreementsLikesParams {
  agreementsId: number; // 협업 아이디
}
export interface PostAgreementsLikesData {
  id: number | null; // 협업 좋아요 아이디
}

/**
 * [DELETE] /agreements/like
 * 협업 좋아요 삭제
 */
export interface DeleteAgreementsLikesParams {
  agreementsId: number; // 협업 아이디
}
export interface DeleteAgreementsLikesData {
  id: number | null; // 협업 좋아요 아이디
}

/**
 * [POST] /agreements-participants
 * 협업 참여자 생성
 */
export interface PostAgreementsParticipantsRequest {
  agreementsId: number; // 협업 아이디
  questionAnswerValue: string; // 참여자 답변
}
export interface PostAgreementsParticipantsData {
  id: number;
}
