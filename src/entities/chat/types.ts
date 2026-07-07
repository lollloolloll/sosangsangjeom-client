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
  title: string; // 채팅방 제목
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
  userProfileImage?: string | null; //유저 프로필 이미지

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

/**
 * [POST] /chat-rooms
 * 채팅방 생성
 */
export interface PostChatRoomRequest {
  type: ChatType; // 채팅방 타입
  chatMember: {
    userId: number; // 채팅 유저 아이디
  }[];
}
export interface PostChatRoomResponse {
  data: {
    id: number; // 채팅방 아이디
  };
  resultCode: number;
  message: string;
}

/**
 * [GET] /chat-rooms
 * 채팅방 목록 조회
 */
export interface GetChatRoomsParams {
  sort?: "CREATED_AT:DESC"; // 정렬 기준
  chatRoomId?: number; // 채팅방 아이디
  page: number; // 요청할 페이지 (최소 1)
  take: number; // 요청할 데이터 수 (최소 1 | 최대 100)
}
export interface GetChatRoomsData {
  id: number; // 채팅방 아이디
  type: ChatType; // 채팅방 타입
  title: string; // 채팅방 제목
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt: string | null; // 삭제일
  unreadMessageCount: number; //안 읽은 메시지 개수
  chatMember: {
    id: number; // 채팅방 아이디
    userId: number; // 유저 아이디
    userProfileImage?: string | null; //유저 프로필 이미지
    chatRoomId: number; // 채팅방 아이디
    lastReadAt: string; // 메세지 읽은 시간
    createdAt: string; // 생성일
    updatedAt: string; // 수정일
    deletedAt: string | null; // 삭제일
  }[];
  chatMessage: {
    id: number; // 채팅방 아이디
    chatRoomId: number; // 채팅방 아이디
    senderId: number; // 발신자 유저 아이디
    content: string; // 텍스트 메세지
    imageUrl: string; // 이미지 url
    createdAt: string; // 생성일
    updatedAt: string; // 수정일
    deletedAt: string | null; // 삭제일
    readMemberCount: number; //이 메시지를 읽은 멤버 수
  }[];
}
export interface GetChatRoomsResponse {
  data: GetChatRoomsData[];
  meta: {
    currentPage: number;
    currentTake: number;
    totalPage: number;
    totalCount: number;
  };
  resultCode: number;
  message: string;
}

/**
 * [GET] /chat-rooms/{chatRoomId}/messages
 * 채팅방 메시지 목록 조회
 */
export interface GetChatMessageData {
  id: number;
  chatRoomId: number;
  senderId: number;
  content: string;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  readMemberCount: number;
}

export interface GetChatMessagesResponse {
  data: GetChatMessageData[];
  meta: {
    currentPage: number;
    currentTake: number;
    totalPage: number;
    totalCount: number;
  };
  resultCode: number;
  message: string;
}

/**
 * [POST] /chat-messages
 * 채팅 메세지 생성
 */
export interface PostChatMessageRequest {
  chatRoomId: number; // 채팅방 아이디
  content: string; // 텍스트 메세지
  imageUrl?: string; // 이미지 url
}
export interface PostChatMessageResponse {
  data: {
    id: number; // 채팅방 아이디
  };
  resultCode: number;
  message: string;
}
