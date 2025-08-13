import { User } from "../user/types";

/* ============================================================================
 * ENUM TYPES (enum 정의)
 * ============================================================================
 */

// 게시물 상태
export enum POST_STATE {
  ENABLED = "ENABLED", // 활성화
  DISABLED = "DISABLED", // 비활성화
}

// 댓글 상태
export enum POST_COMMENT_STATE {
  ENABLED = "ENABLED", // 활성화
  DISABLED = "DISABLED", // 비활성화
}

/* ============================================================================
 * DOMAIN MODELS (Prisma 모델 기반 인터페이스)
 * ============================================================================
 */

// 게시물
export interface Post {
  id: number; // 게시물 아이디
  state: POST_STATE; // 상태 여부
  isTop: boolean; // 상단 고정 여부
  isSecret: boolean; // 비밀글 여부 (작성자만 볼 수 있음)
  isComment: boolean; // 댓글 여부
  viewCount: number; // 조회수
  thumbnail?: string | null; // 썸네일 url
  title: string; // 제목
  content: string; // 내용
  images: string[]; // 이미지 url
  files: string[]; // 첨부파일 url
  postTypeId: number; // 게시물 타입 아이디
  postCategoryId?: number | null; // 게시물 카테고리 아이디
  adminId?: number | null; // 관리자 아이디
  userId?: number | null; // 사용자 아이디
  createdAt: string; // 생성일
  updatedAt: string; // 수정일

  // admin?: Admin | null; // 관리자
  user?: User | null; // 사용자
  type: InfoPostType; // 타입
  category?: InfoPostCategory | null; // 카테고리

  comments: PostComment[]; // 댓글
}

// 게시물 타입
export interface InfoPostType {
  id: number; // 게시물 타입 아이디
  value: string; // 게시물 타입 값
  categories: InfoPostCategory[]; // 게시물 카테고리
  posts: Post[]; // 게시물
}

// 게시물 카테고리
export interface InfoPostCategory {
  id: number; // 게시물 카테고리 아이디
  value: string; // 게시물 카테고리 값
  postTypeId: number; // 게시물 타입 아이디
  type: InfoPostType; // 게시물 타입
  posts: Post[]; // 게시물
}

// 댓글
export interface PostComment {
  id: number; // 아이디
  postId: number; // 게시물 아이디
  state: POST_COMMENT_STATE; // 상태
  content: string; // 내용
  adminId?: number | null; // 관리자 아이디
  userId?: number | null; // 사용자 아이디
  createdAt: string; // 생성일
  updatedAt: string; // 수정일
  deletedAt?: string | null; // 삭제일

  post: Post; // 게시물
  // admin?: Admin | null; // 관리자
  user?: User | null; // 사용자
}

/* ============================================================================
 * API TYPES (요청/응답 DTO)
 * ============================================================================
 */

/**
 * [GET] /posts
 * 게시글 목록 조회
 */
export interface GetPostsParams {
  postTypeId: number;
  postCategoryId: number;
  sort?: "CREATED_AT:DESC" | "CREATED_AT:ASC";
}
export interface GetPostsData {
  id: number;
  state: string;
  isTop: boolean;
  isSecret: boolean;
  isComment: boolean;
  viewCount: number;
  thumbnail: string;
  title: string;
  content: string;
  images: string[];
  files: string[];
  postTypeId: number;
  postCategoryId: number;
  adminId: number;
  userId: number | null;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  deletedAt: string | null;
  type: {
    id: number;
    value: string;
  };
  category: {
    id: number;
    value: string;
    postTypeId: number;
  };
}

/**
 * [GET] /posts/{id}
 * 게시글 단일 조회
 */
export interface GetPostsUniqueParams {
  id: number;
}

export interface GetPostsUniqueData {
  id: number;
  state: "ENABLED" | "DISABLED" | string;
  isTop: boolean;
  isSecret: boolean;
  isComment: boolean;
  viewCount: number;
  thumbnail: string | null; // null 가능성 추가
  title: string;
  content: string;
  images: string[];
  files: string[];
  postTypeId: number;
  postCategoryId: number | null; // null 가능성 추가
  adminId: number | null; // null 가능성 추가
  userId: number | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null; // 추가된 필드
  type: {
    id: number;
    value: string;
  };
  category: {
    id: number;
    value: string;
    postTypeId: number;
  } | null; // null 가능성 추가 (postCategoryId가 null일 때)
}
