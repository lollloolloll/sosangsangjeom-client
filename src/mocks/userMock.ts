import { PutInitialUserRequest } from "@/entities/auth";
import { GetUserData, GetUserResponse } from "@/entities/user";
import { USER_AUTH_TYPE } from "@/entities/user/types";
import { USER_JOIN_TYPE } from "@/entities/user/types";
import { USER_OS_TYPE } from "@/entities/user/types";
import { USER_ROLE } from "@/entities/user/types";
import { USER_STATE } from "@/entities/user/types";
import { BasicResponse } from "@/shared";

const allData: GetUserData[] = Array.from({ length: 10 }, (_, i) => {
  const now = new Date();

  const authTypes = Object.values(USER_AUTH_TYPE) as USER_AUTH_TYPE[];
  const roles = Object.values(USER_ROLE) as USER_ROLE[];
  const joinTypes = Object.values(USER_JOIN_TYPE) as USER_JOIN_TYPE[];
  const osTypes = Object.values(USER_OS_TYPE) as USER_OS_TYPE[];
  const states = Object.values(USER_STATE) as USER_STATE[];

  return {
    id: i + 1,
    oAuthId: `oauth-${i + 1}`,
    name: `홍길동 ${i + 1}`,
    phoneNumber: `010-1234-${String(1000 + i)}`,
    profileImageUrl: "https://placehold.co/100x100/png",
    type: authTypes[i % authTypes.length],
    role: roles[i % roles.length],
    address: `인천 연수구 인천타워대로 ${i + 1}길`,
    storeName: `상점 ${i + 1}`,
    os: osTypes[i % osTypes.length],
    isAgreedTermsOfService: true,
    state: states[i % states.length],
    joinType: joinTypes[i % joinTypes.length],
    lastLoginAt: new Date(
      now.getTime() - 1000 * 60 * 60 * 24 * i
    ).toISOString(),
    createdAt: new Date(
      now.getTime() - 1000 * 60 * 60 * 24 * (30 + i)
    ).toISOString(),
    updatedAt: now.toISOString(),
    deletedAt: null,

    tokens: [],
    posts: [],
    postComments: [],
    chatMessage: [],
    chatMember: [],
    store: [],
    storeLike: [],
    agreementsLike: [],
    agreements: [],
  };
});

export const mockPutInitialUser = (
  request: PutInitialUserRequest
): BasicResponse => {
  console.log("사용자 초기 정보 업데이트 완료", request);

  return {
    data: null,
    resultCode: 999999,
    message: "결과 메세지가 반환됩니다.",
  };
};

// GET: /users/own
export const mockGetUserResponse = (): GetUserResponse => {
  const user = allData.find((s) => s.id === 1);

  if (!user) {
    throw new Error("Store not found");
  }
  return {
    data: {
      ...user,
    },
    resultCode: 999999,
    message: "유저 조회 성공",
  };
};
