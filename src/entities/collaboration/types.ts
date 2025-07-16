import { User } from "../user/types";
import { Store, StoreData, StoreWithoutInfoFields } from "../store/types";
import { ChatRoom } from "../chat/types";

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

// 협업 요청
export interface Agreements {
  id: number; // 협업 요청 아이디

  title: string; // 협업 요청 제목
  contentHtml: string; // 콘텐츠 Html
  startDate: string; // 시작일
  endDate: string; // 종료일
  agreementsParticipantType: AGREEMENTS_PARTICIPANT_TYPE; // 협업 참여 인원 타입
  participantCount: number; // 참가 인원
  images: string[]; // 이미지
  progressState: AGREEMENTS_PROGRESS_STATE; // 협업 진행 상태
  state: AGREEMENTS_STATE; // 상태
  isAgreedService: boolean; // 이용 동의 유무

  agreementsTypeId: number | null; // 협업 타입 아이디
  agreementsCategoryId?: number | null; // 협업 카테고리 아이디
  requestStoreId?: number | null; // 요청 상점 아이디

  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일

  agreementsLike: AgreementsLike[]; // 협업 요청 좋아요
  agreementsCategory?: AgreementsCategory | null; // 협업 카테고리
  agreementsType?: AgreementsType | null; // 협업 타입
  agreementsParticipant: AgreementsParticipant[]; // 협업 요청 참여자

  agreementsReview: AgreementsReview[]; // 협업 리뷰

  agreementsLikesMockgreementsTypeId: number; // 협업 타입 아이디
  requestUserId: number; // 협업 요청 사용자 아이디

  user?: User | null; // 협업 요청 사용자 정보
  chatRoom?: ChatRoom | null; // 채팅방 정보

  agreementsGoal: AgreementsGoal[]; // 협업 목적
  agreementsParticipantInput: AgreementsParticipantInput[]; // 신청자 입력 값
}

// 협업 참여자
export interface AgreementsParticipant {
  id: number; // 협업 참여자 아이디

  questionAnswerValue?: string | null; // 질문 답변 값

  state: AgreementsParticipantState; // 참여자 상태

  participantStoreId?: number | null; // 참여 상점 아이디

  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일

  agreementsId: number; // 협업 아이디
  agreements: Agreements; // 협업

  participantStore?: Store | null; // 참여 상점 정보
}

// 협업 리뷰
export interface AgreementsReview {
  id: number; // 댓글 아이디

  value: string; // 협업 리뷰
  images: string[]; // 이미지 url
  score: number; // 별점

  agreementsId: number; // 협업 아이디
  agreements: Agreements; // 협업

  writeStoreId?: number | null; // 작성 상점 아이디
  store?: Store | null; // 작성 상점 정보

  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일
}

// 협업 타입
export interface AgreementsType {
  id: number; // 협업 카테고리 아이디
  value: string; // 협업 카테고리 값
  description?: string | null; // 협업 카테고리 설명
  iconUrl?: string | null; // 협업 카테고리 아이콘 URL
  isMain: boolean; //메인 카테고리 여부
  mainTitle?: string | null; // 메인 카테고리 제목
  mainTitleHighlightWord?: string | null; //메인 카테고리 제목 강조
  createdAt: string; // 생성일
  categories: AgreementsCategory[]; // 협업 카테고리
  agreements: Agreements[]; // 협업
}

// 협업 카테고리
export interface AgreementsCategory {
  id: number; // 협업 카테고리 아이디
  value: string; // 협업 카테고리 값

  agreementsTypeId: number; // 협업 타입 아이디
  agreementsType: AgreementsType; // 협업 타입
  agreements: Agreements[]; // 협업

  createdAt: string; // 생성일
}

// 협업 목적
export interface AgreementsGoal {
  id: number; // 협업 목적 아이디
  value: string; // 협업 목적 값

  agreements: Agreements[]; // 협업

  createdAt: string; // 생성일
}

// 신청자 입력 값
export interface AgreementsParticipantInput {
  id: number; // 신청자 입력 값 아이디
  value: string; // 입력 값 값
  createdAt: string; // 생성일

  agreements: Agreements[]; // 신청자 입력 값
}

// 협업 좋아요
export interface AgreementsLike {
  id: number; // 협업 좋아요 아이디
  agreementsId: number; // 협업 아이디
  userId: number; // 유저 아이디

  agreements: Agreements; // 협업
  user: User; // 유저

  createdAt: string; // 생성일
}

/* ============================================================================
 * API TYPES (요청/응답 DTO)
 * ============================================================================
 */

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
// 협업 카테고리 타입
export interface AgreementCategoryData {
  id: number; // 협업 카테고리 아이디
  value: string; // 협업 카테고리 값
  agreementsTypeId: number; // 협업 타입 아이디
  createdAt: string; // 생성일
}
// 협업 타입
export interface AgreementTypeData {
  id: number; // 협업 카테고리 아이디
  value: string; // 협업 카테고리 값
  description: string | null; // 협업 카테고리 설명
  iconUrl: string | null; // 협업 카테고리 아이콘 URL
  isMain: boolean; //메인 카테고리 여부
  mainTitle: string | null; // 메인 카테고리 제목
  mainTitleHighlightWord: string | null; // 메인 카테고리 제목 강조 단어
  createdAt: string; // 생성일
}
export interface GetAgreementTypesData {
  id: number; // 협업 카테고리 아이디
  value: string; // 협업 카테고리 값
  description: string | null; // 협업 카테고리 설명
  iconUrl: string | null; // 협업 카테고리 아이콘 URL
  isMain: boolean; //메인 카테고리 여부
  mainTitle: string | null; // 메인 카테고리 제목
  mainTitleHighlightWord: string | null; // 메인 카테고리 제목 강조 단어
  createdAt: string; // 생성일
  categories?: AgreementCategoryData[];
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
  contentHtml: string; // 콘텐츠 Html
  startDate: string; // 시작일
  endDate: string; // 종료일
  images?: string[]; // 이미지
  isAgreedService: boolean; // 이용 동의 유무
  agreementsCategoryId: number | null; // 협업 카테고리 아이디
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
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC"; // 정렬 기준
  search?: string; // 검색어
}
// 협업 응답 공통 타입
export interface AgreementBase {
  id: number; // 협업 요청 아이디
  title: string; // 협업 요청 제목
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
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt: string | null; // 삭제일
  agreementsLike: []; // 임시 - 좋아요
  agreementsCategory: AgreementCategoryData; // 협업 카테고리
  agreementsType: AgreementTypeData; // 협업 타입
  requestStore: StoreData; // 협업 주최 상점
}
// 협업 참여자 타입
export interface AgreementsParticipantData {
  id: number;
  questionAnswerValue: string;
  state: AgreementsParticipantState; // 협업 참여자 상태
  agreementsId: number; // 협업 아이디
  participantStoreId: number; // 협업 참여자 상점 아이디
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt: string | null; //삭제일
  participantStore: StoreWithoutInfoFields; // 협업 참여자 상점 정보
}
export interface GetAgreementsData extends AgreementBase {
  agreementsParticipant: AgreementsParticipantData[]; // 협업 참여자 정보
}

/**
 * [GET] /agreements/{id}
 * 협업 요청 단일 조회
 */
export interface GetAgreementsUniqueParams {
  id: number;
}
// 협업 목표 타입
export interface InfoAgreementsGoalData {
  id: number;
  value: string;
  highlightWord: string;
  createdAt: string; // 생성일
}
// 협업 리뷰 타입
export interface AgreementsReviewData {
  id: number;
  value: string;
  images: string[];
  score: number;
  agreementsId: number;
  writeStoreId: number;
  targetStoreId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  writeStore: StoreWithoutInfoFields;
}
export interface GetAgreementsUniqueData extends AgreementBase {
  infoAgreementsGoal: InfoAgreementsGoalData[]; // 협업 목표
  agreementsReview: AgreementsReviewData[]; // 협업 리뷰
}
