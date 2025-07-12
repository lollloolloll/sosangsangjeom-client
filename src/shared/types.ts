// 임시. 추후 삭제 예정
export interface BasicResponse {
  data: null;
  resultCode: number;
  message: string;
}

export interface ApiResponse<T> {
  resultCode: number;
  message: string;
  data: T;
}

export interface ApiMeta {
  currentPage: number;
  currentTake: number;
  totalPage: number;
  totalCount: number;
}

export interface PaginatedApiResponse<T> extends ApiResponse<T> {
  meta: ApiMeta;
}

// 이미지 업로드 시 사용하는 타입
export interface UploadedImage {
  id: string; // 고유 ID
  url: string; // 서버에서 받은 URL
  isMain?: boolean; // 대표 사진 여부
}
