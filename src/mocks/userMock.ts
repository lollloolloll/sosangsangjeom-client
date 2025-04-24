import { PutInitialUserRequest } from "@/entities/auth";
import { BasicResponse } from "@/shared";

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
