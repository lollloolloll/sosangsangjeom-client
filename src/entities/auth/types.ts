/* ============================================================================
 * API TYPES (요청/응답 DTO)
 * ============================================================================
 */

/**
 * [PUT] /users/initial
 * (소셜 게스트 전용) 초기 정보 업데이트
 */
export interface PutInitialUserRequest {
  name: string; // 담당자 명
  email: string; // 이메일
  phoneNumber: string; // 휴대폰 번호
  joinType: string; // 가입 타입
  isAgreedTermsOfService: boolean; // 개인정보수집 및 이용 동의 유무
  store: {
    id: number; // 상점 아이디
    businessType: string; // 비즈니스 타입
    name: string; // 상점 명
    address: string; // 상점 주소
    merchantNumber: string; // 사업자 번호
  };
}

/**
 * [GET] /naver-search/local
 * 네이버 장소 검색
 */
export interface GetNaverSearchParams {
  search: string; // 검색어
}
export interface GetNaverSearchData {
  title: string; // 제목
  link: string; // 링크
  category: string; // 카테고리
  description?: string; // 설명
  telephone?: string; // 전화번호
  address?: string; // 주소
  roadAddress?: string; // 도로명 주소
  mapx: string; // 지도 X 좌표
  mapy: string; // 지도 Y 좌표
  isCollected: boolean; // 수집 여부
  storeId?: number; // 상점 ID
}
export interface GetNaverSearchResponse {
  resultCode: number; // 반환 코드
  message: string; // 반환 메시지
  data: {
    lastBuildDate: string; // 검색 결과 생성 날짜
    total: number; // 검색 결과 총 개수
    start: number; // 검색 시작 위치
    display: number; // 검색된 항목 수
    items: GetNaverSearchData[];
  };
}
