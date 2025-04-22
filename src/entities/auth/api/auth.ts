import { getStoresMock } from "@/mocks/storeMock";
import { UserInitialRequest, putUserInitialMock } from "@/mocks/userMock";
// import axios from "axios";

// 회원 생성
export const createUser = async (user: UserInitialRequest) => {
  // const res = await axios.put("/users/initial", user);
  // return res.data.message;
  const res = await putUserInitialMock(user);
  return res.message;
};

// 상점 조회
export const getStore = async (
  storeName: string,
  page: number,
  take: number
) => {
  // const res = await axios.get("/stores", {
  //   params: {
  //     name: storeName,
  //     page,
  //     take,
  //   },
  // });
  // return res.data;
  const res = await getStoresMock({
    name: storeName,
    page,
    take,
  });
  return res.data;
};
