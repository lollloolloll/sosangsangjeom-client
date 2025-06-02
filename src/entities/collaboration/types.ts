import { User } from "../user/types";
import { Store } from "../store/types";
import { ChatRoom } from "../chat/types";

/* ============================================================================
 * ENUM TYPES (enum 정의)
 * ============================================================================
 */

export enum AGREEMENTS_PARTICIPANT_TYPE {
  PERSONAL, // 개인
  GROUP, // 그룹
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

  infoAgreementsTypeId: number; // 협업 타입 아이디
  infoAgreementsCategoryId?: number | null; // 협업 카테고리 아이디
  requestUserId: number; // 협업 요청 사용자 아이디

  infoAgreementsCategory?: InfoAgreementsCategory | null; // 협업 카테고리
  infoAgreementsType?: InfoAgreementsType | null; // 협업 타입
  user?: User | null; // 협업 요청 사용자 정보
  chatRoom?: ChatRoom | null; // 채팅방 정보

  infoAgreementsGoal: InfoAgreementsGoal[]; // 협업 목적
  infoAgreementsParticipantInput: InfoAgreementsParticipantInput[]; // 신청자 입력 값

  agreementsParticipant: AgreementsParticipant[]; // 협업 요청 참여자

  agreementsLike: AgreementsLike[]; // 협업 요청 좋아요
  agreementsReview: AgreementsReview[]; // 협업 리뷰

  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일
}

// 협업 참여자
export interface AgreementsParticipant {
  id: number; // 협업 참여자 아이디

  questionAnswerValue?: string | null; // 질문 답변 값

  state: AgreementsParticipantState; // 참여자 상태

  agreementsId: number; // 협업 아이디
  agreements: Agreements; // 협업

  participantStoreId?: number | null; // 참여 상점 아이디
  store?: Store | null; // 참여 상점 정보

  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일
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

// 협업 카테고리
export interface InfoAgreementsCategory {
  id: number; // 협업 카테고리 아이디
  value: string; // 협업 카테고리 값

  agreementsTypeId: number; // 협업 타입 아이디
  agreementsType: InfoAgreementsType; // 협업 타입
  agreements: Agreements[]; // 협업

  createdAt: string; // 생성일
}

// 협업 타입
export interface InfoAgreementsType {
  id: number; // 협업 카테고리 아이디
  value: string; // 협업 카테고리 값
  description?: string | null; // 협업 카테고리 설명
  createdAt: string; // 생성일
  categories: InfoAgreementsCategory[]; // 협업 카테고리
  agreements: Agreements[]; // 협업
}

// 협업 목적
export interface InfoAgreementsGoal {
  id: number; // 협업 목적 아이디
  value: string; // 협업 목적 값

  agreements: Agreements[]; // 협업

  createdAt: string; // 생성일
}

// 신정자 입력 값
export interface InfoAgreementsParticipantInput {
  id: number; // 신정자 입력 값 아이디
  value: string; // 입력 값 값
  createdAt: string; // 생성일

  agreements: Agreements[]; // 신정자 입력 값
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

export interface GetCollaborationRequest {
  keyword?: string;
  sort?: "CREATED_AT:DESC";
  page: number;
  take: number;
}

// GET: /agreements-requests
export interface GetCollaborationResponse {
  data: Agreements[];
  meta: {
    currentPage: number;
    currentTake: number;
    totalPage: number;
    totalCount: number;
  };
  resultCode: number;
  message: string;
}

// GET: /agreements-requests/{id}
export interface GetCollaborationUniqueResponse {
  data: Agreements[];
  resultCode: number;
  message: string;
}
