import { PutInitialUserRequest } from "@/entities/auth";
import { User, GetUserResponse } from "@/entities/user";
import {
  GetUserData,
  USER_AUTH_TYPE,
  USER_JOIN_TYPE,
  USER_OS_TYPE,
  USER_ROLE,
  USER_STATE,
} from "@/entities/user/types";
import { ApiResponse } from "@/shared";

const authTypes = Object.values(USER_AUTH_TYPE) as USER_AUTH_TYPE[];
const roles = Object.values(USER_ROLE) as USER_ROLE[];
const joinTypes = Object.values(USER_JOIN_TYPE) as USER_JOIN_TYPE[];
const osTypes = Object.values(USER_OS_TYPE) as USER_OS_TYPE[];
const states = Object.values(USER_STATE) as USER_STATE[];

export const usersMock: User[] = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  oAuthId: `oauth-${i + 1}`,
  name: `홍길동 ${i + 1}`,
  phoneNumber: `010-1234-${String(1000 + i).padStart(4, "0")}`,
  profileImageUrl: "https://placehold.co/100x100/png",
  type: authTypes[i % authTypes.length],
  role: roles[0],
  address: `인천 연수구 인천타워대로 ${i + 1}길`,
  storeName: `상점 ${i + 1}`,
  os: osTypes[i % osTypes.length],
  isAgreedTermsOfService: true,
  state: states[i % states.length],
  joinType: joinTypes[i % joinTypes.length],
  lastLoginAt: new Date(
    new Date().getTime() - 1000 * 60 * 60 * 24 * i
  ).toISOString(),
  createdAt: new Date(
    new Date().getTime() - 1000 * 60 * 60 * 24 * (30 + i)
  ).toISOString(),
  updatedAt: new Date().toISOString(),
  deletedAt: null,

  // tokens: [],
  posts: [],
  postComments: [],
  chatMessage: [],
  chatMember: [],
  store: [],
  storeLike: [],
  agreementsLike: [],
  agreements: [],
}));

export const getUsersMock: GetUserData[] = Array.from(
  { length: 100 },
  (_, i) => ({
    id: i + 1,
    oAuthId: `oauth-${i + 1}`,
    loginId: `login-${i + 1}`,
    name: `홍길동 ${i + 1}`,
    nickname: `길동이${i + 1}`,
    email: `user${i + 1}@example.com`,
    phoneNumber: `010-1234-${String(1000 + i).padStart(4, "0")}`,
    profileImageUrl: "https://placehold.co/100x100/png",
    type: authTypes[i % authTypes.length],
    role: roles[i % roles.length],
    os: osTypes[i % osTypes.length],
    isAgreedTermsOfService: true,
    state: states[i % states.length],
    joinType: joinTypes[i % joinTypes.length],
    storeId: i + 1000,
    lastLoginAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * i).toISOString(),
    createdAt: new Date(
      Date.now() - 1000 * 60 * 60 * 24 * (30 + i)
    ).toISOString(),
    updatedAt: new Date().toISOString(),
    deletedAt: null,
  })
);

/* ============================================================================
 * MOCK API HANDLER
 * ============================================================================
 */

/**
 * [PUT] /users/initial
 * (소셜 게스트 전용) 초기 정보 업데이트
 */
export const mockPutUsers = (
  request: PutInitialUserRequest
): ApiResponse<null> => {
  console.log("사용자 초기 정보 업데이트 완료", request);

  return {
    data: null,
    resultCode: 999999,
    message: "결과 메세지가 반환됩니다.",
  };
};

/**
 * [GET] /users/own
 * 내 정보 조회
 */
export const mockGetUsers = (): GetUserResponse => {
  const user = getUsersMock.find((s) => s.id === 1);

  if (!user) {
    throw new Error("Store not found");
  }
  return {
    data: user,
    resultCode: 999999,
    message: "유저 조회 성공",
  };
};
