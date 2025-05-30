export enum USER_JOIN_TYPE {
  COLLECT, // 연결(수집된 상점)
  COLLECT_REQUEST, // 수집 요청(수집되지 않은 상점)
}

export enum USER_STATE {
  ENABLED, // 활성화
  DISABLED, // 비활성화
  PENDING, // 대기
}

export enum USER_ROLE {
  SOCIAL_GUEST, // 소셜 게스트
  USER, // 일반 사용자
}

export enum USER_AUTH_TYPE {
  KAKAO, // 카카오
  NAVER, // 네이버
  GOOGLE, // 구글
  APPLE, // 애플
}

export enum USER_OS_TYPE {
  WEB, // 웹
  ANDROID, // 안드로이드
  IOS, // IOS
}

export interface GetUserData {
  id: number;
  oAuthId: string;
  name: string;
  phoneNumber: string;
  profileImageUrl: string;
  type: USER_AUTH_TYPE;
  role: USER_ROLE;
  address: string;
  storeName: string;
  os: USER_OS_TYPE;
  isAgreedTermsOfService: boolean;
  state: USER_STATE;
  joinType: USER_JOIN_TYPE;
  lastLoginAt: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;

  tokens: unknown[];
  posts: unknown[];
  postComments: unknown[];
  chatMessage: unknown[];
  chatMember: unknown[];
  store: unknown[];
  storeLike: unknown[];
  agreementsLike: unknown[];
  agreements: unknown[];
}

export interface GetUserResponse {
  data: GetUserData;
  resultCode: number;
  message: string;
}
