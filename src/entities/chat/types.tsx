export interface GetChatRequest {
  sort?: "CREATED_AT:DESC" | "";
  chatRoomId?: number;
  page: number;
  take: number;
}

export interface GetChatData {
  id: number;
  type: "PERSONAL" | "GROUP";
  agreementRequestId: number;
  createdAt: string;
  updatedAt: string;
  chatMember: {
    id: number;
    userId: number;
    chatRoomId: number;
    lastReadAt: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string;
  };
  chatMessage: {
    id: number;
    chatRoomId: number;
    senderId: number;
    content: string;
    imageUrl: string | null;
    createdAt: string;
    updatedAt: string;
    deletedAt: string;
  };
}
export interface GetChatResponse {
  data: GetChatData[];
  meta: {
    currentPage: number;
    currentTake: number;
    totalPage: number;
    totalCount: number;
  };
  resultCode: number;
  message: string;
}
export interface GetChatUniqueResponse {
  data: GetChatData[];
  resultCode: number;
  message: string;
}
