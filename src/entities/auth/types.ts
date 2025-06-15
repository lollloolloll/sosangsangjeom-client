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
