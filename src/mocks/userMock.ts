// -------------------- 타입 정의 --------------------
export type JoinType = "SOCIAL";

export interface UserInitialRequest {
  name: string;
  email: string;
  phoneNumber: string;
  joinType: JoinType;
  isAgreedTermsOfService: boolean;
  store: {
    id: number;
    businessType: string;
    name: string;
    address: string;
    merchantNumber: string;
  };
}

// -------------------- 내부 상태 --------------------
const users: UserInitialRequest[] = [];

// -------------------- API Mock --------------------
// PUT: /users/initial
export const putUserInitialMock = async (
  body: UserInitialRequest
): Promise<{ data: null; resultCode: number; message: string }> => {
  users.push(body);

  console.log("초기 유저 정보: ", body);
  return {
    data: null,
    resultCode: 999999,
    message: "초기 유저 정보 업데이트 완료",
  };
};
