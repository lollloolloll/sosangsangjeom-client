import {
  GetChatData,
  GetChatRequest,
  GetChatResponse,
  GetChatUniqueResponse,
} from "@/entities/chat";

// 목 데이터 100개 생성
const allData: GetChatData[] = Array.from({ length: 100 }, (_, i) => {
  const now = new Date();
  const dateString = now.toISOString();

  return {
    id: i + 1,
    type: i % 2 === 0 ? "PERSONAL" : "GROUP",
    agreementRequestId: i + 1000,
    createdAt: dateString,
    updatedAt: dateString,
    chatMember: {
      id: i + 10,
      userId: i + 20,
      chatRoomId: (i % 5) + 1,
      lastReadAt: dateString,
      createdAt: dateString,
      updatedAt: dateString,
      deletedAt: "",
    },
    chatMessage: {
      id: i + 100,
      chatRoomId: (i % 5) + 1,
      senderId: i + 30,
      content: `Message ${i + 1}`,
      imageUrl: null,
      createdAt: dateString,
      updatedAt: dateString,
      deletedAt: "",
    },
  };
});

// 채팅 리스트 응답 (페이지네이션 & 필터)
export const mockGetChatResponse = ({
  page,
  take,
  chatRoomId,
  sort,
}: GetChatRequest): GetChatResponse => {
  let filtered = [...allData];

  if (chatRoomId !== undefined) {
    filtered = filtered.filter(
      (chat) => chat.chatMember.chatRoomId === chatRoomId
    );
  }

  if (sort === "CREATED_AT:DESC") {
    filtered.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  const totalCount = filtered.length;
  const totalPage = Math.ceil(totalCount / take);
  const start = (page - 1) * take;
  const data = filtered.slice(start, start + take);

  return {
    data,
    meta: {
      currentPage: page,
      currentTake: take,
      totalPage,
      totalCount,
    },
    resultCode: 200,
    message: "Success",
  };
};

// 특정 채팅 ID로 조회
export const mockChatUniqueResponse = (
  chatId: number
): GetChatUniqueResponse => {
  const found = allData.find((chat) => chat.id === chatId);

  return {
    data: found ? [found] : [],
    resultCode: found ? 200 : 404,
    message: found ? "Success" : "Chat not found",
  };
};
