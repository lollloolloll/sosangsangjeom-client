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
  state: string;
  goals: string[];
  thumbnail: string;
  images: string[];
  participantCount: number;
  requestStoreId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  // --- ProjectCard 및 mock 데이터 기준으로 추가된 필드 ---
  region: string;
  liked: boolean; 
  storename: string;
  participantThumbnailUrls: string[];
  tag:string[];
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
