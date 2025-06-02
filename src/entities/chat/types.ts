import { Agreements } from "../collaboration/types";
import { User } from "../user/types";

/* ============================================================================
 * ENUM TYPES (enum 정의)
 * ============================================================================
 */

// 채팅 타입
export enum ChatType {
  PERSONAL = "PERSONAL", // 개인
  GROUP = "GROUP", // 그룹
}

/* ============================================================================
 * DOMAIN MODELS (Prisma 모델 기반 인터페이스)
 * ============================================================================
 */

// 채팅방
export interface ChatRoom {
  id: number; // 채팅 아이디
  type: ChatType; // 채팅 타입
  chatMember: ChatMember[]; // 채팅 회원
  chatMessage: ChatMessage[]; // 채팅 메세지

  agreementsId?: number | null; // 협약 아이디
  agreements?: Agreements | null; // 협약 정보

  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일
}

// 채팅 회원
export interface ChatMember {
  id: number; // 채팅 아이디

  user: User; // 유저 정보
  userId: number; // 유저 아아디

  chatRoom: ChatRoom; // 채팅방 정보
  chatRoomId: number; // 채팅방 아이디

  lastReadAt?: string | null; // 메시지를 읽은 시간
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일
}

// 채팅 메세지
export interface ChatMessage {
  id: number; // 채팅 메세지 아이디
  chatRoomId: number; // 채팅방 아이디
  senderId: number; // 발신자 아이디
  content?: string | null; // 텍스트 메시지
  imageUrl?: string | null; // 첨부 이미지 URL
  chatRoom: ChatRoom; // 채팅방 정보
  user: User; // 유저 정보

  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일
}

/* ============================================================================
 * API TYPES (요청/응답 DTO)
 * ============================================================================
 */

export interface GetChatRequest {
  sort?: "CREATED_AT:DESC" | "";
  chatRoomId?: number;
  page: number;
  take: number;
}

export interface GetChatResponse {
  data: ChatRoom[];
  meta: {
    currentPage: number;
    currentTake: number;
    totalPage: number;
    totalCount: number;
  };
  resultCode: number;
  message: string;
}
export interface GetChatUniqueResponse {
  data: ChatRoom[];
  resultCode: number;
  message: string;
}
