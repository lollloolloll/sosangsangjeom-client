//import axios from "axios";
import { GetChatRoomsParams, GetChatRoomsResponse } from "../types";
import { mockGetChatRooms } from "@/mocks/chatMock";

export const chatRoomApi = {
  getChatRooms: async (
    params: GetChatRoomsParams
  ): Promise<GetChatRoomsResponse> => {
    // const response= await axios.get<GetChatRoomsResponse>(
    //   "/chat-rooms",
    //   {
    //     params,
    //   }
    // );
    // return response.data;
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockGetChatRooms(params));
      }, 300);
    });
  },
};
