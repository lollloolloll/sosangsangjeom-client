// 기본 api 응답
export interface BasicResponse {
  data: null;
  resultCode: number;
  message: string;
}

// 이미지 업로드 시 사용하는 타입
export interface UploadedImage {
  id: string; // 고유 ID
  url: string; // 서버에서 받은 URL
  isMain?: boolean; // 대표 사진 여부
}
