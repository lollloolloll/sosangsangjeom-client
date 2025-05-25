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

export interface GetCollaborationRequest {
  keyword?: string;
  sort?: "CREATED_AT:DESC";
  page: number;
  take: number;
}

export interface GetCollaborationResponseData {
  id: number;
  title: string;
  content: string;
  contentHtml: string;
  startDate: string;
  endDate: string;
  serviceType: string;
  agreementsType: string;
  state: AGREEMENTS_PROGRESS_STATE;
  goals: string[];
  thumbnail: string;
  images: string[];
  participantCount: number;
  requestStoreId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;

  // CollaborationCard 추가
  region: string;
  liked: boolean;
  storename: string;
  participantThumbnailUrls: string[];
}

// GET: /agreements-requests
export interface GetCollaborationResponse {
  data: GetCollaborationResponseData[];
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
  data: GetCollaborationResponseData[];
  resultCode: number;
  message: string;
}
